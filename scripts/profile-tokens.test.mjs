import assert from 'node:assert/strict';
import test from 'node:test';
import { mergeProfiles, readProfiles } from '../src/data/profile-tokens.mjs';

const handles = ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta'];
const snapshot = {
  handles,
  profiles: [{ handle: 'alpha', lifetimeTokens: '1.2B', checkedAt: '2025-01-01' }],
};
const reading = { handle: 'alpha', lifetimeTokens: '1.3B', checkedAt: '2025-01-02T09:30:00.000Z' };

test('new totals replace older readings and each approved profile contributes once', () => {
  const profiles = handles.map(handle => ({ ...reading, handle, lifetimeTokens: '250M' }));
  profiles[0] = reading;
  const updated = mergeProfiles(snapshot, { profiles });
  assert.equal(readProfiles(updated).reduce((sum, p) => sum + p.tokens, 0), 2_550_000_000);
});

test('missing and stale readings keep the previous value', () => {
  assert.deepEqual(mergeProfiles(snapshot, { profiles: [] }), snapshot);
  const stale = { ...reading, checkedAt: '2024-12-01' };
  assert.deepEqual(mergeProfiles(snapshot, { profiles: [stale] }), snapshot);
});

test('duplicate, malformed, unapproved and decreasing values are rejected', () => {
  assert.throws(() => mergeProfiles(snapshot, { profiles: [reading, reading] }));
  for (const invalid of [
    { handle: 'other' },
    { lifetimeTokens: '1.3B+' },
    { lifetimeTokens: '0' },
    { lifetimeTokens: '1.1B' },
    { checkedAt: '2025-02-31' },
  ]) {
    assert.throws(() => mergeProfiles(snapshot, { profiles: [{ ...reading, ...invalid }] }));
  }
});
