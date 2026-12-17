// The published values are rounded by ChatGPT. Never count the same handle twice.
const scales = { K: 1e3, M: 1e6, B: 1e9, T: 1e12 };

export function readProfiles({ handles, profiles }) {
  const seen = new Set();
  return profiles.map(({ handle, lifetimeTokens, checkedAt }) => {
    if (!/^[a-z0-9_-]+$/.test(handle) || !handles.includes(handle) || seen.has(handle)) {
      throw new Error('Unapproved or duplicate ChatGPT profile');
    }
    seen.add(handle);
    const parts = typeof lifetimeTokens === 'string' && /^(\d+(?:\.\d+)?)([KMBT]?)$/.exec(lifetimeTokens);
    if (!parts) throw new Error(`Invalid lifetime token count for ${handle}`);
    const tokens = Math.round(Number(parts[1]) * (scales[parts[2]] ?? 1));
    if (!Number.isSafeInteger(tokens) || tokens <= 0) throw new Error(`Invalid total for ${handle}`);
    if (
      typeof checkedAt !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?Z)?$/.test(checkedAt) ||
      !Number.isFinite(Date.parse(checkedAt)) ||
      Date.parse(checkedAt) > Date.now() ||
      new Date(checkedAt).toISOString().slice(0, 10) !== checkedAt.slice(0, 10)
    ) {
      throw new Error(`Invalid verification date for ${handle}`);
    }
    return { handle, lifetimeTokens, checkedAt, tokens, url: `https://chatgpt.com/u/${handle}` };
  });
}

export function mergeProfiles(snapshot, feed) {
  const current = new Map(readProfiles(snapshot).map(profile => [profile.handle, profile]));
  const updates = readProfiles({ handles: snapshot.handles, profiles: feed.profiles });
  for (const profile of updates) {
    const previous = current.get(profile.handle);
    if (previous && Date.parse(profile.checkedAt) <= Date.parse(previous.checkedAt)) continue;
    if (previous && profile.tokens < previous.tokens) throw new Error('Lifetime tokens decreased');
    current.set(profile.handle, profile);
  }
  const profiles = snapshot.handles
    .filter(handle => current.has(handle))
    .map(handle => {
      const { lifetimeTokens, checkedAt } = current.get(handle);
      return { handle, lifetimeTokens, checkedAt };
    });
  return { handles: snapshot.handles, profiles };
}
