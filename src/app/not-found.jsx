import Link from 'next/link';
import { ArrowRight, BookOpen, Cpu, Home, Layers, PhoneCall } from 'lucide-react';

export const metadata = {
  title: 'Page Not Found (404) | WebMavien',
  description:
    'The page you are looking for could not be found. Explore WebMavien services, case studies, and engineering blog guides.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-[80vh] bg-gradient-to-b from-zinc-50 to-white flex items-center justify-center px-4 py-24">
      <div className="max-w-2xl w-full bg-white rounded-3xl border border-gray-200 shadow-xl p-8 sm:p-12 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 text-xs font-['Manrope'] font-bold uppercase tracking-widest mb-4">
          404 · Page Not Found
        </span>
        <h1 className="font-['Marcellus'] text-3xl sm:text-5xl font-bold text-gray-900 mb-4">
          This Page Has Moved or Doesn&apos;t Exist
        </h1>
        <p className="font-['Manrope'] text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
          Let&apos;s get you back on track. Explore our 21-day web, SaaS MVP, and custom CRM development services, read our technical guides, or book a free strategy call.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left mb-8">
          <Link
            href="/services"
            className="flex items-center justify-between p-4 rounded-2xl border border-gray-200 hover:border-red-500 hover:bg-red-50/40 transition-all group"
          >
            <div className="flex items-center gap-3">
              <Cpu className="w-5 h-5 text-red-600" />
              <div>
                <p className="font-['Marcellus'] font-bold text-gray-900 text-base">Services</p>
                <p className="font-['Manrope'] text-xs text-gray-500">MVP, SaaS, CRM & E-Commerce</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
          </Link>

          <Link
            href="/blog"
            className="flex items-center justify-between p-4 rounded-2xl border border-gray-200 hover:border-red-500 hover:bg-red-50/40 transition-all group"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-red-600" />
              <div>
                <p className="font-['Marcellus'] font-bold text-gray-900 text-base">Engineering Blog</p>
                <p className="font-['Manrope'] text-xs text-gray-500">Architecture & founder playbooks</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
          </Link>

          <Link
            href="/casestudies"
            className="flex items-center justify-between p-4 rounded-2xl border border-gray-200 hover:border-red-500 hover:bg-red-50/40 transition-all group"
          >
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-red-600" />
              <div>
                <p className="font-['Marcellus'] font-bold text-gray-900 text-base">Case Studies</p>
                <p className="font-['Manrope'] text-xs text-gray-500">Real launches & client ROI</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
          </Link>

          <Link
            href="/contact"
            className="flex items-center justify-between p-4 rounded-2xl border border-gray-200 hover:border-red-500 hover:bg-red-50/40 transition-all group"
          >
            <div className="flex items-center gap-3">
              <PhoneCall className="w-5 h-5 text-red-600" />
              <div>
                <p className="font-['Marcellus'] font-bold text-gray-900 text-base">Book a Free Call</p>
                <p className="font-['Manrope'] text-xs text-gray-500">30-min strategy & scope session</p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
          </Link>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-black hover:bg-red-600 text-white font-['Manrope'] font-semibold text-sm transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Back to Homepage</span>
        </Link>
      </div>
    </main>
  );
}
