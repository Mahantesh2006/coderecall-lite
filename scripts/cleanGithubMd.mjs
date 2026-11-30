/**
 * One-time cleanup: deletes all .md files from solutions/ on GitHub
 * Run: node scripts/cleanGithubMd.mjs
 *
 * Reads GITHUB_TOKEN from .env.local automatically.
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Read .env.local
const __dirname = dirname(fileURLToPath(import.meta.url));
let token = process.env.GITHUB_TOKEN;
let repo  = process.env.GITHUB_REPO || 'coderecall-solutions';

// Try reading from .env.local if not set
try {
  const envPath = join(__dirname, '..', '.env.local');
  const env = readFileSync(envPath, 'utf-8');
  for (const line of env.split('\n')) {
    const [k, ...rest] = line.split('=');
    const v = rest.join('=').trim().replace(/^['"]|['"]$/g, '');
    if (k?.trim() === 'GITHUB_TOKEN' && !token) token = v;
    if (k?.trim() === 'GITHUB_REPO'  && repo === 'Mahantesh2006/CodeRecall') repo = v || repo;
  }
} catch { /* no .env.local */ }

if (!token) {
  console.error('❌  Set GITHUB_TOKEN env var or add it to .env.local');
  process.exit(1);
}

const [owner, repoName] = repo.split('/');
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: 'application/vnd.github.v3+json',
  'User-Agent': 'CodeRecall-cleanup',
};

async function listSolutions() {
  const url = `https://api.github.com/repos/${owner}/${repoName}/contents/solutions`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new Error(`Failed to list solutions/: ${res.status} ${e.message || ''}`);
  }
  return res.json();
}

async function deleteFile(path, sha) {
  const url = `https://api.github.com/repos/${owner}/${repoName}/contents/${path}`;
  const res = await fetch(url, {
    method: 'DELETE',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: `chore: remove ${path} (switching to code-only sync)`,
      sha,
    }),
  });
  return res.ok;
}

async function main() {
  console.log(`\n🔍  Scanning solutions/ in ${owner}/${repoName}…\n`);
  const files = await listSolutions();
  const mdFiles = files.filter(f => f.type === 'file' && f.name.endsWith('.md') && f.name !== 'README.md');

  if (mdFiles.length === 0) {
    console.log('✅  No .md files to remove (README.md is kept).');
    return;
  }

  console.log(`🗑   Found ${mdFiles.length} .md file(s) to delete:\n`);
  mdFiles.forEach(f => console.log(`    ${f.name}`));
  console.log('');

  let deleted = 0;
  for (const file of mdFiles) {
    process.stdout.write(`  Deleting ${file.path}… `);
    const ok = await deleteFile(file.path, file.sha);
    console.log(ok ? '✅' : '❌');
    if (ok) deleted++;
  }

  console.log(`\n🎉  Done — deleted ${deleted}/${mdFiles.length} .md files from solutions/`);
  console.log('    Now run "Sync to GitHub" from the dashboard to re-push .cpp files only.\n');
}

main().catch(err => { console.error('Error:', err.message); process.exit(1); });
