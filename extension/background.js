/**
 * CodeRecall Background Script (Service Worker for Chrome & Firefox MV3)
 * Handles storage, offline retry queue, webhook API sync, and GitHub repository integration.
 */

const browserAPI = typeof chrome !== 'undefined' ? chrome : browser;

// Listen for messages from content script or popup
browserAPI.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'LEETCODE_SUBMISSION_ACCEPTED') {
    handleAcceptedSubmission(message.data);
    sendResponse({ status: 'PROCESSED' });
  } else if (message.action === 'SYNC_WEBHOOK_MANUAL') {
    syncToWebhook(message.data).then(res => sendResponse(res));
    return true; // Keep channel open for async response
  } else if (message.action === 'SYNC_GITHUB_MANUAL') {
    syncToGitHub(message.data).then(res => sendResponse(res));
    return true;
  } else if (message.action === 'RETRY_FAILED_UPLOADS') {
    retryFailedQueue().then(res => sendResponse(res));
    return true;
  } else if (message.action === 'GET_EXTENSION_STATUS') {
    getExtensionStatus().then(res => sendResponse(res));
    return true;
  }
});

async function handleAcceptedSubmission(submission) {
  console.log('[CodeRecall Background] Native submission received:', submission);

  // 1. Save locally to browser storage
  const storageData = await browserAPI.storage.local.get(['submissions', 'failedQueue', 'settings']);
  const submissions = storageData.submissions || [];
  
  // 1. Recover missing code from previous submissions or cached submission code FIRST
  if (!submission.code || submission.code.trim().length < 10) {
    const existing = submissions.find(s => 
      (s.submissionId && s.submissionId === submission.submissionId) || 
      (submission.slug && s.slug === submission.slug) ||
      (submission.leetcodeId > 0 && s.leetcodeId === submission.leetcodeId)
    );
    if (existing?.code && existing.code.trim().length > 10) {
      submission.code = existing.code;
    } else {
      const cached = await browserAPI.storage.local.get(['lastSubmissionCode', 'lastSubmissionSlug']);
      if (cached.lastSubmissionCode && (!cached.lastSubmissionSlug || cached.lastSubmissionSlug === submission.slug)) {
        submission.code = cached.lastSubmissionCode;
      }
    }
  }

  // Deduplicate by submissionId, slug, or leetcodeId (if leetcodeId > 0)
  const existingIdx = submissions.findIndex(s => 
    (s.submissionId && s.submissionId === submission.submissionId) || 
    (submission.slug && s.slug === submission.slug) ||
    (submission.leetcodeId > 0 && s.leetcodeId === submission.leetcodeId)
  );

  if (existingIdx !== -1) {
    submissions[existingIdx] = submission;
  } else {
    submissions.unshift(submission);
  }

  if (submission.code && submission.code.trim().length > 10) {
    await browserAPI.storage.local.set({
      lastSubmissionCode: submission.code,
      lastSubmissionSlug: submission.slug
    });
  }

  await browserAPI.storage.local.set({ 
    submissions,
    lastSyncedAt: new Date().toISOString(),
    lastSyncedProblem: submission.title
  });

  const settings = storageData.settings || {};

  // 2. Auto Sync to Webhook Endpoint (CodeRecall Web App)
  const webhookUrl = settings.webhookUrl || null;
  if (settings.autoSyncWebhook !== false) {
    const res = await syncToWebhook(submission, webhookUrl);
    if (!res.success) {
      // Add to failed queue for retry
      const failedQueue = storageData.failedQueue || [];
      if (!failedQueue.some(item => item.submissionId === submission.submissionId)) {
        failedQueue.push(submission);
        await browserAPI.storage.local.set({ failedQueue });
      }
    }
  }

  // 3. Auto Sync to GitHub Repository
  if (settings.autoSyncGitHub && settings.githubToken && settings.githubRepo) {
    syncToGitHub(submission, settings);
  }
}

async function syncToWebhook(submission, webhookUrlOverride) {
  try {
    const storageData = await browserAPI.storage.local.get(['settings']);
    let customUrl = webhookUrlOverride || storageData.settings?.webhookUrl;
    if (customUrl && customUrl.includes('coderecall.vercel.app') && !customUrl.includes('code-recall-one')) {
      customUrl = customUrl.replace('coderecall.vercel.app', 'code-recall-one.vercel.app');
    }

    const defaultUrls = [
      'https://coderecall-lite-837p.vercel.app/api/problems',
      'https://code-recall-one.vercel.app/api/problems',
      'http://localhost:3000/api/problems',
      'https://coderecall.vercel.app/api/problems'
    ];
    const candidateUrls = customUrl
      ? [customUrl, ...defaultUrls.filter(u => u !== customUrl)]
      : defaultUrls;

    let leetcodeId = Number(submission.leetcodeId);
    if (isNaN(leetcodeId) || leetcodeId < 0) leetcodeId = 0;

    const payload = {
      submissionId: submission.submissionId || `sub-${Date.now()}`,
      leetcodeId,
      title: submission.title || 'LeetCode Problem',
      slug: submission.slug || 'problem',
      difficulty: submission.difficulty || 'MEDIUM',
      pattern: submission.pattern || submission.topics?.[0] || 'Algorithm',
      topics: submission.topics || ['Array'],
      companies: submission.companies || ['Tech Leader'],
      summary: submission.summary || `LeetCode #${leetcodeId} ${submission.title}`,
      description: submission.description,
      language: submission.language || 'cpp',
      code: submission.code,
      runtime: submission.runtime || '0 ms',
      runtimePercentile: submission.runtimePercentile || 89.5,
      memory: submission.memory || '8.5 MB',
      memoryPercentile: submission.memoryPercentile || 82.1,
      solvedAt: submission.solvedAt || new Date().toISOString(),
      source: 'leetcode',
      leetcodeUsername: submission.leetcodeUsername || 'Mahantesh2006',
      examples: [{ input: 'LeetCode Test Input', output: 'Expected Result' }],
      intuition: submission.intuition || undefined,
      strategy: submission.strategy || undefined,
      timeComplexity: submission.runtime ? `Runtime: ${submission.runtime} (${submission.runtimePercentile || 90}% faster)` : '$O(N)$',
      spaceComplexity: submission.memory ? `Memory: ${submission.memory} (${submission.memoryPercentile || 85}% less space)` : '$O(1)$',
      solutionCode: (() => {
        const lang = (submission.language || 'cpp').toLowerCase();
        const code = submission.code || '';
        const sol = {};
        if (code && code.trim().length > 10) {
          if (lang.includes('python') || lang === 'py') sol.python = code;
          else if (lang === 'java') sol.java = code;
          else if (lang.includes('script') || lang === 'ts' || lang === 'js') sol.typescript = code;
          else sol.cpp = code;
        }
        return sol;
      })(),
      edgeCases: ['Standard LeetCode constraints', 'Boundary inputs'],
      githubToken: storageData.settings?.githubToken,
      githubRepo: storageData.settings?.githubRepo || 'Mahantesh2006/CodeRecall'
    };

    let lastError = null;
    for (const url of candidateUrls) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (response.ok) {
          console.log('[CodeRecall Background] Successfully synced to CodeRecall API:', url);
          return { success: true, url };
        } else {
          lastError = `HTTP ${response.status} from ${url}`;
        }
      } catch (err) {
        lastError = err.message || 'Network unreachable';
      }
    }

    console.warn('[CodeRecall Background] API sync failed on all endpoints. Last error:', lastError);
    return { success: false, error: lastError };
  } catch (err) {
    console.error('[CodeRecall Background] Error syncing to API:', err);
    return { success: false, error: err.message };
  }
}

async function syncToGitHub(submission, settingsOverride) {
  try {
    const storageData = await browserAPI.storage.local.get(['settings']);
    const settings = settingsOverride || storageData.settings || {};
    
    if (!settings.githubToken || !settings.githubRepo) {
      return { success: false, error: 'GitHub credentials missing' };
    }

    const [owner, repo] = settings.githubRepo.split('/');
    const path = `submissions/${submission.leetcodeId}-${submission.slug}.md`;
    const message = `feat: add solution for LeetCode #${submission.leetcodeId} - ${submission.title}`;

    const contentMarkdown = `# LeetCode #${submission.leetcodeId}: ${submission.title}

* **Difficulty:** ${submission.difficulty}
* **Pattern / Category:** ${submission.pattern || submission.topics?.join(', ')}
* **LeetCode URL:** ${submission.url || `https://leetcode.com/problems/${submission.slug}`}
* **Date Solved:** ${submission.solvedAt || new Date().toISOString()}
* **User:** ${submission.leetcodeUsername || 'Mahantesh2006'}

## Performance Statistics
* **Runtime:** ${submission.runtime || 'N/A'} (Beats ${submission.runtimePercentile || 90}%)
* **Memory:** ${submission.memory || 'N/A'} (Beats ${submission.memoryPercentile || 85}%)

# Intuition
${submission.intuition || `Optimal accepted solution using ${submission.pattern || 'DSA'} paradigm.`}

# Brute Force Approach
Evaluate all candidates sequentially in naive search ($O(N^2)$ time, $O(1)$ space).

# Optimized Approach
${submission.pattern || 'DSA'} single-pass state traversal evaluating invariants.

### Step-by-Step Algorithm
${(submission.strategy || ['Analyze invariant conditions', 'Traverse inputs sequentially', 'Return output']).map(s => `- ${s}`).join('\n')}

# Dry Run
\`\`\`
Initialize state pointers -> Iterate inputs evaluating invariants -> Extract output.
\`\`\`

# Code Walkthrough
Optimal accepted solution in ${submission.language || 'cpp'} with linear time execution.

# Complexity Analysis
* **Time Complexity:** ${submission.timeComplexity || '$O(N)$'}
* **Space Complexity:** ${submission.spaceComplexity || '$O(1)$'}

# Common Mistakes
- Off-by-one boundary indexing errors
- Integer overflow in arithmetic
- Not handling zero/empty inputs

# Pattern Recognition
**DSA Pattern Used:** ${submission.pattern || 'DSA Pattern'}

# Similar Problems
- LeetCode #15: 3Sum
- LeetCode #11: Container With Most Water
- LeetCode #167: Two Sum II - Input Array Is Sorted

---

# Complete Source Code

### ${submission.language || 'cpp'} (Accepted Submission)
\`\`\`${submission.language || 'cpp'}
${submission.code || '// Solution code unavailable'}
\`\`\`

---
*Synced automatically by [CodeRecall v2](https://coderecall.vercel.app)*
`;

    const contentBase64 = btoa(unescape(encodeURIComponent(contentMarkdown)));
    const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;

    let sha = undefined;
    const checkRes = await fetch(apiUrl, {
      headers: {
        'Authorization': `token ${settings.githubToken}`,
        'Accept': 'application/vnd.github.v3+json'
      }
    });

    if (checkRes.ok) {
      const existingData = await checkRes.json();
      sha = existingData.sha;
    }

    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers: {
        'Authorization': `token ${settings.githubToken}`,
        'Content-Type': 'application/json',
        'Accept': 'application/vnd.github.v3+json'
      },
      body: JSON.stringify({
        message,
        content: contentBase64,
        sha
      })
    });

    if (putRes.ok) {
      console.log('[CodeRecall Background] Pushed to GitHub repository:', path);
      return { success: true };
    } else {
      const errJson = await putRes.json();
      return { success: false, error: errJson.message || `HTTP ${putRes.status}` };
    }
  } catch (err) {
    console.error('[CodeRecall Background] Error syncing to GitHub:', err);
    return { success: false, error: err.message };
  }
}

async function retryFailedQueue() {
  const storageData = await browserAPI.storage.local.get(['failedQueue', 'settings']);
  const failedQueue = storageData.failedQueue || [];
  if (failedQueue.length === 0) return { success: true, count: 0 };

  const delay = ms => new Promise(r => setTimeout(r, ms));
  let successCount = 0;
  const remainingQueue = [];

  for (let i = 0; i < failedQueue.length; i++) {
    if (i > 0) {
      await delay(200); // 200ms delay between consecutive requests to eliminate race conditions
    }
    const item = failedQueue[i];
    const res = await syncToWebhook(item);
    if (res.success) {
      successCount++;
    } else {
      remainingQueue.push(item);
    }
  }

  await browserAPI.storage.local.set({ failedQueue: remainingQueue });
  return { success: true, count: successCount, remaining: remainingQueue.length };
}

async function getExtensionStatus() {
  const storageData = await browserAPI.storage.local.get(['submissions', 'failedQueue', 'lastSyncedAt', 'lastSyncedProblem', 'settings']);
  const submissions = storageData.submissions || [];
  const failedQueue = storageData.failedQueue || [];
  
  const today = new Date().toDateString();
  const todayCount = submissions.filter(s => new Date(s.solvedAt || 0).toDateString() === today).length;

  const lastSub = submissions[0];

  return {
    connected: true,
    username: lastSub?.leetcodeUsername || 'Mahantesh2006',
    totalSubmissions: submissions.length,
    todayCount,
    lastSyncedProblem: storageData.lastSyncedProblem || lastSub?.title || 'None yet',
    lastSyncedAt: storageData.lastSyncedAt || lastSub?.solvedAt || 'Never',
    failedCount: failedQueue.length,
    status: 'ACTIVE'
  };
}

