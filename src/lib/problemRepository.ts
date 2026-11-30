import { Problem } from './types';
import { enhanceProblemWithKnownSolution, isCodeStub, isSyntheticHallucinatedCode } from './problemLibrary';
import { INITIAL_PROBLEMS } from './data';

const USER_CODE_STORAGE_KEY = 'leetcodesync_user_cpp_code_v1';
const USER_SUBMISSIONS_STORAGE_KEY = 'leetcodesync_user_submissions_v1';

class ProblemRepository {
  private userCodeMap: Map<string, string> = new Map();
  private submissionMap: Map<string, Problem> = new Map();

  constructor() {
    this.initFromStorage();
  }

  private initFromStorage() {
    if (typeof window === 'undefined') {
      try {
        const req = eval('require');
        const fs = req('fs');
        const path = req('path');
        const storagePath = path.join(process.cwd(), 'src', 'data', 'userSubmissions.json');
        if (fs.existsSync(storagePath)) {
          const raw = fs.readFileSync(storagePath, 'utf8');
          const data = JSON.parse(raw);
          if (data && typeof data === 'object') {
            if (data.userCode && typeof data.userCode === 'object') {
              for (const [key, val] of Object.entries(data.userCode)) {
                if (typeof val === 'string' && val.trim() !== '' && !isCodeStub(val) && !isSyntheticHallucinatedCode(val)) {
                  this.userCodeMap.set(key.toLowerCase(), val);
                }
              }
            }
            if (Array.isArray(data.submissions)) {
              for (const item of data.submissions) {
                if (item && item.slug) {
                  const cleanSlug = item.slug.toLowerCase().trim();
                  if (item.code && (isCodeStub(item.code) || isSyntheticHallucinatedCode(item.code))) {
                    item.code = undefined;
                  }
                  this.submissionMap.set(cleanSlug, item);
                  if (item.code && !isCodeStub(item.code) && !isSyntheticHallucinatedCode(item.code)) {
                    this.userCodeMap.set(cleanSlug, item.code);
                  }
                }
              }
            }
          }
        }
      } catch (e) {
        console.warn('[ProblemRepository] Server storage initialization warning:', e);
      }
      return;
    }

    try {
      // 1. Load isolated user C++ code store
      const rawUserCode = localStorage.getItem(USER_CODE_STORAGE_KEY);
      if (rawUserCode) {
        const parsed = JSON.parse(rawUserCode);
        if (parsed && typeof parsed === 'object') {
          for (const [key, val] of Object.entries(parsed)) {
            if (typeof val === 'string' && val.trim() !== '' && !isCodeStub(val) && !isSyntheticHallucinatedCode(val)) {
              this.userCodeMap.set(key.toLowerCase(), val);
            }
          }
        }
      }

      // 2. Load user submissions store
      const rawSubmissions = localStorage.getItem(USER_SUBMISSIONS_STORAGE_KEY);
      if (rawSubmissions) {
        const parsed = JSON.parse(rawSubmissions);
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (item && item.slug) {
              const cleanSlug = item.slug.toLowerCase().trim();
              if (item.code && (isCodeStub(item.code) || isSyntheticHallucinatedCode(item.code))) {
                item.code = undefined;
              }
              this.submissionMap.set(cleanSlug, item);
              if (item.code && !isCodeStub(item.code) && !isSyntheticHallucinatedCode(item.code)) {
                this.userCodeMap.set(cleanSlug, item.code);
              }
            }
          }
        }
      }

      // 3. Also load any additional stored problems from leetcodesync_problems
      const rawStoredProblems = localStorage.getItem('leetcodesync_problems');
      if (rawStoredProblems) {
        const parsed = JSON.parse(rawStoredProblems);
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (item && item.slug) {
              const cleanSlug = item.slug.toLowerCase().trim();
              if (item.code && (isCodeStub(item.code) || isSyntheticHallucinatedCode(item.code))) {
                item.code = undefined;
              }
              if (!this.submissionMap.has(cleanSlug)) {
                this.submissionMap.set(cleanSlug, item);
              }
              if (item.code && !isCodeStub(item.code) && !isSyntheticHallucinatedCode(item.code) && !this.userCodeMap.has(cleanSlug)) {
                this.userCodeMap.set(cleanSlug, item.code);
              }
            }
          }
        }
      }
    } catch (e) {
      console.warn('[ProblemRepository] Storage initialization warning:', e);
    }
  }

  public recordSubmissions(problems: Problem[]) {
    if (!Array.isArray(problems) || problems.length === 0) return;
    for (const p of problems) {
      if (p && p.slug) {
        const cleanSlug = p.slug.toLowerCase().trim();
        if (p.code && !isCodeStub(p.code) && !isSyntheticHallucinatedCode(p.code)) {
          this.userCodeMap.set(cleanSlug, p.code.trim());
        }
        const hydrated = this.hydrateProblem(p);
        this.submissionMap.set(cleanSlug, hydrated);
      }
    }
    this.persist();
  }

  private persist() {
    if (typeof window === 'undefined') {
      try {
        const req = eval('require');
        const fs = req('fs');
        const path = req('path');
        const storagePath = path.join(process.cwd(), 'src', 'data', 'userSubmissions.json');
        const dir = path.dirname(storagePath);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        const codeObj: Record<string, string> = {};
        this.userCodeMap.forEach((val, key) => {
          codeObj[key] = val;
        });
        const subArray = Array.from(this.submissionMap.values());
        const payload = {
          userCode: codeObj,
          submissions: subArray,
          updatedAt: new Date().toISOString(),
        };
        fs.writeFileSync(storagePath, JSON.stringify(payload, null, 2), 'utf8');
      } catch (e) {
        console.warn('[ProblemRepository] Server persist warning:', e);
      }
      return;
    }

    try {
      const codeObj: Record<string, string> = {};
      this.userCodeMap.forEach((val, key) => {
        codeObj[key] = val;
      });
      localStorage.setItem(USER_CODE_STORAGE_KEY, JSON.stringify(codeObj));

      const subArray = Array.from(this.submissionMap.values());
      localStorage.setItem(USER_SUBMISSIONS_STORAGE_KEY, JSON.stringify(subArray));
    } catch (e) {
      console.warn('[ProblemRepository] Persist warning:', e);
    }
  }

  /**
   * Save user submitted C++ code in isolated storage.
   * This is IMMUTABLE and cannot be overwritten by background syncs unless new valid code is provided.
   */
  public saveUserCode(slug: string, code: string) {
    if (!slug || !code || code.trim().length <= 10 || isCodeStub(code) || isSyntheticHallucinatedCode(code)) return;
    const cleanSlug = slug.toLowerCase().trim();
    this.userCodeMap.set(cleanSlug, code.trim());
    this.persist();
  }

  /**
   * Purge stale or cached submission IDs and memory entries before batch or single sync.
   */
  public purgeStaleCache() {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('leetcodesync_last_submission_cache');
        localStorage.removeItem('leetcodesync_lastSubmissionCode');
        localStorage.removeItem('leetcodesync_lastSubmissionSlug');
      } catch (e) {
        console.warn('[ProblemRepository] Cache purge warning:', e);
      }
    }
  }

  /**
   * Get user submitted C++ code for a problem slug.
   */
  public getUserCode(slug: string): string | undefined {
    if (!slug) return undefined;
    return this.userCodeMap.get(slug.toLowerCase().trim());
  }

  /**
   * Hydrate a problem object with isolated user C++ code or synthesized C++ solution.
   */
  public hydrateProblem(problem: Problem): Problem {
    const slug = (problem.slug || problem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).toLowerCase().trim();
    const isolatedUserCode = this.userCodeMap.get(slug);

    let baseProblem = problem;
    if (this.submissionMap.has(slug)) {
      const stored = this.submissionMap.get(slug)!;
      baseProblem = {
        ...stored,
        ...problem,
        code: (problem.code && !isCodeStub(problem.code) && !isSyntheticHallucinatedCode(problem.code))
          ? problem.code
          : (stored.code && !isCodeStub(stored.code) && !isSyntheticHallucinatedCode(stored.code))
          ? stored.code
          : undefined,
        solutionCode: {
          ...(typeof stored.solutionCode === 'object' ? stored.solutionCode : {}),
          ...(typeof problem.solutionCode === 'object' ? problem.solutionCode : {}),
        }
      };
    }

    if (isolatedUserCode && isolatedUserCode.trim().length > 10 && !isCodeStub(isolatedUserCode) && !isSyntheticHallucinatedCode(isolatedUserCode)) {
      // Determine the correct language slot so we don't override the wrong language
      const lang = (baseProblem.language || 'cpp').toLowerCase();
      const langKey = lang.includes('py') ? 'python' : (lang.includes('ts') || lang.includes('js')) ? 'typescript' : lang.includes('java') ? 'java' : 'cpp';
      baseProblem = {
        ...baseProblem,
        code: isolatedUserCode,
        solutionCode: {
          ...(typeof baseProblem.solutionCode === 'object' ? baseProblem.solutionCode : {}),
          [langKey]: isolatedUserCode,
        },
      };
    } else if (baseProblem.code && !isCodeStub(baseProblem.code) && !isSyntheticHallucinatedCode(baseProblem.code)) {
      this.userCodeMap.set(slug, baseProblem.code);
    } else if (baseProblem.code && (isCodeStub(baseProblem.code) || isSyntheticHallucinatedCode(baseProblem.code))) {
      baseProblem = {
        ...baseProblem,
        code: undefined,
      };
    }

    return enhanceProblemWithKnownSolution(baseProblem);
  }

  /**
   * Record new problem submission cleanly in isolated store.
   */
  public recordSubmission(problem: Problem) {
    const slug = (problem.slug || problem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).toLowerCase().trim();

    if (problem.code && problem.code.trim().length > 10 && !isCodeStub(problem.code) && !isSyntheticHallucinatedCode(problem.code)) {
      this.userCodeMap.set(slug, problem.code.trim());
    } else if (problem.code && (isCodeStub(problem.code) || isSyntheticHallucinatedCode(problem.code))) {
      problem.code = undefined;
    }

    this.submissionMap.set(slug, problem);
    const hydrated = this.hydrateProblem(problem);
    this.submissionMap.set(slug, hydrated);
    this.persist();
    return hydrated;
  }

  /**
   * Get all initial and user problems fully hydrated and separated.
   */
  public getAllProblems(): Problem[] {
    const map = new Map<string, Problem>();

    // 1. Initial problems
    for (const p of INITIAL_PROBLEMS) {
      const slug = p.slug.toLowerCase();
      map.set(slug, this.hydrateProblem(p));
    }

    // 2. User submissions (override initial if user solved it)
    this.submissionMap.forEach((p, slug) => {
      map.set(slug, this.hydrateProblem(p));
    });

    return Array.from(map.values()).sort((a, b) => {
      const aTime = new Date(a.solvedAt || a.createdAt || a.updatedAt || 0).getTime();
      const bTime = new Date(b.solvedAt || b.createdAt || b.updatedAt || 0).getTime();
      return bTime - aTime;
    });
  }
}

const globalForRepo = globalThis as unknown as { problemRepository?: ProblemRepository };
export const problemRepository = globalForRepo.problemRepository || (globalForRepo.problemRepository = new ProblemRepository());
