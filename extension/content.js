(function () {
  console.log('[CodeRecall] Native LeetCode Interceptor v2.0 initialized.');

  let lastProcessedId = '';
  let lastProcessedTime = 0;

  function injectMainWorldScript() {
    try {
      const browserAPI = typeof chrome !== 'undefined' ? chrome : browser;
      const script = document.createElement('script');
      script.src = browserAPI.runtime.getURL('injected.js');
      script.onload = () => script.remove();
      (document.head || document.documentElement).appendChild(script);
    } catch (e) {
      console.warn('[CodeRecall] Could not inject injected.js script:', e);
    }
  }

  injectMainWorldScript();

  window.addEventListener('LEETCODE_SUBMISSION_ACCEPTED', (event) => {
    const detail = event.detail;
    if (!detail) return;
    const subId = String(detail.submission_id || detail.submissionId || detail.id || `sub-${Date.now()}`);
    const now = Date.now();
    if (lastProcessedId === subId && now - lastProcessedTime < 5000) {
      return;
    }
    lastProcessedId = subId;
    lastProcessedTime = now;
    handleAcceptedSubmission(detail);
  });

  // Listen for intercepted network responses
  window.addEventListener('message', (event) => {
    if (event.source !== window || !event.data || event.data.source !== 'CODERECALL_INTERCEPTOR') {
      return;
    }

    const { url, payload } = event.data;

    const submission =
      payload?.data?.submissionDetails ||
      payload?.data?.recentSubmissionList?.[0] ||
      payload?.data?.submitSolution ||
      payload;

    if (!submission) return;

    // Strictly check for Accepted status
    const isAccepted =
      submission.status_msg === 'Accepted' ||
      submission.status_code === 10 ||
      submission.status === 'ACCEPTED' ||
      submission.statusDisplay === 'Accepted' ||
      (submission.state === 'SUCCESS' && submission.status_code === 10);

    if (isAccepted) {
      const subId = String(
        submission.submission_id || submission.id || submission.submissionId || `sub-${Date.now()}`
      );

      const now = Date.now();
      if (lastProcessedId === subId && now - lastProcessedTime < 5000) {
        return; // Deduplicate
      }

      lastProcessedId = subId;
      lastProcessedTime = now;

      handleAcceptedSubmission(submission);
    }
  });

  const observer = new MutationObserver(() => {
    const successBadge =
      document.querySelector('[data-e2e-locator="submission-result"]') ||
      document.querySelector('[data-e2e-locator="submission-result"] span') ||
      document.querySelector('.text-green-s') ||
      document.querySelector('.success__3V24') ||
      document.querySelector('span[class*="text-green"]') ||
      document.querySelector('div[class*="text-green"]') ||
      document.querySelector('[class*="status-accepted"]') ||
      document.querySelector('[data-state="accepted"]');

    if (successBadge && (successBadge.textContent || '').includes('Accepted')) {
      const now = Date.now();
      if (now - lastProcessedTime > 5000) {
        lastProcessedTime = now;
        extractPageMetadataAndNotify();
      }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  // Auto-detect when user is on a submission page like /problems/<slug>/submissions/<id>/
  if (window.location.pathname.includes('/submissions/')) {
    setTimeout(() => {
      extractPageMetadataAndNotify();
    }, 1500);
    setTimeout(() => {
      extractPageMetadataAndNotify();
    }, 3500);
  }

  function getLeetCodeUsername() {
    try {
      const userLink =
        document.querySelector('a[href*="/u/"]') ||
        document.querySelector('[data-cypress="UserAvatar"]');
      if (userLink) {
        const href = userLink.getAttribute('href') || '';
        const parts = href.split('/u/');
        if (parts[1]) return parts[1].replace(/\//g, '');
      }

      if (window.__NEXT_DATA__?.props?.pageProps) {
        const user =
          window.__NEXT_DATA__.props.pageProps.userStatus ||
          window.__NEXT_DATA__.props.pageProps.user;
        if (user?.username) return user.username;
      }
    } catch (e) {}
    return 'Mahantesh2006';
  }

  function normalizeText(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function normalizeCodeText(value) {
    return typeof value === 'string' ? value.replace(/\r/g, '').trim() : '';
  }

  function detectPageLanguage() {
    try {
      const stored = sessionStorage.getItem('__CODERECALL_LAST_LANG__') || localStorage.getItem('__CODERECALL_LAST_LANG__');
      if (stored) return stored.toLowerCase();
    } catch (e) {}

    const candidateTexts = [
      document.querySelector('[data-cy="lang-select"]')?.textContent,
      document.querySelector('button[id*="headlessui-listbox-button"]')?.textContent,
      document.querySelector('[class*="language-"]')?.textContent,
      document.querySelector('.ant-select-selection-selected-value')?.textContent,
    ];
    for (const raw of candidateTexts) {
      if (raw) {
        const t = raw.trim().toLowerCase();
        if (t.includes('c++') || t.includes('cpp')) return 'cpp';
        if (t.includes('python3') || t.includes('python') || t.includes('py')) return 'python';
        if (t.includes('java') && !t.includes('script')) return 'java';
        if (t.includes('javascript') || t.includes('typescript') || t.includes('js') || t.includes('ts')) return 'typescript';
      }
    }
    const els = Array.from(document.querySelectorAll('button, div[class*="lang"], span[class*="lang"]'));
    for (const el of els) {
      const t = el.textContent?.trim().toLowerCase() || '';
      if (t === 'c++' || t === 'cpp') return 'cpp';
      if (t === 'python3' || t === 'python') return 'python';
      if (t === 'java') return 'java';
      if (t === 'typescript' || t === 'javascript') return 'typescript';
    }
    return 'cpp';
  }

  function extractEditorCode() {
    const candidateSources = [
      // 0. Code captured by injected.js in sessionStorage or localStorage
      () => {
        try {
          return sessionStorage.getItem('__CODERECALL_LAST_CODE__') || localStorage.getItem('__CODERECALL_LAST_CODE__') || '';
        } catch { return ''; }
      },
      // 0b. Firefox direct access to page monaco instance via wrappedJSObject
      () => {
        try {
          const monacoObj = window.wrappedJSObject?.monaco || window.monaco;
          if (monacoObj?.editor) {
            const models = monacoObj.editor.getModels?.() || [];
            for (const model of models) {
              const uri = model.getURI ? model.getURI().toString() : '';
              if (uri.includes('lib.es') || uri.includes('d.ts') || uri.includes('schema') || uri.includes('json') || uri.includes('typescript')) {
                continue;
              }
              const val = model.getValue ? model.getValue() : '';
              if (val && val.trim().length > 15 && (
                val.includes('class Solution') || val.includes('def ') || val.includes('function') || val.includes('public:') || val.includes('public class') || val.includes('vector<') || val.includes('#include')
              )) {
                return val.trim();
              }
            }
            for (const model of models) {
              const uri = model.getURI ? model.getURI().toString() : '';
              if (uri.includes('lib.es') || uri.includes('d.ts')) continue;
              const val = model.getValue ? model.getValue() : '';
              if (val && val.trim().length > 25) return val.trim();
            }
          }
        } catch (e) {}
        return '';
      },
      // 1. Monaco view-lines (clean multi-line text directly from editor view)
      () => {
        const lines = Array.from(document.querySelectorAll('.monaco-editor .view-lines .view-line'));
        if (lines.length > 0) {
          const text = lines.map((el) => el.textContent || '').join('\n');
          if (text.includes('class Solution') || text.includes('def ') || text.includes('function') || text.includes('int ') || text.length > 25) {
            return text;
          }
        }
        return '';
      },
      // 2. Direct submission detail code elements (e.g. on /submissions/<id>/ page)
      () => {
        const els = Array.from(document.querySelectorAll('.submission-code, [class*="code-area"] pre, pre code, [data-key="code-viewer"], pre'));
        for (const el of els) {
          const t = el.textContent || '';
          if (t.includes('class Solution') || t.includes('vector<') || t.includes('def ') || (t.includes('public:') && t.length > 30)) {
            return t;
          }
        }
        return '';
      },
      // 3. CodeMirror 6 editor lines
      () => {
        const lines = Array.from(document.querySelectorAll('.cm-content .cm-line'));
        if (lines.length > 0) {
          const text = lines.map((el) => el.textContent || '').join('\n');
          if (text.includes('class Solution') || text.includes('def ') || text.includes('function') || text.length > 25) {
            return text;
          }
        }
        return '';
      },
      // 4. LeetCode localStorage drafts inspection
      () => {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && (key.includes('code') || key.match(/^\d+_/))) {
            try {
              const val = localStorage.getItem(key);
              if (val && typeof val === 'string' && val.length > 25 && (
                val.includes('class Solution') || val.includes('def ') || val.includes('function') || val.includes('public:') || val.includes('vector<')
              )) {
                return val;
              }
            } catch (e) {}
          }
        }
        return '';
      },
      // 5. Generic textarea
      () => document.querySelector('.monaco-editor textarea')?.value || document.querySelector('textarea')?.value || '',
    ];

    for (const source of candidateSources) {
      try {
        const value = normalizeCodeText(source());
        if (value && value.length > 15) return value;
      } catch (e) {}
    }

    return '';
  }

  function extractPageDescription() {
    const candidateSources = [
      () => document.querySelector('[data-track-load="description_content"]')?.textContent,
      () => document.querySelector('.content__u112')?.textContent,
      () => document.querySelector('[data-cy="question-content"]')?.textContent,
      () => document.body?.innerText || '',
    ];

    for (const source of candidateSources) {
      const value = normalizeText(source());
      if (value && value.length > 20) {
        return value.replace(/\s+/g, ' ').slice(0, 1400);
      }
    }

    return 'LeetCode Problem Description';
  }

  function getActivePageSlug() {
    const match = window.location.pathname.match(/\/problems\/([^\/]+)/);
    return match ? match[1].toLowerCase() : '';
  }

  async function handleAcceptedSubmission(submissionData) {
    console.log('[CodeRecall] Accepted submission detected:', submissionData);
    const metadata = await extractPageMetadata();
    const username = getLeetCodeUsername();

    const activeSlug = getActivePageSlug();
    const targetSlug = (metadata.slug || submissionData.slug || submissionData.question?.titleSlug || window.location.pathname.split('/')[2] || 'problem').toLowerCase();

    const sessionCode = (() => {
      try {
        return sessionStorage.getItem('__CODERECALL_LAST_CODE__') || localStorage.getItem('__CODERECALL_LAST_CODE__') || '';
      } catch { return ''; }
    })();

    const sessionLang = (() => {
      try {
        return sessionStorage.getItem('__CODERECALL_LAST_LANG__') || localStorage.getItem('__CODERECALL_LAST_LANG__') || '';
      } catch { return ''; }
    })();

    const resolvedCode = (submissionData.code && submissionData.code.trim().length > 10)
      ? submissionData.code.trim()
      : (sessionCode && sessionCode.trim().length > 10)
      ? sessionCode.trim()
      : (metadata.code && metadata.code.trim().length > 10)
      ? metadata.code.trim()
      : extractEditorCode();

    const resolvedLang =
      submissionData.lang ||
      submissionData.pretty_lang ||
      submissionData.langName ||
      sessionLang ||
      metadata.language ||
      detectPageLanguage();

    const submissionId = String(
      submissionData.submission_id ||
        submissionData.id ||
        submissionData.submissionId ||
        `sub-${Date.now()}`
    );

    const finalPayload = {
      submissionId,
      leetcodeId: metadata.leetcodeId || submissionData.question_id || 1,
      title: metadata.title || submissionData.title || 'LeetCode Problem',
      slug: targetSlug,
      url: window.location.href,
      difficulty: metadata.difficulty || 'MEDIUM',
      pattern: metadata.tags[0] || 'Algorithm',
      topics: metadata.tags || ['Array'],
      companies: metadata.companies || ['Tech Industry'],
      summary: metadata.description || 'Accepted LeetCode problem submission.',
      description: metadata.description || submissionData.description || 'LeetCode Problem Description',
      code: resolvedCode,
      language: resolvedLang,
      runtime:
        submissionData.status_runtime ||
        submissionData.runtime ||
        submissionData.runtimeDisplay ||
        '45 ms',
      runtimePercentile: parseFloat(
        submissionData.runtime_percentile || submissionData.runtimePercentile || 89.5
      ),
      memory:
        submissionData.status_memory ||
        submissionData.memory ||
        submissionData.memoryDisplay ||
        '16.5 MB',
      memoryPercentile: parseFloat(
        submissionData.memory_percentile || submissionData.memoryPercentile || 82.1
      ),
      solvedAt: new Date().toISOString(),
      source: 'leetcode',
      leetcodeUsername: username,
      leetcodeProfileUrl: `https://leetcode.com/u/${username}`,
    };

    const browserAPI = typeof chrome !== 'undefined' ? chrome : browser;
    browserAPI.runtime.sendMessage({
      action: 'LEETCODE_SUBMISSION_ACCEPTED',
      data: finalPayload,
    });
  }

  const browserAPI = typeof chrome !== 'undefined' ? chrome : browser;
  browserAPI.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'SYNC_CURRENT_PAGE') {
      extractPageMetadataAndNotify().then(() => {
        sendResponse({ success: true });
      }).catch((err) => {
        sendResponse({ success: false, error: err.message });
      });
      return true;
    }
  });

  async function extractPageMetadataAndNotify() {
    const metadata = await extractPageMetadata();
    if (!metadata.title) return;
    const username = getLeetCodeUsername();

    const sessionCode = (() => {
      try {
        return sessionStorage.getItem('__CODERECALL_LAST_CODE__') || localStorage.getItem('__CODERECALL_LAST_CODE__') || '';
      } catch { return ''; }
    })();

    const resolvedCode = (metadata.code && metadata.code.trim().length > 10)
      ? metadata.code.trim()
      : (sessionCode && sessionCode.trim().length > 10)
      ? sessionCode.trim()
      : extractEditorCode();

    const pathSubId = window.location.pathname.match(/\/submissions\/(\d+)/)?.[1];
    const submissionId = pathSubId ? String(pathSubId) : `sub-${Date.now()}`;

    const runtimeMatch = document.body?.innerText?.match(/(\d+\s*ms)/i);
    const memoryMatch = document.body?.innerText?.match(/([\d.]+\s*MB)/i);
    const detectedLang = detectPageLanguage();

    const browserAPI = typeof chrome !== 'undefined' ? chrome : browser;
    browserAPI.runtime.sendMessage({
      action: 'LEETCODE_SUBMISSION_ACCEPTED',
      data: {
        submissionId,
        leetcodeId: metadata.leetcodeId,
        title: metadata.title,
        slug: metadata.slug,
        url: window.location.href,
        difficulty: metadata.difficulty,
        pattern: metadata.tags[0] || 'Algorithm',
        topics: metadata.tags,
        companies: metadata.companies,
        summary: metadata.description,
        description: metadata.description,
        code: resolvedCode,
        language: detectedLang || metadata.language,
        runtime: runtimeMatch ? runtimeMatch[1] : '0 ms',
        runtimePercentile: 90.0,
        memory: memoryMatch ? memoryMatch[1] : '0 MB',
        memoryPercentile: 85.0,
        solvedAt: new Date().toISOString(),
        source: 'leetcode',
        leetcodeUsername: username,
      },
    });
  }

  function cleanHtmlText(html) {
    if (!html) return '';
    return html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/\s+/g, ' ')
      .trim();
  }

  async function fetchGraphQLMetadata(slug) {
    if (!slug || slug === 'problem') return null;
    try {
      const response = await fetch('https://leetcode.com/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          query: `query questionData($titleSlug: String!) {
            question(titleSlug: $titleSlug) {
              questionId
              questionFrontendId
              title
              titleSlug
              difficulty
              content
              topicTags { name slug }
            }
          }`,
          variables: { titleSlug: slug }
        })
      });
      if (response.ok) {
        const json = await response.json();
        if (json?.data?.question) {
          return json.data.question;
        }
      }
    } catch (e) {
      console.warn('[CodeRecall] GraphQL metadata fetch warning:', e);
    }
    return null;
  }

  async function extractPageMetadata() {
    const matchSlug = window.location.pathname.match(/\/problems\/([^\/]+)/);
    const slug = matchSlug ? matchSlug[1] : 'problem';

    // 1. Fetch official metadata via GraphQL if available
    const gqlData = await fetchGraphQLMetadata(slug);

    let leetcodeId = gqlData?.questionFrontendId ? parseInt(gqlData.questionFrontendId, 10) : 0;
    let title = gqlData?.title || '';
    let difficulty = gqlData?.difficulty ? gqlData.difficulty.toUpperCase() : '';
    let tags = gqlData?.topicTags ? gqlData.topicTags.map(t => t.name) : [];
    let description = gqlData?.content ? cleanHtmlText(gqlData.content) : '';

    // 2. DOM & Document Title Fallbacks if GraphQL is unavailable
    if (!leetcodeId || !title) {
      const docTitle = document.title || '';
      const docMatch = docTitle.match(/^(\d+)\.\s*(.*?)(?:\s*-\s*LeetCode)?$/i);
      if (docMatch) {
        if (!leetcodeId) leetcodeId = parseInt(docMatch[1], 10);
        if (!title) title = docMatch[2].trim();
      }

      if (!title) {
        const titleEl = document.querySelector('[data-cy="question-title"]') || document.querySelector('h1');
        title = titleEl ? titleEl.textContent.trim() : slug.replace(/-/g, ' ');
        const matchId = title.match(/^(\d+)\.\s*(.*)/);
        if (matchId) {
          if (!leetcodeId) leetcodeId = parseInt(matchId[1], 10);
          title = matchId[2];
        }
      }
    }

    if (!difficulty) {
      difficulty = 'MEDIUM';
      const diffEl =
        document.querySelector('[diff="easy"]') ||
        document.querySelector('[diff="medium"]') ||
        document.querySelector('[diff="hard"]') ||
        document.querySelector('.text-difficulty-easy') ||
        document.querySelector('.text-difficulty-medium') ||
        document.querySelector('.text-difficulty-hard') ||
        document.querySelector('.text-Easy') ||
        document.querySelector('.text-Medium') ||
        document.querySelector('.text-Hard');

      if (diffEl) {
        const text = diffEl.textContent.toUpperCase();
        if (text.includes('EASY')) difficulty = 'EASY';
        else if (text.includes('HARD')) difficulty = 'HARD';
      }
    }

    if (tags.length === 0) {
      const tagElements = document.querySelectorAll('a[href*="/tag/"]');
      tagElements.forEach((el) => {
        const tagText = el.textContent.trim();
        if (tagText && !tags.includes(tagText)) tags.push(tagText);
      });
    }

    if (!leetcodeId || isNaN(leetcodeId)) leetcodeId = 1;
    if (!description) description = extractPageDescription();
    const code = extractEditorCode();

    return {
      leetcodeId,
      title: title || slug.replace(/-/g, ' '),
      slug,
      difficulty,
      tags: tags.length > 0 ? tags : ['General DSA'],
      companies: ['Amazon', 'Google', 'Meta'],
      description,
      code,
      language: detectPageLanguage(),
    };
  }
})();


