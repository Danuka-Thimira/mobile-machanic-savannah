'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { BUSINESS } from '@/content/business';

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <Link
          href="/"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-neutral-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
        >
          {BUSINESS.name}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-neutral-950 transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS.phoneHref}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-neutral-950 rounded-md hover:bg-neutral-800 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            {BUSINESS.hero.primaryCtaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-neutral-300 text-neutral-950 bg-white hover:bg-neutral-100 transition-colors duration-150 cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden fixed inset-x-0 top-16 z-50 border-t border-b border-neutral-200 bg-white px-4 py-4 space-y-1 shadow-lg max-h-[calc(100vh-7.5rem)] overflow-y-auto"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 px-2 text-base font-medium text-neutral-900 border-b border-neutral-100 last:border-b-0"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <a
              href={BUSINESS.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-neutral-950 rounded-md"
            >
              {BUSINESS.hero.primaryCtaLabel}
            </a>
            <Link
              href="/contact#quote-form"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-neutral-950 border border-neutral-300 rounded-md"
            >
              {BUSINESS.hero.secondaryCtaLabel}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
