import snapshot from './codex.json';
import { readProfiles } from './profile-tokens.mjs';

export const profiles = readProfiles(snapshot) as {
  handle: string;
  url: string;
  tokens: number;
  checkedAt: string;
}[];
if (!profiles.length) throw new Error('No verified profiles');
export const totalTokens = profiles.reduce((sum, profile) => sum + profile.tokens, 0);
const dates = profiles.map(profile => profile.checkedAt.slice(0, 10)).sort();
export const firstCheck = dates[0];
export const lastCheck = dates[dates.length - 1];
