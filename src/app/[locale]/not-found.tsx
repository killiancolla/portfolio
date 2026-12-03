"use client";

import Link from 'next/link';
import { useLocale } from 'next-intl';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  const locale = useLocale();
  const isFr = locale === 'fr';

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
        404
      </p>
      <h1 className="text-4xl sm:text-5xl font-bold mb-4">
        {isFr ? 'Page introuvable' : 'Page not found'}
      </h1>
      <p className="text-muted-foreground mb-8 max-w-md">
        {isFr
          ? "La page que vous cherchez n'existe pas ou a été déplacée."
          : 'The page you are looking for does not exist or has been moved.'}
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          {isFr ? 'Accueil' : 'Home'}
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href={`/${locale}/creation-landing-page-nice`}
          className="inline-flex items-center gap-2 border border-border px-5 py-2.5 rounded-sm text-sm font-semibold hover:border-primary/50 transition-colors"
        >
          {isFr ? 'Services' : 'Services'}
        </Link>
        <Link
          href={`/${locale}/contact`}
          className="inline-flex items-center gap-2 border border-border px-5 py-2.5 rounded-sm text-sm font-semibold hover:border-primary/50 transition-colors"
        >
          Contact
        </Link>
      </div>
    </main>
  );
}
