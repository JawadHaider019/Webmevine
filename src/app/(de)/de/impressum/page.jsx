import LegalPageShell from '@/components/LegalPageShell';

export const metadata = {
  title: 'Impressum | WebMavien',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://webmavien.com/de/impressum' },
};

// Approved legal text from Ahmad will be inserted inside <LegalPageShell>.
export default function ImpressumPage() {
  return (
    <LegalPageShell
      eyebrow="Rechtliche Hinweise"
      title="Impressum"
      backHref="/de"
      backLabel="Zurück zur Startseite"
    />
  );
}
