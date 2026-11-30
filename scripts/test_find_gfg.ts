import { GEEKSFORGEEKS_DSA } from '../src/lib/sheetsData';
import { findAuthenticGfgArticle } from '../src/lib/gfgAuthenticData';

let dummyCount = 0;
let cleanCount = 0;
let multiApproachCount = 0;
const dummyProblems: any[] = [];
const topicBreakdown: Record<string, { total: number; dummy: number; multi: number }> = {};

for (const topic of GEEKSFORGEEKS_DSA.topics) {
  topicBreakdown[topic.title] = { total: 0, dummy: 0, multi: 0 };
  for (const prob of topic.problems) {
    topicBreakdown[topic.title].total++;
    const art = findAuthenticGfgArticle(prob);
    if (!art) continue;

    if (art.approaches.length > 1) {
      multiApproachCount++;
      topicBreakdown[topic.title].multi++;
    }

    let isDummy = false;
    for (const app of art.approaches) {
      const cpp = app.code?.cpp || '';
      if (
        cpp.includes('result = max(result, arr[i])') ||
        cpp.includes('Optimal algorithmic solution for') ||
        cpp.includes('void sortArray(vector<int>& arr) { sort(')
      ) {
        isDummy = true;
        break;
      }
    }

    if (isDummy) {
      dummyCount++;
      topicBreakdown[topic.title].dummy++;
      dummyProblems.push({
        topic: topic.title,
        id: prob.leetcodeId,
        title: prob.title,
        slug: prob.slug,
        articleUrl: prob.articleUrl
      });
    } else {
      cleanCount++;
    }
  }
}

console.log('Total GFG problems:', 555);
console.log('Clean genuine code:', cleanCount);
console.log('Dummy placeholder code:', dummyCount);
console.log('Multi-approach count:', multiApproachCount);
console.log('\nBreakdown by topic:');
for (const [top, stats] of Object.entries(topicBreakdown)) {
  console.log(`  ${top}: total=${stats.total}, dummy=${stats.dummy}, multi=${stats.multi}`);
}

import * as fs from 'fs';
fs.writeFileSync('scripts/gfg_enrichment/all_gfg_dummies.json', JSON.stringify(dummyProblems, null, 2));
