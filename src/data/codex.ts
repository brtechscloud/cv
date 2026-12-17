import snapshot from './codex.json';

// Keep the values exactly as displayed on the profiles. The totals are approximate.
const scales: Record<string, number> = { K: 1e3, M: 1e6, B: 1e9, T: 1e12 };
const handles = new Set<string>();

export const profiles = snapshot.profiles.map(({ handle, lifetime }) => {
  if (!/^[a-z0-9_-]+$/.test(handle) || handles.has(handle)) {
    throw new Error(`Invalid or duplicate ChatGPT profile: ${handle}`);
  }
  handles.add(handle);
  const parts = /^(\d+(?:\.\d+)?)([KMBT]?)$/.exec(lifetime);
  if (!parts) throw new Error(`Missing or invalid lifetime token count for ${handle}`);
  const tokens = Number(parts[1]) * (scales[parts[2]] ?? 1);
  if (!Number.isSafeInteger(tokens)) throw new Error(`Invalid token count for ${handle}`);
  return { handle, tokens, url: `https://chatgpt.com/u/${handle}` };
});

export const totalTokens = profiles.reduce((sum, profile) => sum + profile.tokens, 0);
export const asOf = snapshot.asOf;
if (!profiles.length || new Date(asOf).toISOString().slice(0, 10) !== asOf) {
  throw new Error('Provide verified ChatGPT profiles and the date of the reading');
}
