import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, ExternalLink, Phone, ShieldAlert } from 'lucide-react';
import { BUSINESS } from '@/content/business';
import { ServicesSection } from '@/components/ServicesSection';
import { FaqAccordion } from '@/components/FaqAccordion';
import { QuoteForm } from '@/components/QuoteForm';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'ABC Mobile Mechanic | Mobile Auto Repair in Savannah, GA',
  description:
    'Mobile mechanic service in Savannah, Georgia and surrounding areas. Driveway diagnostics, brakes, batteries, alternators, oil changes, and used car inspections.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(BUSINESS.faqs)} />

      {/* 1. HERO SECTION */}
      <section aria-labelledby="hero-heading" className="bg-white text-neutral-950 pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.25rem,5.2vw,4.35rem)] font-bold leading-[1.03] tracking-tight text-neutral-950 max-w-4xl"
          >
            {BUSINESS.hero.headline}
          </h1>

          {/* 5-Frame Documentary Photo Strip (4 B&W + 1 Amber Focal Frame) */}
          <div className="mt-8 sm:mt-10 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
            {BUSINESS.hero.frames.map((frame) => (
              <figure
                key={frame.src}
                className="snap-start shrink-0 w-[68vw] sm:w-[40vw] lg:w-auto aspect-[3/4] bg-neutral-100 border border-neutral-200 overflow-hidden relative"
              >
                <img
                  src={frame.src}
                  alt={frame.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <figcaption className="sr-only">{frame.label}</figcaption>
              </figure>
            ))}
          </div>

          {/* Monospace Metadata Bar */}
          <div className="mt-4 pt-3 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono-meta text-[11px] sm:text-xs text-neutral-600">
            <span>{BUSINESS.name} — {BUSINESS.cityState}</span>
            <span>Savannah & Surrounding Areas</span>
            <span>{BUSINESS.hoursDisplay}</span>
          </div>

          {/* Subheadline + Bottom Action Row */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base sm:text-lg text-neutral-800 leading-relaxed max-w-lg">
                {BUSINESS.hero.subheadline}
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-neutral-950 text-white rounded-md hover:bg-neutral-800 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{BUSINESS.hero.primaryCtaLabel}</span>
            </a>

            <a
              href={BUSINESS.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 font-mono-meta text-xs text-neutral-600 hover:text-neutral-950 transition-colors text-center"
            >
              <span>{BUSINESS.hero.trustNote}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#quote-form"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold border border-neutral-300 text-neutral-950 rounded-md hover:border-neutral-950 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {BUSINESS.hero.secondaryCtaLabel}
            </a>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION (Immediately after Hero) */}
      <ServicesSection />

      {/* 3. REVIEWS SECTION (Immediately after Services) */}
      <section
        id="reviews"
        aria-labelledby="reviews-heading"
        className="bg-white text-neutral-950 py-20 sm:py-24 border-b border-neutral-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-neutral-200">
            <div className="space-y-3 max-w-2xl">
              <h2
                id="reviews-heading"
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950"
              >
                {BUSINESS.reviewsSection.headline}
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                {BUSINESS.reviewsSection.summary}
              </p>
            </div>
            <p className="font-mono-meta text-xs sm:text-sm text-neutral-500 whitespace-nowrap shrink-0">
              {BUSINESS.reviewsSection.index}
            </p>
          </div>

          <div className="mt-8 border border-neutral-200 bg-neutral-50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-neutral-700 leading-relaxed">
                {BUSINESS.reviewsSection.placeholderNotice}
              </p>
            </div>
            <a
              href={BUSINESS.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold bg-neutral-950 text-white rounded-md hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Google Business Profile</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS.reviewsSection.cards.map((card) => (
              <article
                key={card.id}
                className="border border-neutral-200 bg-white p-6 flex flex-col justify-between gap-6"
              >
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {card.quote}
                </p>
                <div className="pt-4 border-t border-neutral-100 text-xs font-mono-meta text-neutral-500 space-y-1">
                  <p className="text-neutral-950 font-medium">{card.author}</p>
                  <p>{card.area} · {card.service}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY US & SAVANNAH SERVICE AREAS */}
      <section
        id="why-us"
        aria-labelledby="why-us-heading"
        className="bg-white text-neutral-950 py-20 sm:py-24 border-b border-neutral-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
            <h2
              id="why-us-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 max-w-2xl"
            >
              {BUSINESS.whyUsSection.headline}
            </h2>
            <p className="font-mono-meta text-xs sm:text-sm text-neutral-500 whitespace-nowrap shrink-0">
              {BUSINESS.whyUsSection.index}
            </p>
          </div>

          <div className="pb-10 flex justify-end">
            <p className="text-base text-neutral-600 max-w-md leading-relaxed">
              {BUSINESS.whyUsSection.subheadline}
            </p>
          </div>

          {/* Full-width documentary image with measured contrast scrim */}
          <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden border border-neutral-200 bg-neutral-900">
            <img
              src={BUSINESS.whyUsSection.wideImage}
              alt={BUSINESS.whyUsSection.wideImageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6 text-white">
              <div className="space-y-2 max-w-xl">
                <p className="font-mono-meta text-xs text-neutral-300">
                  {BUSINESS.cityState} · Surrounding Areas
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {BUSINESS.name}
                </h3>
                <p className="text-sm text-neutral-200 leading-relaxed">
                  Serving {BUSINESS.serviceAreas.join(' · ')}.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-5 py-3 text-xs font-semibold bg-white text-neutral-950 rounded-md hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0"
              >
                Read How Mobile Repair Works
              </Link>
            </div>
          </div>

          {/* 4 Pillars */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BUSINESS.whyUsSection.pillars.map((pillar) => (
              <div key={pillar.number} className="pt-4 border-t border-neutral-200 space-y-2">
                <p className="font-mono-meta text-xs text-amber-700">{pillar.number}</p>
                <h3 className="font-display text-lg font-bold text-neutral-950">{pillar.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="bg-neutral-50 text-neutral-950 py-20 sm:py-24 border-b border-neutral-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <p className="font-mono-meta text-xs text-neutral-500">04 — Common Questions</p>
              <h2
                id="faq-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
              >
                Questions Drivers Ask First
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Straight answers about Savannah coverage, hours, driveway repairs, and quotes.
              </p>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={BUSINESS.faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT & QUOTE FORM SECTION */}
      <section
        id="quote-form"
        aria-labelledby="contact-heading"
        className="bg-white text-neutral-950 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono-meta text-xs text-neutral-500">
                {BUSINESS.contactSection.index}
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950"
              >
                {BUSINESS.contactSection.headline}
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                {BUSINESS.contactSection.intro}
              </p>

              <div className="pt-4 border-t border-neutral-200 space-y-4 text-sm">
                <div>
                  <p className="font-mono-meta text-xs text-neutral-500">Phone</p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-base font-semibold text-neutral-950 hover:text-amber-700 underline underline-offset-4"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="font-mono-meta text-xs text-neutral-500">WhatsApp</p>
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-neutral-950 hover:text-amber-700 underline underline-offset-4"
                  >
                    {BUSINESS.whatsappDisplay}
                  </a>
                </div>
                <div>
                  <p className="font-mono-meta text-xs text-neutral-500">Email</p>
                  <a
                    href={BUSINESS.emailHref}
                    className="text-base font-semibold text-neutral-950 hover:text-amber-700 underline underline-offset-4"
                  >
                    {BUSINESS.emailDisplay}
                  </a>
                </div>
                <div>
                  <p className="font-mono-meta text-xs text-neutral-500">Opening Hours</p>
                  <p className="text-neutral-700">{BUSINESS.hoursDisplay}</p>
                  <a
                    href={BUSINESS.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-1 text-xs font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-4"
                  >
                    <span>Check Hours on Google Business Profile</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-neutral-200 p-6 sm:p-8 bg-white">
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
