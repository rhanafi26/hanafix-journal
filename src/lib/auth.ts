import { cookies } from 'next/headers';
import crypto from 'crypto';
import { cacheLife } from 'next/cache';
export const SESSION_COOKIE = 'hanafix_session';
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function sign(value: string, secret: string) {
  return crypto.createHmac('sha256', secret).update(value).digest('hex');
}

export function createSessionToken(username: string) {
  const secret = process.env.SESSION_SECRET!;
  const payload = `${username}.${Date.now()}`;
  const sig = sign(payload, secret);
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = process.env.SESSION_SECRET!;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [username, ts, sig] = parts;
  const expected = sign(`${username}.${ts}`, secret);
  if (sig !== expected) return false;
  const age = Date.now() - Number(ts);
  if (Number.isNaN(age) || age > MAX_AGE_MS) return false;
  return true;
}

export async function isAuthenticated(): Promise<boolean> {
  'use cache: private';
  cacheLife({ stale: 60 });
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}