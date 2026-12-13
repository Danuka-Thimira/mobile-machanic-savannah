import type { Metadata } from 'next';
import { ExternalLink, Mail, MessageSquare, Phone } from 'lucide-react';
import { BUSINESS } from '@/content/business';
import { QuoteForm } from '@/components/QuoteForm';
import { LazySavannahMap } from '@/components/LazySavannahMap';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Contact & Request a Quote | Savannah, GA',
  description:
    'Call, message on WhatsApp, check hours on our Google Business Profile, or send a quote request to ABC Mobile Mechanic in Savannah, GA.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <section className="bg-white text-neutral-950 pt-12 pb-14 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-mono-meta text-xs text-neutral-500">
            {BUSINESS.cityState} · Direct Dispatch
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight max-w-2xl">
            Call or Request a Quote
          </h1>
          <p className="text-base text-neutral-600 max-w-xl leading-relaxed">
            Share your vehicle and neighborhood in Savannah. We confirm pricing before starting work.
          </p>
        </div>
      </section>

      <section className="bg-white text-neutral-950 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="border border-neutral-200 divide-y divide-neutral-200">
              <div className="p-5 space-y-1.5">
                <p className="font-mono-meta text-xs text-neutral-500 flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                  <span>Phone (Call for Quote)</span>
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="block text-base font-semibold text-neutral-950 hover:text-amber-700 underline underline-offset-4"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>

              <div className="p-5 space-y-1.5">
                <p className="font-mono-meta text-xs text-neutral-500 flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                  <span>WhatsApp</span>
                </p>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-base font-semibold text-neutral-950 hover:text-amber-700 underline underline-offset-4"
                >
                  {BUSINESS.whatsappDisplay}
                </a>
              </div>

              <div className="p-5 space-y-1.5">
                <p className="font-mono-meta text-xs text-neutral-500 flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                  <span>Email</span>
                </p>
                <a
                  href={BUSINESS.emailHref}
                  className="block text-base font-semibold text-neutral-950 hover:text-amber-700 underline underline-offset-4 break-all"
                >
                  {BUSINESS.emailDisplay}
                </a>
              </div>

              <div className="p-5 space-y-2">
                <p className="font-mono-meta text-xs text-neutral-500">Opening Hours</p>
                <p className="text-sm text-neutral-700">{BUSINESS.hoursDisplay}</p>
                <a
                  href={BUSINESS.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-4"
                >
                  <span>View Hours on Google Business Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <LazySavannahMap />
          </div>

          <div id="quote-form" className="lg:col-span-7">
            <div className="border border-neutral-200 p-6 sm:p-8 bg-white space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold">Request a Quote Form</h2>
                <p className="text-sm text-neutral-600">
                  Fill in your vehicle and problem to prepare your quote summary.
                </p>
              </div>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
