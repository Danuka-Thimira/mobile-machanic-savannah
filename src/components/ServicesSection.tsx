'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Wrench } from 'lucide-react';
import { BUSINESS, type ServiceCategory } from '@/content/business';

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [imgFailed, setImgFailed] = useState(false);

  const visibleServices =
    activeCategory === 'all'
      ? BUSINESS.services
      : BUSINESS.services.filter((s) => s.category === activeCategory);

  const previewImage =
    activeCategory === 'all'
      ? BUSINESS.servicesSection.featuredImage
      : visibleServices[0]?.image || BUSINESS.servicesSection.featuredImage;

  const previewAlt =
    activeCategory === 'all'
      ? BUSINESS.servicesSection.featuredImageAlt
      : visibleServices[0]?.imageAlt || BUSINESS.servicesSection.featuredImageAlt;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#0A0A0A] text-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-neutral-800">
          <h2
            id="services-heading"
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-2xl"
          >
            {BUSINESS.servicesSection.headline}
          </h2>
          <p className="font-mono-meta text-xs sm:text-sm text-neutral-400 whitespace-nowrap shrink-0">
            {BUSINESS.servicesSection.index}
          </p>
        </div>

        <div className="pt-8 pb-12 flex justify-end">
          <p className="text-sm sm:text-base text-neutral-300 max-w-md leading-relaxed">
            {BUSINESS.servicesSection.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] max-h-[520px] w-full overflow-hidden bg-neutral-900 border border-neutral-800">
              {!imgFailed ? (
                <img
                  src={previewImage}
                  alt={previewAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-neutral-900 text-neutral-400">
                  <Wrench className="w-8 h-8 mb-3 text-amber-500" aria-hidden="true" />
                  <p className="text-sm font-medium text-white">On-Site Savannah Auto Repair</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div
              role="tablist"
              aria-label="Filter services by repair type"
              className="flex flex-wrap items-center gap-2 border-b border-neutral-800 pb-4"
            >
              {BUSINESS.servicesSection.categories.map((cat) => {
                const selected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 border ${
                      selected
                        ? 'bg-white text-neutral-950 border-white'
                        : 'bg-transparent text-neutral-300 border-neutral-700 hover:border-neutral-400 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-xs font-mono-meta text-neutral-400 pb-2 border-b border-neutral-800">
              <span>Service</span>
              <span>Details</span>
            </div>

            <ul className="divide-y divide-neutral-800">
              {visibleServices.map((service) => (
                <li key={service.slug} className="py-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1.5 max-w-lg">
                      <Link
                        href={`/services/${service.slug}`}
                        className="group inline-flex items-center gap-2 text-lg font-semibold text-white hover:text-amber-400 transition-colors duration-150"
                      >
                        <span>{service.title}</span>
                        <ArrowRight
                          className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition-transform duration-150"
                          aria-hidden="true"
                        />
                      </Link>
                      <p className="text-sm text-neutral-400 leading-relaxed">{service.summary}</p>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <Link
                        href={`/services/${service.slug}`}
                        className="font-mono-meta text-xs text-neutral-300 hover:text-amber-400 transition-colors duration-150 whitespace-nowrap"
                      >
                        View service →
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <p className="pt-4 border-t border-neutral-800 font-mono-meta text-xs text-neutral-400">
              {BUSINESS.pricingPlaceholderNote}
            </p>
          </div>
        </div>

        <div className="pt-14 mt-14 border-t border-neutral-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold bg-white text-neutral-950 rounded-md hover:bg-neutral-200 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {BUSINESS.hero.primaryCtaLabel}
          </a>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold border border-neutral-700 text-white rounded-md hover:border-white transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              View All Services
            </Link>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold border border-neutral-700 text-white rounded-md hover:border-amber-500 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {BUSINESS.hero.secondaryCtaLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
