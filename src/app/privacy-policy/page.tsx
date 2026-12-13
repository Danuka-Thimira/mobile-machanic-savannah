import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS } from '@/content/business';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy policy for ABC Mobile Mechanic in Savannah, GA explaining how quote requests and contact details are used.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ])}
      />

      <section className="bg-white text-neutral-950 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-3 pb-8 border-b border-neutral-200">
            <p className="font-mono-meta text-xs text-neutral-500">
              Last updated · {BUSINESS.privacyPolicy.lastUpdated}
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight">Privacy Policy</h1>
            <p className="text-base text-neutral-600">
              Plain-language summary of how {BUSINESS.name} handles details you share on this site.
            </p>
          </div>

          <div className="space-y-8">
            {BUSINESS.privacyPolicy.sections.map((section) => (
              <div key={section.title} className="space-y-2">
                <h2 className="font-display text-xl font-bold text-neutral-950">
                  {section.title}
                </h2>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-neutral-200">
            <Link
              href="/contact"
              className="text-sm font-semibold text-neutral-950 underline underline-offset-4 hover:text-amber-700"
            >
              Contact {BUSINESS.name}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
