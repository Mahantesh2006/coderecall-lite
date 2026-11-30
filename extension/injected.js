(function () {
  console.log('[CodeRecall Injected] Main world network interceptor activated');

  let lastSubmittedCode = '';
  let lastSubmittedLang = '';

  function recordCapturedCode(code, lang) {
    if (!code || typeof code !== 'string' || code.trim().length <= 10) return;
    const clean = code.trim();
    lastSubmittedCode = clean;
    if (lang) lastSubmittedLang = lang;
    try {
      sessionStorage.setItem('__CODERECALL_LAST_CODE__', clean);
      if (lang) sessionStorage.setItem('__CODERECALL_LAST_LANG__', lang);
      sessionStorage.setItem('__CODERECALL_LAST_TIME__', String(Date.now()));
    } catch (e) {}
    try {
      localStorage.setItem('__CODERECALL_LAST_CODE__', clean);
      if (lang) localStorage.setItem('__CODERECALL_LAST_LANG__', lang);
    } catch (e) {}
    try {
      window.__CODERECALL_LAST_CODE__ = clean;
      if (lang) window.__CODERECALL_LAST_LANG__ = lang;
    } catch (e) {}
  }

  function getMonacoCode() {
    try {
      if (window.monaco?.editor) {
        // 1. Inspect all models
        const models = window.monaco.editor.getModels?.() || [];
        for (const model of models) {
          const uri = model.getURI ? model.getURI().toString() : '';
          if (uri.includes('lib.es') || uri.includes('d.ts') || uri.includes('schema') || uri.includes('json') || uri.includes('typescript')) {
            continue;
          }
          const val = model.getValue ? model.getValue() : '';
          if (val && val.trim().length > 15 && (
            val.includes('class Solution') ||
            val.includes('def ') ||
            val.includes('function') ||
            val.includes('public:') ||
            val.includes('public class') ||
            val.includes('vector<') ||
            val.includes('#include')
          )) {
            return val.trim();
          }
        }
        // Fallback to any non-lib model with substantial code
        for (const model of models) {
          const uri = model.getURI ? model.getURI().toString() : '';
          if (uri.includes('lib.es') || uri.includes('d.ts')) continue;
          const val = model.getValue ? model.getValue() : '';
          if (val && val.trim().length > 25) return val.trim();
        }

        // 2. Inspect active editor instances
        const editors = window.monaco.editor.getEditors?.() || [];
        for (const ed of editors) {
          const val = ed.getValue ? ed.getValue() : '';
          if (val && val.trim().length > 15) return val.trim();
        }
      }
    } catch (e) {
      console.warn('[CodeRecall Injected] Failed to extract from window.monaco:', e);
    }
    return '';
  }

  function getCodeFromDOM() {
    try {
      // 1. Monaco view lines
      const monacoLines = Array.from(document.querySelectorAll('.monaco-editor .view-lines .view-line'));
      if (monacoLines.length > 0) {
        const text = monacoLines.map((el) => el.textContent || '').join('\n');
        if (text.trim().length > 15) return text.trim();
      }

      // 2. CodeMirror lines
      const cmContent = document.querySelector('.cm-content');
      if (cmContent) {
        const lines = Array.from(cmContent.querySelectorAll('.cm-line')).map((el) => el.textContent || '');
        const joined = lines.join('\n');
        if (joined.trim().length > 15) return joined.trim();
      }

      // 3. Submission detail code elements / pre blocks
      const codeEls = Array.from(document.querySelectorAll('.submission-code, pre code, [class*="code-area"] pre, [data-key="code-viewer"], pre'));
      for (const el of codeEls) {
        const text = el.textContent || '';
        if (text.trim().length > 20 && (
          text.includes('class Solution') || text.includes('vector<') || text.includes('def ') || text.includes('function') || text.includes('public:')
        )) {
          return text.trim();
        }
      }

      // 4. LeetCode localStorage drafts inspection
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.includes('code') || key.match(/^\d+_/))) {
          try {
            const val = localStorage.getItem(key);
            if (val && typeof val === 'string' && val.length > 25 && (
              val.includes('class Solution') || val.includes('def ') || val.includes('function') || val.includes('public:') || val.includes('vector<')
            )) {
              return val.trim();
            }
          } catch (e) {}
        }
      }
    } catch (e) {}
    return '';
  }

  function getCode() {
    if (lastSubmittedCode && lastSubmittedCode.length > 10) return lastSubmittedCode;
    try {
      const s = sessionStorage.getItem('__CODERECALL_LAST_CODE__');
      if (s && s.length > 10) return s;
    } catch (e) {}
    try {
      const l = localStorage.getItem('__CODERECALL_LAST_CODE__');
      if (l && l.length > 10) return l;
    } catch (e) {}
    try {
      if (window.__CODERECALL_LAST_CODE__ && window.__CODERECALL_LAST_CODE__.length > 10) {
        return window.__CODERECALL_LAST_CODE__;
      }
    } catch (e) {}
    const monaco = getMonacoCode();
    if (monaco && monaco.length > 10) {
      recordCapturedCode(monaco, lastSubmittedLang);
      return monaco;
    }
    const dom = getCodeFromDOM();
    if (dom && dom.length > 10) {
      recordCapturedCode(dom, lastSubmittedLang);
      return dom;
    }
    return '';
  }

  function dispatchAcceptedSubmission(detail) {
    if (!detail) return;
    const resolvedCode = detail.code || getCode() || '';
    if (resolvedCode) {
      detail.code = resolvedCode;
      recordCapturedCode(resolvedCode, detail.lang || lastSubmittedLang);
    }
    try {
      window.dispatchEvent(
        new CustomEvent('LEETCODE_SUBMISSION_ACCEPTED', {
          detail: detail,
        })
      );
    } catch (e) {}
    try {
      window.postMessage(
        {
          source: 'CODERECALL_INTERCEPTOR',
          payload: detail,
        },
        '*'
      );
    } catch (e) {}
  }

  // Preemptively capture code when user clicks Run or Submit
  document.addEventListener('click', (e) => {
    try {
      const target = e.target;
      if (!target) return;
      const text = (target.textContent || '').toLowerCase();
      if (
        text.includes('submit') ||
        text.includes('run') ||
        target.closest?.('[data-e2e-locator="console-submit-button"]') ||
        target.closest?.('button[class*="submit"]')
      ) {
        const code = getMonacoCode() || getCodeFromDOM();
        if (code) recordCapturedCode(code, lastSubmittedLang);
      }
    } catch (e) {}
  }, true);

  // Cross-context messaging helper for content script
  window.addEventListener('message', (event) => {
    if (event.data?.action === 'CODERECALL_GET_PAGE_CODE') {
      const activeCode = getCode();
      window.postMessage({
        source: 'CODERECALL_PAGE_CODE_RESPONSE',
        code: activeCode,
        lang: lastSubmittedLang,
      }, '*');
    }
  });

  const origFetch = window.fetch;
  window.fetch = async function (...args) {
    try {
      const url = typeof args[0] === 'string' ? args[0] : args[0]?.url || '';
      let rawBody = args[1]?.body;
      if (!rawBody && args[0] && typeof args[0] === 'object' && args[0].body) {
        rawBody = args[0].body;
      }

      if (url.includes('/submit') || (url.includes('graphql') && rawBody)) {
        if (rawBody && typeof rawBody === 'string') {
          try {
            const parsed = JSON.parse(rawBody);
            const extracted =
              parsed.typed_code ||
              parsed.typedCode ||
              parsed.code ||
              parsed.variables?.typed_code ||
              parsed.variables?.typedCode ||
              parsed.variables?.code;
            const extractedLang = parsed.lang || parsed.variables?.lang;
            if (extracted) {
              recordCapturedCode(extracted, extractedLang);
            }
          } catch (e) {}
        }
        // Grab Monaco code immediately on submission request if not captured
        if (!lastSubmittedCode) {
          const mCode = getMonacoCode() || getCodeFromDOM();
          if (mCode) recordCapturedCode(mCode, lastSubmittedLang);
        }
      }
    } catch (e) {}

    const response = await origFetch.apply(this, args);
    try {
      const url = typeof args[0] === 'string' ? args[0] : args[0]?.url || '';
      if (url.includes('/submissions/detail/') && url.includes('/check/')) {
        const clone = response.clone();
        clone.json().then((data) => {
          if (data && (data.state === 'SUCCESS' || data.status_msg === 'Accepted' || data.status_code === 10)) {
            const resolvedCode = getCode() || data.code || '';
            console.log('[CodeRecall Injected] Accepted check payload detected:', { subId: data.submission_id || data.id, codeLength: resolvedCode.length });
            dispatchAcceptedSubmission({
              status_msg: 'Accepted',
              status_code: 10,
              submission_id: data.submission_id || data.id,
              submissionId: data.submission_id || data.id,
              runtime: data.status_runtime || data.runtime,
              memory: data.status_memory || data.memory,
              runtime_percentile: data.runtime_percentile,
              memory_percentile: data.memory_percentile,
              lang: data.lang || lastSubmittedLang || 'cpp',
              question_id: data.question_id || data.question_frontend_id,
              code: resolvedCode,
              timestamp: Date.now(),
            });
          }
        }).catch((err) => {
          console.warn('[CodeRecall Injected] Check handler warning:', err);
        });
      } else if (url.includes('graphql')) {
        const clone = response.clone();
        clone.json().then((data) => {
          const sd = data?.data?.submissionDetails || data?.data?.submissionDetail || data?.data?.mySubmissionDetail;
          if (sd && sd.code && sd.code.trim().length > 10) {
            console.log('[CodeRecall Injected] Authenticated submissionDetails detected in GraphQL:', sd);
            recordCapturedCode(sd.code, sd.lang?.name || sd.lang?.verboseName);
            const pathSubId = window.location.pathname.match(/\/submissions\/(\d+)/)?.[1];
            dispatchAcceptedSubmission({
              status_msg: 'Accepted',
              status_code: 10,
              submission_id: String(sd.submissionId || sd.id || pathSubId || `sub-${Date.now()}`),
              submissionId: String(sd.submissionId || sd.id || pathSubId || `sub-${Date.now()}`),
              runtime: sd.runtimeDisplay || (sd.runtime != null ? `${sd.runtime} ms` : undefined),
              memory: sd.memoryDisplay || (sd.memory != null ? `${(sd.memory / (1024 * 1024)).toFixed(1)} MB` : undefined),
              lang: sd.lang?.name || sd.lang?.verboseName || lastSubmittedLang || 'cpp',
              question_id: sd.question?.questionFrontendId || sd.question?.questionId,
              title: sd.question?.title,
              slug: sd.question?.titleSlug,
              code: sd.code,
              timestamp: Date.now(),
            });
          }
        }).catch(() => {});
      }
    } catch (e) {}
    return response;
  };

  const origOpen = XMLHttpRequest.prototype.open;
  const origSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (method, url) {
    this._url = url;
    return origOpen.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function (body) {
    try {
      if (this._url && (this._url.includes('/submit') || this._url.includes('graphql')) && body && typeof body === 'string') {
        try {
          const parsed = JSON.parse(body);
          const extracted =
            parsed.typed_code ||
            parsed.typedCode ||
            parsed.code ||
            parsed.variables?.typed_code ||
            parsed.variables?.typedCode ||
            parsed.variables?.code;
          const extractedLang = parsed.lang || parsed.variables?.lang;
          if (extracted) {
            recordCapturedCode(extracted, extractedLang);
          }
        } catch (e) {}
        if (!lastSubmittedCode) {
          const mCode = getMonacoCode() || getCodeFromDOM();
          if (mCode) recordCapturedCode(mCode, lastSubmittedLang);
        }
      }
    } catch (e) {}

    this.addEventListener('load', function () {
      try {
        if (this._url && this._url.includes('/submissions/detail/') && this._url.includes('/check/')) {
          const data = JSON.parse(this.responseText);
          if (data && (data.state === 'SUCCESS' || data.status_msg === 'Accepted' || data.status_code === 10)) {
            const resolvedCode = getCode() || data.code || '';
            console.log('[CodeRecall Injected XHR] Accepted payload detected:', { subId: data.submission_id || data.id, codeLength: resolvedCode.length });
            dispatchAcceptedSubmission({
              status_msg: 'Accepted',
              status_code: 10,
              submission_id: data.submission_id || data.id,
              submissionId: data.submission_id || data.id,
              runtime: data.status_runtime || data.runtime,
              memory: data.status_memory || data.memory,
              runtime_percentile: data.runtime_percentile,
              memory_percentile: data.memory_percentile,
              lang: data.lang || lastSubmittedLang || 'cpp',
              question_id: data.question_id || data.question_frontend_id,
              code: resolvedCode,
              timestamp: Date.now(),
            });
          }
        } else if (this._url && this._url.includes('graphql')) {
          const data = JSON.parse(this.responseText);
          const sd = data?.data?.submissionDetails || data?.data?.submissionDetail || data?.data?.mySubmissionDetail;
          if (sd && sd.code && sd.code.trim().length > 10) {
            console.log('[CodeRecall Injected XHR] Authenticated submissionDetails detected:', sd);
            recordCapturedCode(sd.code, sd.lang?.name || sd.lang?.verboseName);
            const pathSubId = window.location.pathname.match(/\/submissions\/(\d+)/)?.[1];
            dispatchAcceptedSubmission({
              status_msg: 'Accepted',
              status_code: 10,
              submission_id: String(sd.submissionId || sd.id || pathSubId || `sub-${Date.now()}`),
              submissionId: String(sd.submissionId || sd.id || pathSubId || `sub-${Date.now()}`),
              runtime: sd.runtimeDisplay || (sd.runtime != null ? `${sd.runtime} ms` : undefined),
              memory: sd.memoryDisplay || (sd.memory != null ? `${(sd.memory / (1024 * 1024)).toFixed(1)} MB` : undefined),
              lang: sd.lang?.name || sd.lang?.verboseName || lastSubmittedLang || 'cpp',
              question_id: sd.question?.questionFrontendId || sd.question?.questionId,
              title: sd.question?.title,
              slug: sd.question?.titleSlug,
              code: sd.code,
              timestamp: Date.now(),
            });
          }
        }
      } catch (e) {}
    });
    return origSend.apply(this, arguments);
  };

  // Automatic submission page detection when directly navigating or refreshing /submissions/<id>/
  function checkSubmissionPage() {
    try {
      const match = window.location.pathname.match(/\/problems\/([^\/]+)\/submissions\/(\d+)/);
      if (!match) return;
      const slug = match[1];
      const subId = match[2];

      const code = getCode();
      if (!code || code.length <= 15) return;

      console.log('[CodeRecall Injected] Direct submission page inspection resolved code:', { slug, subId, codeLength: code.length });
      dispatchAcceptedSubmission({
        status_msg: 'Accepted',
        status_code: 10,
        submission_id: subId,
        submissionId: subId,
        slug,
        code,
        lang: lastSubmittedLang || 'cpp',
        timestamp: Date.now(),
      });
    } catch (e) {}
  }

  setTimeout(checkSubmissionPage, 1200);
  setTimeout(checkSubmissionPage, 3000);
})();
