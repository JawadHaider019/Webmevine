// Single-admin session auth.
//
// The credentials live in server-only environment variables; a successful
// login returns an httpOnly, signed session cookie. Nothing secret is ever
// sent to the browser. Implemented with Web Crypto so the exact same code
// runs in middleware (Edge runtime) and in route handlers (Node runtime).

export const SESSION_COOKIE = 'wm_admin_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const encoder = new TextEncoder();

function requiredSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      'ADMIN_SESSION_SECRET is missing or too short. Set a random string of at least 32 characters.'
    );
  }
  return secret;
}

function base64UrlEncode(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(value) {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(padded + '='.repeat((4 - (padded.length % 4)) % 4));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function hmacKey() {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(requiredSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

async function sha256(value) {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(value)));
}

function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

/** Compares two strings without leaking length or position through timing. */
async function secureStringEqual(a, b) {
  // Digesting first makes the compared buffers a fixed 32 bytes, so an
  // attacker cannot learn the secret's length from the comparison.
  return constantTimeEqual(await sha256(String(a)), await sha256(String(b)));
}

/** True when the submitted credentials match the configured admin. */
export async function verifyAdminCredentials(email, password) {
  const expectedEmail = process.env.ADMIN_EMAIL;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedEmail || !expectedPassword) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set on the server.');
  }
  const emailOk = await secureStringEqual(
    String(email || '').trim().toLowerCase(),
    expectedEmail.trim().toLowerCase()
  );
  const passwordOk = await secureStringEqual(String(password || ''), expectedPassword);
  // Both comparisons always run, so a wrong email costs the same as a wrong password.
  return emailOk && passwordOk;
}

/** Signs a session token for the given subject. */
export async function createSessionToken(subject) {
  const payload = {
    sub: String(subject),
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE,
  };
  const body = base64UrlEncode(encoder.encode(JSON.stringify(payload)));
  const signature = new Uint8Array(
    await crypto.subtle.sign('HMAC', await hmacKey(), encoder.encode(body))
  );
  return `${body}.${base64UrlEncode(signature)}`;
}

/** Returns the session payload if the token is authentic and unexpired, else null. */
export async function readSessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const [body, signature] = token.split('.');
  if (!body || !signature) return null;
  try {
    const valid = await crypto.subtle.verify(
      'HMAC',
      await hmacKey(),
      base64UrlDecode(signature),
      encoder.encode(body)
    );
    if (!valid) return null;
    const payload = JSON.parse(new TextDecoder().decode(base64UrlDecode(body)));
    if (!payload?.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: SESSION_MAX_AGE,
};
