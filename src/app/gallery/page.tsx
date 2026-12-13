import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { BUSINESS } from '@/content/business';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Mobile Repair Gallery | Savannah, GA',
  description:
    'Photos of on-site diagnostic scans, brake inspections, battery load testing, and mobile service van work across Savannah, Georgia.',
  alternates: {
    canonical: '/gallery',
  },
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ])}
      />

      <section className="bg-white text-neutral-950 pt-12 pb-16 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <p className="font-mono-meta text-xs text-neutral-500">
              Field Work · {BUSINESS.cityState}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
              In the Driveway & On the Curb
            </h1>
            <p className="text-base text-neutral-600 leading-relaxed">
              A look at the tools, diagnostics, and on-site repairs we bring across Savannah and nearby neighborhoods.
            </p>
          </div>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-neutral-950 text-white rounded-md hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call for a Quote</span>
          </a>
        </div>
      </section>

      <section className="bg-[#0A0A0A] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {BUSINESS.gallery.map((photo, index) => (
              <figure
                key={photo.id}
                className="border border-neutral-800 bg-[#141414] overflow-hidden flex flex-col"
              >
                <div className="aspect-[3/4] overflow-hidden bg-neutral-900">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-5 border-t border-neutral-800 space-y-1.5">
                  <p className="font-mono-meta text-xs text-neutral-400">
                    0{index + 1} · {photo.area}
                  </p>
                  <p className="text-sm font-medium text-white">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-neutral-400">
              Need a mechanic at your home or workplace today?
            </p>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold bg-white text-neutral-950 rounded-md hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0"
            >
              Request a Quote Online
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
