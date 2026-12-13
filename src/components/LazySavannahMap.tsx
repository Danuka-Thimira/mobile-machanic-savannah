'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { BUSINESS } from '@/content/business';

export function LazySavannahMap() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div className="border border-neutral-200 bg-neutral-100 overflow-hidden">
        <div className="px-4 py-2.5 bg-white border-b border-neutral-200 flex items-center justify-between text-xs font-mono-meta text-neutral-600">
          <span>Savannah, GA Service Zone</span>
          <a
            href={BUSINESS.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-950 underline underline-offset-4 hover:text-amber-700"
          >
            Open Google Business Profile
          </a>
        </div>
        <iframe
          title="Savannah, Georgia service area map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-81.25%2C31.95%2C-80.84%2C32.16&layer=mapnik&marker=32.0809%2C-81.0912"
          className="w-full h-72 sm:h-80 border-0"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="border border-neutral-200 bg-neutral-50 p-6 sm:p-8 flex flex-col justify-between gap-6">
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-neutral-950">
          <MapPin className="w-5 h-5 text-amber-600" aria-hidden="true" />
          <h3 className="font-display text-lg font-bold">Savannah & Surrounding Areas</h3>
        </div>
        <p className="text-sm text-neutral-600 leading-relaxed">
          We travel across {BUSINESS.serviceAreas.join(' · ')}. Maps load only when requested to keep pages fast on mobile data.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-neutral-950 rounded-md hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          Load Savannah Service Map
        </button>
        <a
          href={BUSINESS.googleProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-neutral-950 border border-neutral-300 bg-white rounded-md hover:border-neutral-950 transition-colors"
        >
          Open Google Business Profile
        </a>
      </div>
    </div>
  );
}
