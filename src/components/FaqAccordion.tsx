'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/content/business';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question} className="py-1">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full py-5 flex items-center justify-between gap-6 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <span className="text-base sm:text-lg font-semibold text-neutral-950 group-hover:text-amber-700 transition-colors duration-150">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-neutral-500 shrink-0 transition-transform duration-150 ${
                  isOpen ? 'rotate-180 text-neutral-950' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
