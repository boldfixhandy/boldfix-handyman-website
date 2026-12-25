import test from 'node:test';
import assert from 'node:assert/strict';
import { createRateLimiter, isHoneypotTriggered, normalizeClientKey } from './rateLimit.ts';

test('createRateLimiter allows requests up to maxRequests and blocks extras with retryAfterSeconds', () => {
  const limiter = createRateLimiter({ windowMs: 60_000, maxRequests: 3 });
  const t0 = 1_000_000;

  const r1 = limiter.check('contact:196.188.1.1', t0);
  assert.equal(r1.allowed, true);
  assert.equal(r1.remaining, 2);

  const r2 = limiter.check('contact:196.188.1.1', t0 + 1000);
  assert.equal(r2.allowed, true);
  assert.equal(r2.remaining, 1);

  const r3 = limiter.check('contact:196.188.1.1', t0 + 2000);
  assert.equal(r3.allowed, true);
  assert.equal(r3.remaining, 0);

  const r4 = limiter.check('contact:196.188.1.1', t0 + 3000);
  assert.equal(r4.allowed, false);
  assert.equal(r4.remaining, 0);
  assert.equal(r4.retryAfterSeconds, 57);
});

test('createRateLimiter isolates distinct IPs and resets cleanly after windowMs', () => {
  const limiter = createRateLimiter({ windowMs: 10_000, maxRequests: 1 });
  const t0 = 500_000;

  assert.equal(limiter.check('enquiries:1.1.1.1', t0).allowed, true);
  assert.equal(limiter.check('enquiries:1.1.1.1', t0 + 1000).allowed, false);
  assert.equal(limiter.check('enquiries:2.2.2.2', t0 + 1000).allowed, true);

  // After window expires
  assert.equal(limiter.check('enquiries:1.1.1.1', t0 + 10_001).allowed, true);
  limiter.prune(t0 + 30_000);
  assert.equal(limiter.size(), 0);
});

test('isHoneypotTriggered detects filled bot trap values and ignores empty strings', () => {
  assert.equal(isHoneypotTriggered(''), false);
  assert.equal(isHoneypotTriggered('   '), false);
  assert.equal(isHoneypotTriggered(undefined), false);
  assert.equal(isHoneypotTriggered(null), false);
  assert.equal(isHoneypotTriggered('https://spam.example'), true);
  assert.equal(isHoneypotTriggered('bot'), true);
});

test('normalizeClientKey strips IPv4-mapped IPv6 prefix and scopes by route', () => {
  assert.equal(normalizeClientKey('::ffff:196.188.1.10', 'contact'), 'contact:196.188.1.10');
  assert.equal(normalizeClientKey(undefined, 'enquiries'), 'enquiries:unknown');
});
