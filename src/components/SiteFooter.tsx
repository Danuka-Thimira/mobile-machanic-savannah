import Link from 'next/link';
import { BUSINESS } from '@/content/business';

export function SiteFooter() {
  return (
    <footer className="bg-neutral-950 text-neutral-200 border-t border-neutral-800 pb-20 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          <div className="md:col-span-5 space-y-4">
            <p className="font-display text-xl font-bold text-white tracking-tight">
              {BUSINESS.name}
            </p>
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              On-site auto repair and diagnostics across Savannah, Georgia and nearby coastal communities.
            </p>
            <p className="font-mono-meta text-xs text-neutral-400">
              {BUSINESS.cityState} · Mobile Driveway & Roadside Service
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono-meta text-xs text-neutral-400">Pages</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Quote
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-mono-meta text-xs text-neutral-400">Direct Contact</h2>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li>
                <a href={BUSINESS.phoneHref} className="hover:text-white underline underline-offset-4">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-4"
                >
                  {BUSINESS.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={BUSINESS.emailHref} className="hover:text-white underline underline-offset-4">
                  {BUSINESS.emailDisplay}
                </a>
              </li>
              <li className="text-neutral-400">{BUSINESS.hoursDisplay}</li>
              <li>
                <a
                  href={BUSINESS.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-500 hover:text-amber-400 underline underline-offset-4"
                >
                  Open Google Business Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. Serving {BUSINESS.cityState}.</p>
          <p>
            Unverified details are marked as [PLACEHOLDER] until confirmed by the owner.
          </p>
        </div>
      </div>
    </footer>
  );
}
