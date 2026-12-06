/** Shared business profile constants – keep in sync with Google Business Profile */

/** Site-wide last-modified date — update when making significant content changes.
 *  Used in: homepage WebPage JSON-LD dateModified + footer visible date. */
export const SITE_DATE_MODIFIED = '2026-12-04';

export const BUSINESS_PHONE = '+33 6 95 04 11 66';
export const BUSINESS_PHONE_DISPLAY = '06 95 04 11 66';
export const BUSINESS_PHONE_HREF = 'tel:+33695041166';

/** Google Business Profile reviews — update manually when ratings change */
export const GOOGLE_REVIEWS_RATING = '5,0';
export const GOOGLE_REVIEWS_URL = 'https://maps.google.com/?cid=9231679485473355594';

export const BUSINESS_AREA_SERVED = [
  { '@type': 'City', name: 'Monaco' },
  { '@type': 'City', name: 'Nice' },
  { '@type': 'City', name: 'Cannes' },
  { '@type': 'City', name: 'Carros' },
  { '@type': 'City', name: 'Antibes' },
  { '@type': 'City', name: 'Grasse' },
  { '@type': 'City', name: 'Menton' },
  { '@type': 'City', name: 'Mougins' },
  { '@type': 'City', name: 'Cagnes-sur-Mer' },
  { '@type': 'City', name: 'Le Cannet' },
  { '@type': 'City', name: 'Sophia Antipolis' },
  { '@type': 'City', name: 'Saint-Laurent-du-Var' },
  { '@type': 'City', name: 'Villeneuve-Loubet' },
  { '@type': 'City', name: 'Tourrettes-sur-Loup' },
  { '@type': 'City', name: 'Villefranche-sur-Mer' },
] as const;

export const BUSINESS_SAME_AS = [
  'https://www.linkedin.com/in/killian-colla-46b48b207/',
  'https://x.com/_killiandev',
  'https://maps.google.com/?cid=9231679485473355594',
  'https://www.pagesjaunes.fr/pros/65692844',
  'https://www.codeur.com/-killian_colla',
];
