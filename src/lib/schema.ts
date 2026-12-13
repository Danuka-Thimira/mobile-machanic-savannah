import { BUSINESS, SITE_URL, type FaqItem, type ServiceItem } from '@/content/business';

export function buildLocalBusinessSchema() {
  const base = SITE_URL.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: BUSINESS.name,
    description: BUSINESS.tagline,
    url: base,
    sameAs: [BUSINESS.googleProfileUrl],
    address: {
      '@type': 'PostalAddress',
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.state,
      addressCountry: 'US',
    },
    areaServed: BUSINESS.serviceAreas.map((area) => ({
      '@type': 'Place',
      name: `${area}, GA`,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Mobile Mechanic Services',
      itemListElement: BUSINESS.services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          url: `${base}/services/${service.slug}`,
          description: service.summary,
        },
      })),
    },
  };
}

export function buildServiceSchema(service: ServiceItem) {
  const base = SITE_URL.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    url: `${base}/services/${service.slug}`,
    provider: {
      '@type': 'AutoRepair',
      name: BUSINESS.name,
      url: base,
      address: {
        '@type': 'PostalAddress',
        addressLocality: BUSINESS.city,
        addressRegion: BUSINESS.state,
        addressCountry: 'US',
      },
    },
    areaServed: BUSINESS.serviceAreas.map((area) => ({
      '@type': 'Place',
      name: `${area}, GA`,
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  const base = SITE_URL.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}
