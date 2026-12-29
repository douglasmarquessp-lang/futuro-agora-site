import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const SESSION_SECONDS = 2 * 60 * 60;
export const DEVICE_SECONDS = 180 * 24 * 60 * 60;

export function matchesPassword(candidate: string, expected: string) {
  const digest = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(candidate), digest(expected));
}

export function sessionToken(id: string, expires: number, key: string) {
  const payload = `${id}.${expires}`;
  const signature = createHmac('sha256', key).update(payload).digest('hex');
  return `${payload}.${signature}`;
}

export function verifySessionToken(token: string, key: string, now = Date.now(), maxSeconds = SESSION_SECONDS) {
  const match = /^([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})\.([0-9]{13})\.([0-9a-f]{64})$/.exec(token);
  if (!match) return null;
  const [, id, expiry] = match;
  const expires = Number(expiry);
  if (expires <= now || expires - now > maxSeconds * 1000) return null;
  const expected = sessionToken(id, expires, key);
  return timingSafeEqual(Buffer.from(token), Buffer.from(expected)) ? { id, expires } : null;
}
