import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, Phone } from 'lucide-react';
import { BUSINESS } from '@/content/business';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'About ABC Mobile Mechanic in Savannah, GA',
  description:
    'Learn how ABC Mobile Mechanic handles driveway and roadside auto repair across Savannah, Pooler, Garden City, Thunderbolt, and Tybee Island.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />

      <section className="bg-white text-neutral-950 pt-12 pb-16 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono-meta text-xs text-neutral-500">
              {BUSINESS.aboutSection.index} · {BUSINESS.cityState}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
              {BUSINESS.aboutSection.headline}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5 text-base sm:text-lg text-neutral-700 leading-relaxed">
              {BUSINESS.aboutSection.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-neutral-950 text-white rounded-md hover:bg-neutral-800 transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call for a Quote</span>
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold border border-neutral-300 text-neutral-950 rounded-md hover:border-neutral-950 transition-colors"
                >
                  View Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden border border-neutral-200 bg-neutral-100">
                <img
                  src={BUSINESS.whyUsSection.wideImage}
                  alt={BUSINESS.whyUsSection.wideImageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 text-neutral-950 py-16 sm:py-20 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-display text-3xl font-bold">Business Details & Service Area</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Any experience, licensing, or credential fields not yet supplied by the business owner remain marked as placeholders.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-neutral-200 border-t border-b border-neutral-200 bg-white px-6">
            {BUSINESS.aboutSection.credentials.map((row) => (
              <div
                key={row.label}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span className="font-mono-meta text-xs text-neutral-500">{row.label}</span>
                <span className="text-sm font-medium text-neutral-950 sm:text-right">
                  {row.value}
                </span>
              </div>
            ))}
            <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-mono-meta text-xs text-neutral-500">Towns Covered</span>
              <span className="text-sm text-neutral-700 sm:text-right max-w-md">
                {BUSINESS.serviceAreas.join(' · ')}
              </span>
            </div>
            <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-mono-meta text-xs text-neutral-500">Google Profile</span>
              <a
                href={BUSINESS.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-4"
              >
                <span>Open Google Business Profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
