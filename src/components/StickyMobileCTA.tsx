"use client";

import Link from 'next/link';
import { Phone } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { BUSINESS_PHONE_HREF } from '@/lib/seo/business';

const HIDDEN_SEGMENTS = ['contact', 'booking', 'confirmation'];

export default function StickyMobileCTA() {
  const pathName = usePathname();
  const segments = pathName.split('/');
  const locale = segments[1] || 'fr';
  const isFr = locale === 'fr';
  const lastSegment = segments[segments.length - 1];

  if (HIDDEN_SEGMENTS.includes(lastSegment)) return null;

  const handlePhoneClick = () => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'phone_click', {
        page_location: window.location.href,
      });
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 safe-bottom">
      <div className="flex border-t border-border bg-background/95 backdrop-blur-md">
        <a
          href={BUSINESS_PHONE_HREF}
          onClick={handlePhoneClick}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-foreground hover:bg-card transition-colors"
          aria-label={isFr ? 'Appeler Killian Colla' : 'Call Killian Colla'}
        >
          <Phone className="w-4 h-4 text-primary" />
          {isFr ? 'Appeler' : 'Call'}
        </a>
        <div className="w-px bg-border" />
        <Link
          href={`/${locale}/contact`}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          {isFr ? 'Devis gratuit' : 'Free quote'}
        </Link>
      </div>
    </div>
  );
}
