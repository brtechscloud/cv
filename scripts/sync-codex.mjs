import { readFile, writeFile } from 'node:fs/promises';
import { mergeProfiles } from '../src/data/profile-tokens.mjs';

const source = 'https://crawler.brtechs.ro/api/v1/lifetime-tokens';
const file = new URL('../src/data/codex.json', import.meta.url);
const snapshot = JSON.parse(await readFile(file, 'utf8'));

// Only public, approved totals. Never send ChatGPT or GitHub credentials.
async function loadFeed() {
  const response = await fetch(source, {
    headers: { Accept: 'application/json' },
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Public profile feed is unavailable');
  }
  return response.json();
}

let updated;
try {
  updated = mergeProfiles(snapshot, await loadFeed());
} catch (error) {
  if (!process.argv.includes('--optional')) throw error;
  console.warn('Using the checked-in profile snapshot. No valid public update was available.');
}
if (updated && JSON.stringify(updated) !== JSON.stringify(snapshot)) {
  await writeFile(file, JSON.stringify(updated, null, 2) + '\n');
  console.log(`Updated the build snapshot with ${updated.profiles.length} verified profiles.`);
}
