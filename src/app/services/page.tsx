import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS } from '@/content/business';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildFaqSchema } from '@/lib/schema';
import { FaqAccordion } from '@/components/FaqAccordion';

export const metadata: Metadata = {
  title: 'Mobile Mechanic Services in Savannah, GA',
  description:
    'On-site battery, starter, alternator, brake pad and rotor replacement, check-engine diagnostics, oil changes, and pre-purchase car inspections in Savannah, GA.',
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <JsonLd data={buildFaqSchema(BUSINESS.faqs)} />

      <section className="bg-white text-neutral-950 pt-12 pb-16 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="font-mono-meta text-xs text-neutral-500">
            Savannah, GA · Mobile Auto Repair
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight max-w-3xl">
            Mobile Mechanic Services in Savannah
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 max-w-2xl leading-relaxed">
            Every repair starts with a phone quote. We bring tools to your driveway, apartment lot, or workplace across Savannah and nearby towns.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-neutral-950 text-white rounded-md hover:bg-neutral-800 transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call for a Quote</span>
            </a>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold border border-neutral-300 text-neutral-950 rounded-md hover:border-neutral-950 transition-colors"
            >
              Request a Quote Online
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#0A0A0A] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="pb-6 border-b border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">All Mobile Services</h2>
            <p className="font-mono-meta text-xs text-neutral-400">
              Savannah, GA · On-Site Service
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {BUSINESS.services.map((service, index) => (
              <article
                key={service.slug}
                className="border border-neutral-800 bg-[#141414] flex flex-col justify-between overflow-hidden"
              >
                <div className="aspect-[16/10] bg-neutral-900 overflow-hidden border-b border-neutral-800">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono-meta text-xs text-neutral-400">
                      <span>0{index + 1} · {service.categoryLabel}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {service.problemLead} {service.benefitLead}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-800 flex items-center justify-between gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-amber-400 transition-colors"
                    >
                      <span>View {service.shortTitle} Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 pt-6 border-t border-neutral-800 font-mono-meta text-xs text-neutral-400">
            {BUSINESS.pricingPlaceholderNote}
          </p>
        </div>
      </section>

      <section className="bg-neutral-50 text-neutral-950 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <p className="font-mono-meta text-xs text-neutral-500">Pricing & Service Questions</p>
            <h2 className="font-display text-3xl font-bold">Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={BUSINESS.faqs} />
        </div>
      </section>
    </>
  );
}
