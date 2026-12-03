import Link from 'next/link';
import { GOOGLE_REVIEWS_RATING, GOOGLE_REVIEWS_URL } from '@/lib/seo/business';

interface GoogleReviewsProps {
  locale: string;
}

export default function GoogleReviews({ locale }: GoogleReviewsProps) {
  return (
    <div className="inline-flex items-center gap-2 text-sm flex-wrap justify-center">
      <span className="text-yellow-400 tracking-tight" aria-hidden="true">★★★★★</span>
      <span className="font-semibold">
        {GOOGLE_REVIEWS_RATING} {locale === 'fr' ? 'sur Google' : 'on Google'}
      </span>
      <Link
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary underline hover:opacity-80 transition-opacity"
      >
        {locale === 'fr' ? 'Voir les avis' : 'See reviews'}
      </Link>
    </div>
  );
}
