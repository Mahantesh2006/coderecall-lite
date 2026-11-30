import { syncFromLeetCode, getAllProblems } from '../src/lib/db';
import { isDatabaseConfigured } from '../src/lib/prisma';

async function main() {
  console.log('--- Debugging Sync ---');
  console.log('isDatabaseConfigured:', isDatabaseConfigured());
  console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'SET' : 'NOT SET');
  
  console.log('\n1. Calling getAllProblems before sync...');
  const before = await getAllProblems();
  console.log('Before count:', before.length);

  console.log('\n2. Calling syncFromLeetCode("Mahantesh2006", { limit: 10 })...');
  try {
    const result = await syncFromLeetCode('Mahantesh2006', { limit: 10 });
    console.log('syncFromLeetCode result:', JSON.stringify(result, null, 2));
  } catch (err) {
    console.error('syncFromLeetCode threw error:', err);
  }

  console.log('\n3. Calling getAllProblems after sync...');
  const after = await getAllProblems({ bypassCache: true });
  console.log('After count:', after.length);
  if (after.length > 0) {
    console.log('Sample problem 0:');
    console.log({
      title: after[0].title,
      leetcodeId: after[0].leetcodeId,
      source: after[0].source,
      code: after[0].code ? after[0].code.slice(0, 50) + '...' : 'NO CODE',
      difficulty: after[0].difficulty,
      topics: after[0].topics,
    });
  }
}

main().catch(console.error);
