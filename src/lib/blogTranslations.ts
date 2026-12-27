/**
 * Explicit translation pairs between FR and EN blog slugs.
 * Articles not listed here have no translation in the other language.
 */
export const translationPairs: [string, string][] = [
  ['creation-site-internet-nice', 'create-website-nice-france'],
  ['developpeur-web-freelance-nice-comment-choisir', 'hire-freelance-web-developer-nice-france'],
  ['mettre-a-jour-site-internet-commerce-nice', 'website-update-checklist-nice'],
  ['site-internet-restaurant-nice', 'restaurant-website-nice'],
  ['site-internet-mairie-alpes-maritimes', 'website-town-hall-association-french-riviera'],
];

// Build slug → { fr, en } lookup from the pairs above
const slugMap = new Map<string, { fr: string; en: string }>();
for (const [fr, en] of translationPairs) {
  slugMap.set(fr, { fr, en });
  slugMap.set(en, { fr, en });
}

/**
 * Returns the slug in targetLocale for a given article, or null if no translation exists.
 */
export function getTranslatedBlogSlug(
  _currentLocale: string,
  targetLocale: string,
  slug: string
): string | null {
  const pair = slugMap.get(slug);
  if (!pair) return null;
  return pair[targetLocale as 'fr' | 'en'] ?? null;
}

/**
 * Returns both locale slugs for a given slug, or null if the slug has no paired translation.
 */
export function getBlogTranslationPair(slug: string): { fr: string; en: string } | null {
  return slugMap.get(slug) ?? null;
}
