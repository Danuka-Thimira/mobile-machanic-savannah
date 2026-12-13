import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, Phone } from 'lucide-react';
import { BUSINESS } from '@/content/business';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '@/lib/schema';
import { FaqAccordion } from '@/components/FaqAccordion';
import { QuoteForm } from '@/components/QuoteForm';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BUSINESS.services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = BUSINESS.services.find((s) => s.slug === slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = BUSINESS.services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = BUSINESS.services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd data={buildServiceSchema(service)} />
      <JsonLd data={buildFaqSchema(service.faq)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.shortTitle, path: `/services/${service.slug}` },
        ])}
      />

      <section className="bg-white text-neutral-950 pt-10 pb-16 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono-meta text-neutral-600 hover:text-neutral-950 mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="font-mono-meta text-xs text-neutral-500">
                  {service.categoryLabel} · {BUSINESS.cityState}
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950">
                  {service.title}
                </h1>
                <p className="text-lg font-medium text-neutral-900 leading-relaxed">
                  {service.problemLead}
                </p>
                <p className="text-base text-neutral-600 leading-relaxed max-w-2xl">
                  {service.benefitLead}
                </p>
              </div>

              <div className="pt-6 border-t border-neutral-200 space-y-4">
                <p className="font-mono-meta text-xs text-neutral-600">
                  Estimate: <span className="text-neutral-950 font-semibold">{service.priceLabel}</span>
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-neutral-950 text-white rounded-md hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call for a {service.shortTitle} Quote</span>
                  </a>
                  <a
                    href="#service-quote"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold border border-neutral-300 text-neutral-950 rounded-md hover:border-neutral-950 transition-colors whitespace-nowrap shrink-0"
                  >
                    Send Vehicle Details
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full overflow-hidden border border-neutral-200 bg-neutral-100">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0A0A0A] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Common Signs You Need This Service
            </h2>
            <ul className="divide-y divide-neutral-800 border-t border-b border-neutral-800">
              {service.symptoms.map((symptom) => (
                <li key={symptom} className="py-4 text-sm sm:text-base text-neutral-300">
                  {symptom}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              What We Check & Do On Site
            </h2>
            <ul className="divide-y divide-neutral-800 border-t border-b border-neutral-800">
              {service.included.map((item) => (
                <li key={item} className="py-4 flex items-start gap-3 text-sm sm:text-base text-neutral-200">
                  <Check className="w-4 h-4 text-amber-500 shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 text-neutral-950 py-16 sm:py-20 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl font-bold">Service Questions</h2>
            <FaqAccordion items={service.faq} />

            <div className="pt-6 border-t border-neutral-200 space-y-3">
              <p className="font-mono-meta text-xs text-neutral-500">Where We Come To You</p>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {BUSINESS.serviceAreas.join(' · ')}
              </p>
            </div>
          </div>

          <div id="service-quote" className="lg:col-span-7">
            <div className="border border-neutral-200 bg-white p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-bold">
                Request a {service.shortTitle} Quote
              </h2>
              <p className="text-sm text-neutral-600">
                Tell us your vehicle and Savannah location for an honest estimate.
              </p>
              <QuoteForm defaultService={service.title} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white text-neutral-950 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-display text-2xl font-bold">Other Mobile Repairs in Savannah</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="border border-neutral-200 p-5 hover:border-neutral-950 transition-colors space-y-1.5"
              >
                <p className="font-mono-meta text-xs text-neutral-500">{other.categoryLabel}</p>
                <p className="font-display text-base font-bold text-neutral-950">{other.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
