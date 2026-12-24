'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiMail, FiPhone, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { Loader2 } from 'lucide-react';
import CalendlyEmbed from '@/components/CalendlyEmbed';

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export default function GermanContactClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [startedAt, setStartedAt] = useState(0);

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitted(false);

    const errors = {};
    if (!name.trim()) errors.name = 'Bitte füllen Sie dieses Feld aus.';
    if (!email.trim()) errors.email = 'Bitte füllen Sie dieses Feld aus.';
    else if (!isValidEmail(email)) {
      errors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
    }
    if (!message.trim()) errors.message = 'Bitte füllen Sie dieses Feld aus.';

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact/de', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          message: message.trim(),
          website,
          startedAt,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        } else {
          setSubmitError(
            data.error ||
              'Das hat leider nicht geklappt. Bitte schreiben Sie uns an team@webmavien.com.'
          );
        }
        return;
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
      setFieldErrors({});
    } catch {
      setSubmitError(
        'Das hat leider nicht geklappt. Bitte schreiben Sie uns an team@webmavien.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-white overflow-x-hidden">
      <section className="bg-gradient-to-br from-black via-red-700 to-black text-white pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-['Marcellus'] text-4xl sm:text-6xl mb-4">
            Projekt anfragen
          </h1>
          <p className="mx-auto max-w-2xl font-['Manrope'] text-base sm:text-lg text-white/90">
            Beschreiben Sie kurz, was Sie planen, oder buchen Sie direkt ein Gespräch.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs space-y-4"
            >
              {/* Hidden honeypot field */}
              <div
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
              >
                <label htmlFor="de-website">Website</label>
                <input
                  id="de-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 font-['Manrope'] text-xs text-red-800"
                >
                  <FiAlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                  <span>
                    Das hat leider nicht geklappt. Bitte schreiben Sie uns an{' '}
                    <a href="mailto:team@webmavien.com" className="underline font-semibold">
                      team@webmavien.com
                    </a>
                    .
                  </span>
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 font-['Manrope'] text-xs text-emerald-900"
                >
                  <FiCheckCircle className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>
                    Vielen Dank! Ihre Anfrage ist angekommen. Wir melden uns per E-Mail bei Ihnen.
                  </span>
                </div>
              )}

              <div>
                <label htmlFor="de-name" className="block font-['Manrope'] text-xs font-semibold text-neutral-800">
                  Name *
                </label>
                <input
                  id="de-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 font-['Manrope'] text-sm text-neutral-900 focus:border-red-600 focus:outline-none"
                />
                {fieldErrors.name && (
                  <p className="mt-1 font-['Manrope'] text-xs text-red-600">{fieldErrors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="de-email" className="block font-['Manrope'] text-xs font-semibold text-neutral-800">
                  E-Mail-Adresse *
                </label>
                <input
                  id="de-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 font-['Manrope'] text-sm text-neutral-900 focus:border-red-600 focus:outline-none"
                />
                {fieldErrors.email && (
                  <p className="mt-1 font-['Manrope'] text-xs text-red-600">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="de-company" className="block font-['Manrope'] text-xs font-semibold text-neutral-800">
                  Unternehmen (optional)
                </label>
                <input
                  id="de-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 font-['Manrope'] text-sm text-neutral-900 focus:border-red-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="de-message" className="block font-['Manrope'] text-xs font-semibold text-neutral-800">
                  Was möchten Sie umsetzen? *
                </label>
                <textarea
                  id="de-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 font-['Manrope'] text-sm text-neutral-900 focus:border-red-600 focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1 font-['Manrope'] text-xs text-red-600">{fieldErrors.message}</p>
                )}
              </div>

              <p className="font-['Manrope'] text-xs text-neutral-600 leading-relaxed">
                Wir verwenden Ihre Angaben, um Ihre Anfrage zu beantworten. Mehr dazu in unserer{' '}
                <Link href="/de/datenschutz" className="text-red-600 underline hover:text-red-700">
                  Datenschutzerklärung
                </Link>
                .
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-['Manrope'] text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60 cursor-pointer"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Anfrage senden
              </button>
            </form>

            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 space-y-4">
              <h2 className="font-['Marcellus'] text-2xl text-neutral-900">
                Direktkontakt
              </h2>
              <a
                href="mailto:team@webmavien.com"
                className="flex items-center gap-3 font-['Manrope'] text-sm text-neutral-700 hover:text-red-600"
              >
                <FiMail className="h-4 w-4 text-red-600 shrink-0" />
                team@webmavien.com
              </a>
              <a
                href="tel:+15203672261"
                className="flex items-center gap-3 font-['Manrope'] text-sm text-neutral-700 hover:text-red-600"
              >
                <FiPhone className="h-4 w-4 text-red-600 shrink-0" />
                +1 (520) 367-2261
              </a>
              <a
                href="https://wa.me/15203672261"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-['Manrope'] text-sm text-neutral-700 hover:text-red-600"
              >
                <FaWhatsapp className="h-4 w-4 text-red-600 shrink-0" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <CalendlyEmbed />
          </div>
        </div>
      </section>
    </main>
  );
}
