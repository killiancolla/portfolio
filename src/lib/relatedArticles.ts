/**
 * Maps each service page to the blog article slugs that best relate to it.
 * Used to render "À lire aussi" / "Further reading" blocks on service pages.
 */
export const serviceRelatedSlugs: Record<string, { fr: string[]; en: string[] }> = {
  'creation-landing-page-nice': {
    fr: ['cout-site-internet-2026', 'creation-site-internet-nice', 'developpeur-web-freelance-nice-comment-choisir'],
    en: ['create-website-nice-france', 'hire-freelance-web-developer-nice-france'],
  },
  'creation-site-vitrine-nice': {
    fr: ['cout-site-internet-2026', 'creation-site-internet-nice', 'site-internet-restaurant-nice', 'site-internet-mairie-alpes-maritimes'],
    en: ['create-website-nice-france', 'hire-freelance-web-developer-nice-france', 'website-town-hall-association-french-riviera'],
  },
  'site-e-commerce-nice': {
    fr: ['cout-site-internet-2026', 'wordpress-ou-site-sur-mesure-nice', 'creation-site-internet-nice'],
    en: ['create-website-nice-france', 'hire-freelance-web-developer-nice-france'],
  },
  'developpement-saas': {
    fr: ['developpeur-web-alpes-maritimes-06-tarifs-prestations', 'developpeur-web-freelance-nice-comment-choisir', 'wordpress-ou-site-sur-mesure-nice'],
    en: ['hire-freelance-web-developer-nice-france', 'create-website-nice-france'],
  },
};

/**
 * Maps each blog article slug to 1–3 other article slugs on close topics.
 * Never includes self. Used to render "Articles liés" / "Related articles" at the end of posts.
 */
export const articleRelatedSlugs: Record<string, Record<string, string[]>> = {
  fr: {
    'cout-site-internet-2026': ['creation-site-internet-nice', 'developpeur-web-alpes-maritimes-06-tarifs-prestations', 'site-internet-mairie-alpes-maritimes'],
    'creation-site-internet-nice': ['cout-site-internet-2026', 'developpeur-web-freelance-nice-comment-choisir'],
    'developpeur-web-alpes-maritimes-06-tarifs-prestations': ['developpeur-web-freelance-nice-comment-choisir', 'cout-site-internet-2026'],
    'developpeur-web-freelance-nice-comment-choisir': ['developpeur-web-alpes-maritimes-06-tarifs-prestations', 'creation-site-internet-nice'],
    'wordpress-ou-site-sur-mesure-nice': ['cout-site-internet-2026', 'creation-site-internet-nice'],
    'mettre-a-jour-site-internet-commerce-nice': ['site-internet-restaurant-nice', 'creation-site-internet-nice'],
    'site-internet-restaurant-nice': ['cout-site-internet-2026', 'creation-site-internet-nice', 'site-internet-mairie-alpes-maritimes'],
    'site-internet-mairie-alpes-maritimes': ['cout-site-internet-2026', 'creation-site-internet-nice'],
  },
  en: {
    'create-website-nice-france': ['hire-freelance-web-developer-nice-france'],
    'website-update-checklist-nice': ['restaurant-website-nice', 'create-website-nice-france'],
    'hire-freelance-web-developer-nice-france': ['create-website-nice-france'],
    'restaurant-website-nice': ['website-town-hall-association-french-riviera'],
    'website-town-hall-association-french-riviera': ['create-website-nice-france', 'hire-freelance-web-developer-nice-france'],
  },
};
