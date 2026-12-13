import Link from 'next/link';
import { Phone, FileText } from 'lucide-react';
import { BUSINESS } from '@/content/business';

export function MobileStickyBar() {
  return (
    <div
      role="region"
      aria-label="Quick call and quote actions"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 h-14 bg-neutral-950 border-t border-neutral-800 px-3 flex items-center gap-2"
    >
      <a
        href={BUSINESS.phoneHref}
        className="flex-1 h-10 inline-flex items-center justify-center gap-2 bg-white text-neutral-950 text-xs font-semibold rounded-md px-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
      >
        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Call for Quote</span>
      </a>
      <Link
        href="/contact#quote-form"
        className="flex-1 h-10 inline-flex items-center justify-center gap-2 border border-neutral-700 text-white text-xs font-semibold rounded-md px-3 whitespace-nowrap shrink-0 hover:border-amber-500 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
      >
        <FileText className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
        <span>Request Quote</span>
      </Link>
    </div>
  );
}
