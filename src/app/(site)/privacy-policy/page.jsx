import LegalPageShell from '@/components/LegalPageShell';

export const metadata = {
  title: 'Privacy Policy | WebMavien',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://webmavien.com/privacy-policy' },
};

// Approved legal text from Ahmad will be inserted inside <LegalPageShell>.
export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      backHref="/"
      backLabel="Back to Home"
    />
  );
}
