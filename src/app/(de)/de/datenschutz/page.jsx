import LegalPageShell from '@/components/LegalPageShell';

export const metadata = {
  title: 'Datenschutz | WebMavien',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://webmavien.com/de/datenschutz' },
};

// Approved legal text from Ahmad will be inserted inside <LegalPageShell>.
export default function DatenschutzPage() {
  return (
    <LegalPageShell
      eyebrow="Datenschutzerklärung"
      title="Datenschutz"
      backHref="/de"
      backLabel="Zurück zur Startseite"
    />
  );
}
