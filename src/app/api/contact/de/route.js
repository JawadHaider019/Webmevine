import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MIN_SUBMIT_MS = 3000;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

const ipBuckets = globalThis.__wmDeContactRateLimit || new Map();
globalThis.__wmDeContactRateLimit = ipBuckets;

function getClientIp(request) {
  const fwd = request.headers.get('x-forwarded-for') || '';
  return fwd.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipBuckets.set(ip, timestamps);
  return false;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

async function sendEmail({ name, email, company, message }) {
  const to = process.env.CONTACT_TO_EMAIL || 'team@webmavien.com';
  const subject = `[WebMavien DE] Neue Projektanfrage von ${name}`;
  const textBody = [
    'Neue Anfrage über die deutsche Website (/de/kontakt):',
    '',
    `Name: ${name}`,
    `E-Mail-Adresse: ${email}`,
    `Unternehmen: ${company || '—'}`,
    '',
    'Was möchten Sie umsetzen?',
    message,
  ].join('\n');

  // 1. Resend API if configured
  if (process.env.RESEND_API_KEY) {
    const from = process.env.SMTP_FROM || 'WebMavien <noreply@webmavien.com>';
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        text: textBody,
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`Resend failed (${res.status}): ${detail}`);
    }
    return { mode: 'resend' };
  }

  // 2. SMTP via Nodemailer if configured
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const port = Number(process.env.SMTP_PORT || 587);
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      replyTo: email,
      subject,
      text: textBody,
      encoding: 'utf-8',
    });
    return { mode: 'smtp' };
  }

  // 3. Staging test inbox (Ethereal) when no production mail env is set
  const testAccount = await nodemailer.createTestAccount();
  const transporter = nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  const info = await transporter.sendMail({
    from: `"WebMavien Staging" <${testAccount.user}>`,
    to,
    replyTo: email,
    subject,
    text: textBody,
    encoding: 'utf-8',
  });
  const previewUrl = nodemailer.getTestMessageUrl(info);
  if (previewUrl) {
    console.info('[contact/de] Staging Ethereal preview URL:', previewUrl);
  }
  return { mode: 'ethereal', previewUrl };
}

export async function POST(request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Das hat leider nicht geklappt. Bitte schreiben Sie uns an team@webmavien.com.' },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Das hat leider nicht geklappt. Bitte schreiben Sie uns an team@webmavien.com.' },
      { status: 400 }
    );
  }

  // Honeypot trap: silently accept without sending
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  // Minimum time check
  const startedAt = Number(body.startedAt || 0);
  if (!startedAt || Date.now() - startedAt < MIN_SUBMIT_MS) {
    return NextResponse.json(
      { error: 'Das hat leider nicht geklappt. Bitte schreiben Sie uns an team@webmavien.com.' },
      { status: 400 }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const fieldErrors = {};
  if (!name) fieldErrors.name = 'Bitte füllen Sie dieses Feld aus.';
  if (!email) fieldErrors.email = 'Bitte füllen Sie dieses Feld aus.';
  else if (!isValidEmail(email)) {
    fieldErrors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
  }
  if (!message) fieldErrors.message = 'Bitte füllen Sie dieses Feld aus.';

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json({ fieldErrors }, { status: 422 });
  }

  try {
    await sendEmail({ name, email, company, message });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact/de] Email send failed:', err);
    return NextResponse.json(
      { error: 'Das hat leider nicht geklappt. Bitte schreiben Sie uns an team@webmavien.com.' },
      { status: 500 }
    );
  }
}
