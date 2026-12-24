import Link from 'next/link';

/**
 * Clean, responsive container for legal pages (/de/impressum, /de/datenschutz,
 * /privacy-policy). Kept intentionally simple for high readability on mobile
 * and desktop.
 */
export default function LegalPageShell({
  eyebrow,
  title,
  backHref = '/',
  backLabel = 'Back to Home',
  children = null,
}) {
  return (
    <main className="min-h-[70vh] bg-white pt-32 pb-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-neutral-200 pb-6">
          <Link
            href={backHref}
            className="inline-block font-['Manrope'] text-xs font-semibold uppercase tracking-wider text-neutral-500 transition hover:text-red-600"
          >
            &larr; {backLabel}
          </Link>
          {eyebrow && (
            <p className="mt-4 font-['Manrope'] text-xs font-bold uppercase tracking-widest text-red-600">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 font-['Marcellus'] text-3xl text-neutral-900 sm:text-4xl">
            {title}
          </h1>
        </div>

        <article className="space-y-6 font-['Manrope'] text-base leading-relaxed text-neutral-700">
          {children}
        </article>
      </div>
    </main>
  );
}
