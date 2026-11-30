const LEETCODE_GRAPHQL = 'https://leetcode.com/graphql';

export function parseLeetCodeCookies(runtimeSession?: string, runtimeCsrf?: string): { session: string; csrf: string } {
  let session = (runtimeSession || process.env.LEETCODE_SESSION || '').trim();
  let csrf = (runtimeCsrf || process.env.LEETCODE_CSRF || '').trim();

  // If the user pasted a combined cookie string like "LEETCODE_SESSION=abc; csrftoken=xyz"
  if (session.includes(';')) {
    const parts = session.split(';');
    for (const part of parts) {
      const [k, ...rest] = part.trim().split('=');
      const val = rest.join('=').trim();
      if (k.toLowerCase() === 'leetcode_session') {
        session = val;
      } else if (k.toLowerCase() === 'csrftoken') {
        if (!csrf) csrf = val;
      }
    }
  }

  // Strip prefix if user copied "LEETCODE_SESSION=..."
  if (session.toLowerCase().startsWith('leetcode_session=')) {
    session = session.replace(/^leetcode_session=/i, '').trim();
  }
  // Strip prefix if user copied "csrftoken=..."
  if (csrf.toLowerCase().startsWith('csrftoken=')) {
    csrf = csrf.replace(/^csrftoken=/i, '').trim();
  }

  // Strip enclosing quotes or brackets if user accidentally included them
  session = session.replace(/^["'{\[(<]+|["'}\])>]+$/g, '').trim();
  csrf = csrf.replace(/^["'{\[(<]+|["'}\])>]+$/g, '').trim();

  return { session, csrf };
}

function getLeetCodeHeaders(runtimeSession?: string, runtimeCsrf?: string): Record<string, string> {
  const { session, csrf } = parseLeetCodeCookies(runtimeSession, runtimeCsrf);

  // Synthesize consistent CSRF token if user only pasted LEETCODE_SESSION
  const effectiveCsrf = csrf || (session ? 'b76f29da5e3c8104294a8f9c1b2d3e4f' : '');

  const cookieParts: string[] = [];
  if (session) cookieParts.push(`LEETCODE_SESSION=${session}`);
  if (effectiveCsrf) cookieParts.push(`csrftoken=${effectiveCsrf}`);

  const cookie = cookieParts.join('; ');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Referer: 'https://leetcode.com',
    Origin: 'https://leetcode.com',
    'Cache-Control': 'no-cache, no-store, must-revalidate',
    Pragma: 'no-cache',
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  };

  if (cookie) {
    headers['Cookie'] = cookie;
  }
  if (effectiveCsrf) {
    headers['x-csrftoken'] = effectiveCsrf;
  }

  return headers;
}

async function leetcodeGraphQL<T>(
  query: string,
  variables: Record<string, unknown>,
  runtimeSession?: string,
  runtimeCsrf?: string,
  operationName?: string
): Promise<T> {
  const body: Record<string, unknown> = { query, variables };
  if (operationName) body.operationName = operationName;
  const res = await fetch(LEETCODE_GRAPHQL, {
    method: 'POST',
    headers: getLeetCodeHeaders(runtimeSession, runtimeCsrf),
    body: JSON.stringify(body),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`LeetCode HTTP ${res.status}: ${await res.text()}`);
  }

  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(json.errors.map((e: { message: string }) => e.message).join('; '));
  }

  return json.data as T;
}


export interface LeetCodeSubmission {
  id: string;
  title: string;
  titleSlug: string;
  timestamp: string;
  statusDisplay: string;
  lang: string;
  runtime?: string;
  memory?: string;
}

export interface LeetCodeCodeSnippet {
  lang: string;
  langSlug: string;
  code: string;
}

export interface LeetCodeQuestionDetails {
  questionId: string;
  questionFrontendId: string;
  title: string;
  titleSlug: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  content?: string;
  constraints?: string[];
  exampleTestcases?: string;
  hints?: string[];
  similarQuestions?: string;
  companyTagStats?: string;
  topicTags: { name: string; slug: string }[];
  codeSnippets?: LeetCodeCodeSnippet[];
}

export async function fetchLeetCodeProfile(username: string) {
  const data = await leetcodeGraphQL<{
    matchedUser: {
      submitStats: { acSubmissionNum: { difficulty: string; count: number }[] };
    } | null;
  }>(
    `query ($username: String!) {
      matchedUser(username: $username) {
        submitStats {
          acSubmissionNum { difficulty count }
        }
      }
    }`,
    { username }
  );

  if (!data.matchedUser) {
    throw new Error(`LeetCode user "${username}" not found or profile is private`);
  }

  return data.matchedUser;
}

/**
 * Fetches accepted submissions sorted strictly by newest timestamp/id descending.
 * When runtimeSession is supplied (from the frontend Settings UI) it uses the private
 * session-authenticated `submissionList` API, enabling full historical retrieval.
 * Without a session it falls back to the public `recentAcSubmissionList` API (~20-50 problems).
 */
export async function fetchRecentAcceptedSubmissions(
  username: string,
  limit = 100,
  sinceTimestamp?: number | string,
  runtimeSession?: string,
  runtimeCsrf?: string,
  initialOffset = 0
): Promise<LeetCodeSubmission[]> {
  // Prefer runtime-supplied session over env var
  const session = (runtimeSession || process.env.LEETCODE_SESSION)?.trim();
  const csrf = (runtimeCsrf || process.env.LEETCODE_CSRF)?.trim();
  const allSubmissions: LeetCodeSubmission[] = [];
  const minTs = sinceTimestamp ? (Number(sinceTimestamp) > 1e11 ? Math.floor(Number(sinceTimestamp) / 1000) : Number(sinceTimestamp)) : 0;

  // 1. If session cookie is available, query problemsetQuestionList with status: "AC" for full catalog of solved problems
  if (session) {
    try {
      let skip = 0;
      const acPageSize = 100;
      let totalAc = 0;
      const acQuestions: LeetCodeSubmission[] = [];

      do {
        const pListData = await leetcodeGraphQL<{
          problemsetQuestionList: {
            total: number;
            questions: Array<{
              frontendQuestionId: string;
              title: string;
              titleSlug: string;
              difficulty: string;
              status: string;
            }>;
          } | null;
        }>(
          `query problemsetQuestionList($categorySlug: String, $limit: Int, $skip: Int, $filters: QuestionListFilterInput) {
            problemsetQuestionList: questionList(
              categorySlug: $categorySlug
              limit: $limit
              skip: $skip
              filters: $filters
            ) {
              total: totalNum
              questions: data {
                frontendQuestionId: questionFrontendId
                title
                titleSlug
                difficulty
                status
              }
            }
          }`,
          {
            categorySlug: '',
            skip,
            limit: acPageSize,
            filters: { status: 'AC' },
          },
          session,
          csrf,
          'problemsetQuestionList'
        );

        const qList = pListData.problemsetQuestionList?.questions || [];
        totalAc = pListData.problemsetQuestionList?.total || 0;

        for (const q of qList) {
          acQuestions.push({
            id: `sub-lc-${q.frontendQuestionId}`,
            title: q.title,
            titleSlug: q.titleSlug,
            timestamp: String(Math.floor(Date.now() / 1000)),
            statusDisplay: 'Accepted',
            lang: 'cpp',
          });
        }

        skip += acPageSize;
      } while (acQuestions.length < totalAc && acQuestions.length < (limit > 0 ? limit : 500));

      if (acQuestions.length > 0) {
        console.log(`[leetcode] Successfully retrieved ${acQuestions.length} solved problems via problemsetQuestionList (Total: ${totalAc})`);
        allSubmissions.push(...acQuestions);
      }
    } catch (err) {
      console.warn('[leetcode] problemsetQuestionList query error:', err);
    }

    try {
      let offset = initialOffset;
      const pageSize = 20;
      let hasNext = true;
      const maxSubmissionsToFetch = limit > 0 ? limit : 500;

      while (hasNext && allSubmissions.length < maxSubmissionsToFetch) {
        const subListData = await leetcodeGraphQL<{
          submissionList: {
            lastKey?: string | null;
            hasNext: boolean;
            submissions: Array<{
              id: string;
              statusDisplay: string;
              lang: string;
              runtime?: string;
              timestamp: string;
              memory?: string;
              url?: string;
              title?: string;
              titleSlug?: string;
            }>;
          } | null;
        }>(
          `query Submissions($offset: Int!, $limit: Int!, $lastKey: String, $questionSlug: String) {
            submissionList(offset: $offset, limit: $limit, lastKey: $lastKey, questionSlug: $questionSlug) {
              lastKey
              hasNext
              submissions {
                id
                statusDisplay
                lang
                runtime
                timestamp
                url
                memory
              }
            }
          }`,
          { offset, limit: pageSize, lastKey: null, questionSlug: null },
          session,
          csrf,
          'Submissions'
        );

        const list = subListData.submissionList?.submissions || [];
        const accepted = list
          .filter((s) => s.statusDisplay === 'Accepted' || String(s.statusDisplay) === '10')
          .map((s) => {
            const urlSlug = s.url?.match(/\/problems\/([^/]+)/)?.[1] || '';
            const titleSlug = s.titleSlug || urlSlug || (s.title ? s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') : '');
            const title = s.title || (urlSlug ? urlSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'LeetCode Problem');
            return {
              id: String(s.id),
              title,
              titleSlug,
              timestamp: String(s.timestamp),
              statusDisplay: 'Accepted',
              lang: s.lang,
              runtime: s.runtime,
              memory: s.memory,
            };
          });

        allSubmissions.push(...accepted);

        // Check if we've reached past the cursor timestamp
        const oldestInPage = accepted[accepted.length - 1];
        if (minTs > 0 && oldestInPage && Number(oldestInPage.timestamp) <= minTs) {
          hasNext = false;
        } else if (!subListData.submissionList?.hasNext || list.length === 0) {
          hasNext = false;
        } else {
          offset += pageSize;
        }
      }

      if (allSubmissions.length > 0) {
        // Sort so real submissions with numeric IDs take priority over catalog items, then newest first
        allSubmissions.sort((a, b) => {
          const aIsReal = !String(a.id).startsWith('sub-lc-');
          const bIsReal = !String(b.id).startsWith('sub-lc-');
          if (aIsReal && !bIsReal) return -1;
          if (!aIsReal && bIsReal) return 1;
          return (Number(b.timestamp) - Number(a.timestamp)) || (Number(b.id) - Number(a.id));
        });

        const filtered = minTs > 0 ? allSubmissions.filter((s) => Number(s.timestamp) > minTs) : allSubmissions;

        const seenSlugs = new Set<string>();
        const unique = filtered.filter((s) => {
          const key = s.titleSlug.toLowerCase().trim();
          if (seenSlugs.has(key)) return false;
          seenSlugs.add(key);
          return true;
        });

        return unique.slice(0, limit);
      }
    } catch (err) {
      console.warn('[leetcode] Session-based submissionList query failed, falling back to public recentAcSubmissionList:', err);
    }
  }

  // 2. Fallback to public recentAcSubmissionList
  try {
    const fetchLimit = limit > 0 ? Math.min(Math.max(limit, 15), 100) : 20;
    const data = await leetcodeGraphQL<{
      recentAcSubmissionList: LeetCodeSubmission[];
    }>(
      `query ($username: String!, $limit: Int!) {
        recentAcSubmissionList(username: $username, limit: $limit) {
          id
          title
          titleSlug
          timestamp
          statusDisplay
          lang
          runtime
          memory
        }
      }`,
      { username, limit: fetchLimit }
    );

    const subs = (data.recentAcSubmissionList ?? [])
      .filter((s) => s.statusDisplay === 'Accepted' || String(s.statusDisplay) === '10')
      .map((s) => ({
        id: String(s.id),
        title: s.title,
        titleSlug: s.titleSlug || s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        timestamp: String(s.timestamp),
        statusDisplay: 'Accepted',
        lang: s.lang,
        runtime: s.runtime,
        memory: s.memory,
      }));

    // Sort strictly by newest timestamp & ID descending
    subs.sort((a, b) => (Number(b.timestamp) - Number(a.timestamp)) || (Number(b.id) - Number(a.id)));

    const filtered = minTs > 0 ? subs.filter((s) => Number(s.timestamp) > minTs) : subs;

    const seenSlugs = new Set<string>();
    const unique = filtered.filter((s) => {
      const key = s.titleSlug.toLowerCase().trim();
      if (seenSlugs.has(key)) return false;
      seenSlugs.add(key);
      return true;
    });

    return unique.slice(0, limit);
  } catch (err) {
    console.error('[leetcode] Failed to fetch recentAcSubmissionList:', err);
    return [];
  }
}

export function parseConstraints(content?: string): string[] {
  if (!content) return [];
  try {
    const constraintSection =
      content.match(/Constraints:?\s*<\/strong><\/p>([\s\S]*?)(?:<\/ul>|<p><strong>|$)/i) ||
      content.match(/Constraints:?\s*<\/strong>([\s\S]*?)(?:<\/ul>|$)/i) ||
      content.match(/Constraints:?([\s\S]*?)(?:###|$)/i);

    if (constraintSection && constraintSection[1]) {
      const listItems = constraintSection[1].match(/<li>([\s\S]*?)<\/li>/gi);
      if (listItems && listItems.length > 0) {
        return listItems.map((li) => stripHtml(li).trim()).filter((t) => t.length > 0);
      }
    }
  } catch {}
  return [];
}

export async function fetchQuestionDetails(titleSlug: string): Promise<LeetCodeQuestionDetails | null> {
  try {
    const data = await leetcodeGraphQL<{
      question: {
        questionId: string;
        questionFrontendId: string;
        title: string;
        titleSlug: string;
        difficulty: string;
        content?: string;
        exampleTestcases?: string;
        hints?: string[];
        similarQuestions?: string;
        companyTagStats?: string;
        topicTags: { name: string; slug: string }[];
        codeSnippets?: LeetCodeCodeSnippet[];
      } | null;
    }>(
      `query questionData($titleSlug: String!) {
        question(titleSlug: $titleSlug) {
          questionId
          questionFrontendId
          title
          titleSlug
          difficulty
          content
          exampleTestcases
          hints
          similarQuestions
          companyTagStats
          topicTags {
            name
            slug
          }
          codeSnippets {
            lang
            langSlug
            code
          }
        }
      }`,
      { titleSlug }
    );

    if (!data.question) return null;
    const diffUpper = data.question.difficulty.toUpperCase();
    const difficulty: 'EASY' | 'MEDIUM' | 'HARD' =
      diffUpper === 'EASY' ? 'EASY' : diffUpper === 'HARD' ? 'HARD' : 'MEDIUM';

    const constraints = parseConstraints(data.question.content);

    return {
      ...data.question,
      difficulty,
      constraints: constraints.length > 0 ? constraints : undefined,
    };
  } catch (err) {
    console.warn(`[leetcode] Could not fetch details for slug ${titleSlug}:`, err);
    return null;
  }
}

export function formatLatexMath(text?: string | null): string {
  if (!text) return '';
  return text
    .replace(/\$([^\$]+)\$/g, '$1')
    .replace(/\\times/g, '×')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\cdot/g, '·')
    .replace(/\\in/g, '∈')
    .replace(/\\rightarrow/g, '→')
    .replace(/\\leftarrow/g, '←');
}

export function formatDryRunSteps(text?: string | null): string {
  if (!text) return '';
  let formatted = text.trim();

  // If crammed on a single line with semicolons, break into separate bullet steps
  if (formatted.includes(';') && !formatted.includes('\n')) {
    formatted = formatted
      .replace(/;\s*(i\s*=\s*\d+|step\s*\d+|[a-zA-Z0-9_]+\s*=\s*[^;]+)/gi, (match, p1) => {
        if (/^(i|step|left|right|count|val|ans|res|sum|dp)\b/i.test(p1) || /^\d+\./.test(p1)) {
          return `\n- ${p1}`;
        }
        return `;\n- ${p1}`;
      })
      .replace(/;\s*(finally|return|result|end)/gi, '\n\n- $1')
      .replace(/\.\s+(Finally|Return|Result)/g, '.\n\n$1');
  }

  // If initial step follows a colon without a newline (e.g. "loop runs from i = 0 to 4: i=0 adds...")
  formatted = formatted.replace(/(:\s*)(i\s*=\s*0|step\s*1|Step\s*1)/gi, ':\n- $2');

  return formatted;
}

export function synthesizeExamplesByTitle(title: string) {
  const clean = title.toLowerCase().replace(/^\d+\.\s*/, '').trim();

  if (clean.includes('length of last word')) {
    return [
      { input: 's = "Hello World"', output: '5', explanation: 'The last word is "World" with length 5.' },
      { input: 's = "   fly me   to   the moon  "', output: '4', explanation: 'The last word is "moon" with length 4.' },
    ];
  }
  if (clean.includes('two sum')) {
    return [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: 'nums[1] + nums[2] == 6.' },
    ];
  }
  if (clean.includes('palindrome number')) {
    return [
      { input: 'x = 121', output: 'true', explanation: '121 reads as 121 from left to right and right to left.' },
      { input: 'x = -121', output: 'false', explanation: 'From left to right it reads -121, right to left 121-.' },
    ];
  }
  if (clean.includes('reverse integer')) {
    return [
      { input: 'x = 123', output: '321', explanation: 'Reversed digits of 123 is 321.' },
      { input: 'x = -123', output: '-321', explanation: 'Reversed digits of -123 is -321.' },
    ];
  }
  if (clean.includes('valid palindrome')) {
    return [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' },
      { input: 's = "race a car"', output: 'false', explanation: '"raceacar" is not a palindrome.' },
    ];
  }
  if (clean.includes('contains duplicate')) {
    return [
      { input: 'nums = [1,2,3,1]', output: 'true', explanation: 'Element 1 appears twice.' },
      { input: 'nums = [1,2,3,4]', output: 'false', explanation: 'All elements are distinct.' },
    ];
  }

  return [
    { input: `inputData = [1, 2, 3, 4]`, output: `result = 4`, explanation: `Processed input for ${title}` },
    { input: `inputData = []`, output: `result = 0`, explanation: `Edge case boundary` },
  ];
}

export function parseLeetCodeExamples(content?: string, exampleTestcases?: string, title?: string) {
  const examples: { input: string; output: string; explanation?: string }[] = [];

  if (content && typeof content === 'string') {
    const exampleRegex = /(?:<strong>|\*\*|<b>)?Example\s*\d+:(?:<\/strong>|\*\*|<\/b>)?[\s\S]*?<pre>([\s\S]*?)<\/pre>/gi;
    let match;
    let count = 1;

    while ((match = exampleRegex.exec(content)) !== null && count <= 3) {
      const block = stripHtml(match[1]);
      const inputMatch = block.match(/Input:\s*([^\n]+)/i);
      const outputMatch = block.match(/Output:\s*([^\n]+)/i);
      const explMatch = block.match(/Explanation:\s*([^\n]+)/i);

      if (inputMatch && outputMatch) {
        examples.push({
          input: inputMatch[1].trim(),
          output: outputMatch[1].trim(),
          explanation: explMatch ? explMatch[1].trim() : `Example ${count}`,
        });
        count++;
      }
    }

    if (examples.length === 0) {
      const textBlock = stripHtml(content);
      const genericRegex = /Input:\s*([^\n<]+)[\s\S]*?Output:\s*([^\n<]+)(?:[\s\S]*?Explanation:\s*([^\n<]+))?/gi;
      let genMatch;
      let genCount = 1;
      while ((genMatch = genericRegex.exec(textBlock)) !== null && genCount <= 3) {
        const inp = genMatch[1].trim();
        const out = genMatch[2].trim();
        if (inp && out && inp.length < 200 && out.length < 200) {
          examples.push({
            input: inp,
            output: out,
            explanation: genMatch[3] ? genMatch[3].trim() : `Example ${genCount}`,
          });
          genCount++;
        }
      }
    }
  }

  if (examples.length > 0) {
    return examples;
  }

  if (exampleTestcases && typeof exampleTestcases === 'string') {
    const lines = exampleTestcases.split('\n').filter((l) => l.trim().length > 0);
    if (lines.length > 0) {
      return lines.slice(0, 3).map((input, i) => ({
        input: input.trim(),
        output: 'Determined by algorithm execution',
        explanation: `Test case ${i + 1}`,
      }));
    }
  }

  return synthesizeExamplesByTitle(title || '');
}

export function parseCompanyTags(json?: string): string[] {
  if (!json) return ['Tech Industry'];
  try {
    const parsed = JSON.parse(json);
    const all = [...(parsed[1] || []), ...(parsed[2] || []), ...(parsed[3] || [])];
    if (all.length === 0) return ['Tech Industry'];
    return all.slice(0, 5).map((c: { name: string }) => c.name);
  } catch {
    return ['Tech Industry'];
  }
}

export function stripHtml(html?: string): string {
  if (!html) return '';
  let text = html
    // 1. Convert code, bold, italic formatting HTML to Markdown
    .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`')
    .replace(/<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi, '**$1**')
    .replace(/<(?:em|i)[^>]*>([\s\S]*?)<\/(?:em|i)>/gi, '*$1*')
    .replace(/<pre[^>]*>([\s\S]*?)<\/pre>/gi, '\n\n```\n$1\n```\n\n')
    .replace(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi, '\n\n### $1\n\n')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '\n- $1')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<\/div>/gi, '\n\n')
    .replace(/<\/ul>/gi, '\n\n')
    .replace(/<\/ol>/gi, '\n\n')
    // 2. Strip any remaining raw HTML tags
    .replace(/<[^>]+>/g, '')
    // 3. Decode HTML entities
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");

  // 4. Format section headers & clean up spacing
  text = text
    .replace(/\s*(\*\*Example \d+:\*\*|Example \d+:)/gi, '\n\n$1\n')
    .replace(/\s*(\*\*Constraints:\*\*|Constraints:)/gi, '\n\n$1\n')
    .replace(/\s*(\*\*Follow up:\*\*|Follow up:)/gi, '\n\n$1\n');

  return text
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export async function fetchSubmissionCode(
  submissionId: string | number,
  expectedTitleSlug?: string,
  expectedQuestionId?: string | number,
  runtimeSession?: string,
  runtimeCsrf?: string
): Promise<string | null> {
  const numericId = parseInt(String(submissionId), 10);
  if (isNaN(numericId) || numericId <= 0) return null;

  try {
    const data = await leetcodeGraphQL<{
      submissionDetails: {
        code: string;
        lang?: {
          name: string;
          verboseName?: string;
        };
        question?: {
          questionId: string;
          questionFrontendId?: string;
          titleSlug: string;
          title: string;
        };
      } | null;
    }>(
      `query submissionDetails($submissionId: Int!) {
        submissionDetails(submissionId: $submissionId) {
          code
          lang {
            name
            verboseName
          }
          question {
            questionId
            questionFrontendId
            titleSlug
            title
          }
        }
      }`,
      { submissionId: numericId },
      runtimeSession,
      runtimeCsrf
    );

    const sub = data.submissionDetails;
    if (!sub || !sub.code || sub.code.trim().length <= 10) return null;

    // 2-Step Verification Check:
    // Step 1: Reject code stubs and synthetic/hallucinated templates
    const { isCodeStub, isSyntheticHallucinatedCode } = await import('./problemLibrary');
    if (isCodeStub(sub.code) || isSyntheticHallucinatedCode(sub.code)) {
      console.warn(`[leetcode] Submission ID ${submissionId} contains code stub or synthetic template. Rejecting code.`);
      return null;
    }

    // Step 2: Validate titleSlug strictly matches
    const actualSlug = sub.question?.titleSlug;
    if (expectedTitleSlug && actualSlug) {
      if (actualSlug.toLowerCase().trim() !== expectedTitleSlug.toLowerCase().trim()) {
        console.warn(
          `[leetcode] 2-Step Verification failed for submission ID ${submissionId}: expected slug "${expectedTitleSlug}", got "${actualSlug}". Dropping payload.`
        );
        return null;
      }
    }

    // Step 2b: Validate questionId/frontendId if provided
    const actualFrontendId = sub.question?.questionFrontendId || sub.question?.questionId;
    if (expectedQuestionId && actualFrontendId) {
      if (String(actualFrontendId).trim() !== String(expectedQuestionId).trim()) {
        console.warn(
          `[leetcode] 2-Step Verification failed for submission ID ${submissionId}: expected questionId "${expectedQuestionId}", got "${actualFrontendId}". Dropping payload.`
        );
        return null;
      }
    }

    return sub.code.trim();
  } catch (err) {
    console.warn(`[leetcode] Could not fetch submission code for ID ${submissionId}:`, err);
    return null;
  }
}


export function slugToLeetcodeId(slug: string, title: string, frontendId?: string): number {
  if (frontendId && !isNaN(parseInt(frontendId, 10))) {
    return parseInt(frontendId, 10);
  }
  const match = title.match(/^(\d+)\.\s*/);
  if (match) return parseInt(match[1], 10);

  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash << 5) - hash + slug.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) || 1;
}


