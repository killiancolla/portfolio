import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, Calendar, Phone } from 'lucide-react';
import { BUSINESS_PHONE, BUSINESS_AREA_SERVED, BUSINESS_SAME_AS, BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF } from '@/lib/seo/business';
import GoogleReviews from '@/components/GoogleReviews';
import { getBlogPosts } from '@/lib/blog';
import { serviceRelatedSlugs } from '@/lib/relatedArticles';

const siteUrl = 'https://www.killian-colla.com';
const pageSlug = 'creation-site-vitrine-nice';

export async function generateStaticParams() {
  return [{ locale: 'fr' }, { locale: 'en' }];
}

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> }
): Promise<Metadata> {
  const { locale } = await params;
  const isFr = locale === 'fr';

  const title = isFr
    ? 'Création de site vitrine à Nice – Freelance | Killian Colla'
    : 'Showcase Website Creation in Nice | Killian Colla';
  const description = isFr
    ? "Création de site vitrine à Nice. Sites modernes, rapides et optimisés SEO pour TPE, artisans et indépendants des Alpes-Maritimes. Devis gratuit sous 24h."
    : 'Showcase website creation in Nice and on the French Riviera. Modern, fast and SEO-optimized sites for local businesses. Free quote within 24h.';

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${locale}/${pageSlug}`,
      languages: {
        'x-default': `${siteUrl}/fr/${pageSlug}`,
        fr: `${siteUrl}/fr/${pageSlug}`,
        en: `${siteUrl}/en/${pageSlug}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${locale}/${pageSlug}`,
      siteName: 'Killian Colla',
      images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: title }],
      locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@_killiandev',
      images: [`${siteUrl}/og-image.png`],
    },
  };
}

export default async function CreationSiteVitrineNicePage(
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params;
  const isFr = locale === 'fr';

  const allPosts = getBlogPosts(locale);
  const bySlug = new Map(allPosts.map(p => [p.slug, p]));
  const relatedPosts = (serviceRelatedSlugs[pageSlug]?.[locale as 'fr' | 'en'] ?? [])
    .map(s => bySlug.get(s)).filter(Boolean);

  const faqItems = isFr
    ? [
        {
          q: "Quel est le prix d'un site vitrine à Nice ?",
          a: "Un site vitrine essentiel (jusqu'à 5 pages) est à partir de 690 €. La formule complète (jusqu'à 10 pages, avec aide à la rédaction et blog intégré) est à partir de 1 200 €. TVA non applicable, art. 293 B du CGI.",
        },
        {
          q: "Comment mon site vitrine sera-t-il référencé sur Google ?",
          a: "Chaque site inclut un SEO local optimisé : intégration de vos mots-clés cibles (votre métier + Nice, votre métier + 06), balises meta, structure H1/H2, URL propres et données structurées Schema.org. Les sites sont développés avec Next.js, ce qui garantit des scores PageSpeed proches de 100/100.",
        },
        {
          q: "Que se passe-t-il pour la maintenance après la livraison ?",
          a: "La maintenance et les mises à jour ne sont pas incluses dans les formules de base, mais peuvent faire l'objet d'un contrat séparé. Je reste disponible pour toute évolution de votre site sur devis.",
        },
        {
          q: "Pouvez-vous m'aider à rédiger le contenu du site ?",
          a: "Oui, la formule complète inclut une aide à la rédaction des contenus (textes de pages, descriptions de services). Pour la formule essentielle, vous fournissez vos textes et je les intègre.",
        },
        {
          q: "Peut-on ajouter un blog ou un système de réservation en ligne ?",
          a: "Oui. Un blog intégré est inclus dans la formule complète (à partir de 1 200 €). La réservation en ligne, la galerie ou le multilingue sont disponibles sur devis selon les besoins.",
        },
      ]
    : [
        {
          q: "How much does a showcase website cost in Nice?",
          a: "An essential showcase site (up to 5 pages) starts from €690. The complete package (up to 10 pages, with copywriting help and integrated blog) starts from €1,200. VAT not applicable (French micro-enterprise).",
        },
        {
          q: "How will my showcase website rank on Google?",
          a: "Every site includes optimized local SEO: targeted keywords (your trade + Nice, your trade + Alpes-Maritimes), meta tags, H1/H2 structure, clean URLs and Schema.org structured data. Sites built with Next.js achieve near-perfect PageSpeed scores.",
        },
        {
          q: "What happens with maintenance after delivery?",
          a: "Maintenance and updates are not included in the base packages but can be arranged as a separate agreement. I remain available for any site updates on a quote basis.",
        },
        {
          q: "Can you help write the website content?",
          a: "Yes, the complete package includes copywriting help (page texts, service descriptions). For the essential package, you provide your content and I integrate it.",
        },
        {
          q: "Can I add a blog or online booking system?",
          a: "Yes. An integrated blog is included in the complete package (from €1,200). Online booking, gallery or multilingual features are available on request depending on your needs.",
        },
      ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Killian Colla – Développeur Web Freelance",
    "description": isFr
      ? "Création de site vitrine à Nice et sur la Côte d'Azur pour TPE, artisans et professions libérales."
      : "Showcase website creation in Nice and on the French Riviera for local businesses.",
    "url": `${siteUrl}/${locale}/${pageSlug}`,
    "image": `${siteUrl}/og-image.png`,
    "telephone": BUSINESS_PHONE,
    "areaServed": BUSINESS_AREA_SERVED,
    "sameAs": BUSINESS_SAME_AS,
    "priceRange": "€€",
    "offers": {
      "@type": "Offer",
      "priceCurrency": "EUR",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "minPrice": 690,
        "priceCurrency": "EUR",
      },
    },
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${siteUrl}/${locale}/${pageSlug}#webpage`,
          "url": `${siteUrl}/${locale}/${pageSlug}`,
          "name": isFr ? "Création de site vitrine à Nice" : "Showcase Website Creation in Nice",
          "dateModified": "2026-12-03",
          "author": { "@id": `${siteUrl}/#person` },
          "inLanguage": locale === 'fr' ? 'fr-FR' : 'en-US',
        }) }}
      />

      {/* Header */}
      <section className="relative overflow-hidden pt-24 pb-12 px-6 border-b border-border">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-[500px] h-[250px] bg-primary/8 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-[300px] h-[150px] bg-violet-500/5 blur-[80px] rounded-full" />
        </div>
        <div className="max-w-3xl mx-auto">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            {isFr ? "Retour à l'accueil" : 'Back to home'}
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            {isFr
              ? 'Création de site vitrine à Nice'
              : 'Showcase Website Creation in Nice'}
          </h1>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed max-w-2xl">
            {isFr
              ? "Killian Colla, développeur web freelance à Nice, conçoit des sites vitrines professionnels pour les TPE et indépendants des Alpes-Maritimes à partir de 690 €, avec design sur mesure, SEO local et hébergement inclus."
              : "Killian Colla, freelance web developer in Nice, creates professional showcase websites for local businesses and freelancers on the French Riviera from €690, with custom design, local SEO and hosting included."}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              {isFr ? 'Devis gratuit sous 24h' : 'Free quote within 24h'}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/${locale}/booking`}
              className="inline-flex items-center gap-2 border border-border px-5 py-2.5 rounded-sm text-sm font-semibold hover:border-primary/50 transition-colors"
            >
              <Calendar className="w-4 h-4" />
              {isFr ? 'Réserver un appel' : 'Book a call'}
            </Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-3xl mx-auto px-6 py-12">
        <div className="prose-blog">
          {isFr ? (
            <>
              <h2>Pourquoi un site vitrine est indispensable à Nice en 2026</h2>
              <p>
                La région Alpes-Maritimes concentre des milliers de TPE, artisans et
                indépendants — restaurateurs sur la Promenade des Anglais, artisans à Vence,
                avocats à Antibes, thérapeutes à Cannes. Pourtant, beaucoup restent
                invisibles en ligne.
              </p>
              <p>
                97% des consommateurs recherchent une entreprise sur Google avant de la
                contacter. Sans site web, vous laissez ces clients à vos concurrents. Un
                site vitrine professionnel vous rend visible 24h/24, 7j/7, et crédibilise
                immédiatement votre activité.
              </p>
              <p>
                <Link
                  href="/fr/blog/creation-site-internet-nice"
                  className="text-primary underline hover:opacity-80"
                >
                  Lire notre guide complet sur la création de site web à Nice
                </Link>
              </p>

              <h2>Ce qu&apos;inclut votre site vitrine</h2>
              <p>
                <strong>Design sur mesure</strong> — Chaque site est conçu spécifiquement
                pour votre activité et votre identité visuelle. Pas de template générique,
                pas de site qui ressemble à celui du voisin.
              </p>
              <p>
                <strong>SEO local optimisé</strong> — J&apos;intègre vos mots-clés cibles
                (votre métier + Nice, votre métier + 06, votre métier + Alpes-Maritimes)
                dans la structure, les balises meta et les contenus. Votre site sera indexé
                et positionné sur Google pour vos requêtes locales. Découvrez aussi comment{' '}
                <Link href="/fr/blog/mode-ia-google-commerce-nice" className="text-primary underline hover:opacity-80">
                  faire apparaître votre commerce dans le Mode IA de Google
                </Link>.
              </p>
              <p>
                <strong>Adapté aux mobiles</strong> — Plus de 60% des recherches locales se
                font depuis un smartphone. Votre site sera parfaitement responsive et rapide
                sur tous les appareils.
              </p>
              <p>
                <strong>Formulaire de contact</strong> — Vos prospects vous contactent
                directement depuis le site. Les demandes arrivent dans votre boîte mail en
                temps réel.
              </p>
              <p>
                <strong>Hébergement et mise en ligne inclus</strong> — Je m&apos;occupe de
                tout : domaine, hébergement performant, certificat SSL.
              </p>
              <p>
                Une fois votre site en ligne, gardez-le à jour avec ma{' '}
                <Link href="/fr/blog/mettre-a-jour-site-internet-commerce-nice" className="text-primary underline hover:opacity-80">
                  checklist pour mettre à jour son site internet
                </Link>.
              </p>

              <h2>Technologies utilisées</h2>
              <p>
                Je développe les sites vitrines avec <strong>Next.js</strong> et{' '}
                <strong>React</strong>, les technologies les plus modernes du marché pour
                créer des sites ultra-rapides, sécurisés et excellents en SEO. Ces
                technologies sont utilisées par Vercel, Netflix, GitHub et des milliers
                d&apos;entreprises dans le monde.
              </p>
              <p>
                Résultat : des scores Google PageSpeed proches de 100/100, un chargement
                quasi-instantané, et un avantage concurrentiel réel sur le référencement.
              </p>

              <div className="not-prose mb-4">
                <GoogleReviews locale={locale} />
              </div>
              <h2>Tarifs pour un site vitrine à Nice</h2>
              <p>
                Travailler avec un développeur freelance local est généralement 30 à 50%
                moins cher qu&apos;une agence web de Nice, à qualité équivalente ou
                supérieure — car vous travaillez directement avec le développeur, sans
                intermédiaire.
              </p>

              <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
                {/* Card 1 */}
                <div className="rounded-sm border border-border bg-card p-6 flex flex-col gap-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Site vitrine essentiel</p>
                  <p className="text-3xl font-bold">À partir de <span className="text-primary">690 €</span></p>
                  <p className="text-xs text-muted-foreground">TVA non applicable, art. 293 B du CGI</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Jusqu&apos;à 5 pages</li>
                    <li>✓ Design sur mesure responsive</li>
                    <li>✓ SEO local de base</li>
                    <li>✓ Formulaire de contact</li>
                    <li>✓ Suivi GA4</li>
                    <li>✓ Livré en 1 semaine</li>
                  </ul>
                </div>

                {/* Card 2 */}
                <div className="rounded-sm border border-primary/40 bg-primary/5 p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Site vitrine complet</p>
                    <span className="text-xs font-semibold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">Le plus complet</span>
                  </div>
                  <p className="text-3xl font-bold">À partir de <span className="text-primary">1 200 €</span></p>
                  <p className="text-xs text-muted-foreground">TVA non applicable, art. 293 B du CGI</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Jusqu&apos;à 10 pages</li>
                    <li>✓ Aide à la rédaction des contenus</li>
                    <li>✓ Blog intégré</li>
                    <li>✓ SEO avancé</li>
                    <li>✓ Livré en 2 semaines</li>
                  </ul>
                </div>
              </div>

              <p className="not-prose text-sm text-muted-foreground">
                Site avec fonctionnalités avancées (réservation en ligne, galerie, multilingue) : sur devis. Devis gratuit sous 24h —{' '}
                <Link href={`/${locale}/contact`} className="text-primary underline hover:opacity-80">me contacter</Link>
                {' '}ou{' '}
                <Link href={`/${locale}/booking`} className="text-primary underline hover:opacity-80">réserver un appel</Link>.
              </p>

              <h2>Pour qui ?</h2>
              <p>Ce service s&apos;adresse aux :</p>
              <ul>
                <li>Restaurateurs, hôteliers, cafés, bars dans le 06 — découvrez{' '}<Link href="/fr/blog/site-internet-restaurant-nice" className="text-primary underline hover:opacity-80">ce que doit contenir le site internet d&apos;un restaurant</Link></li>
                <li>
                  Artisans (plombiers, électriciens, peintres…) dans les Alpes-Maritimes
                </li>
                <li>
                  Professions libérales (médecins, avocats, architectes, coaches)
                </li>
                <li>
                  Boutiques locales souhaitant une présence en ligne sans e-commerce
                </li>
                <li>
                  Consultants et freelances basés à Nice, Cannes, Antibes ou Monaco
                </li>
              </ul>

              <h2>Comment ça se passe ?</h2>
              <ol>
                <li>
                  <strong>Appel découverte</strong> (30 min gratuit) — on discute de votre
                  activité, vos objectifs, vos concurrents locaux
                </li>
                <li>
                  <strong>Devis détaillé</strong> — vous recevez une proposition chiffrée
                  sous 24h
                </li>
                <li>
                  <strong>Design et développement</strong> — je crée votre site avec vos
                  retours à chaque étape
                </li>
                <li>
                  <strong>Mise en ligne</strong> — votre site est lancé avec toutes les
                  bases SEO en place
                </li>
              </ol>
              <p>
                Vous êtes basé à Nice, Cannes, Antibes, Monaco, Menton, Grasse ou ailleurs
                dans les Alpes-Maritimes ? Discutons de votre projet.
              </p>

              <h2>Services associés</h2>
              <p>
                Votre activité nécessite un autre type de présence en ligne ? Découvrez mes
                autres services à Nice et en Alpes-Maritimes :
              </p>
              <ul>
                <li>
                  <Link href={`/${locale}/creation-landing-page-nice`} className="text-primary underline hover:opacity-80">
                    Création de landing page à Nice
                  </Link>{' '}
                  — pour convertir vos campagnes Google Ads ou Meta Ads en leads
                </li>
                <li>
                  <Link href={`/${locale}/site-e-commerce-nice`} className="text-primary underline hover:opacity-80">
                    Création de site e-commerce à Nice
                  </Link>{' '}
                  — pour vendre vos produits en ligne
                </li>
                <li>
                  <Link href={`/${locale}/refonte-optimisation-site-web`} className="text-primary underline hover:opacity-80">
                    Refonte & optimisation SEO
                  </Link>{' '}
                  — pour améliorer un site existant et son référencement local
                </li>
              </ul>
            </>
          ) : (
            <>
              <h2>Why a showcase website matters</h2>
              <p>
                In today&apos;s digital landscape, a professional website is essential for
                any business. Whether you&apos;re a restaurant owner in Nice, a consultant
                in Cannes, or a craftsman in Antibes, having a modern, fast website makes
                you visible to potential customers searching online.
              </p>
              <p>
                For restaurants, cafés and bars on the Côte d&apos;Azur, see{' '}
                <Link href="/en/blog/restaurant-website-nice" className="text-primary underline hover:opacity-80">
                  what a restaurant website needs
                </Link>.
              </p>
              <p>
                Customers also search by asking AI full questions: see how to{' '}
                <Link href="/en/blog/google-ai-mode-business-nice" className="text-primary underline hover:opacity-80">
                  get your business found in Google AI Mode
                </Link>.
              </p>

              <h2>What&apos;s included</h2>
              <ul>
                <li>
                  <strong>Custom design</strong> tailored to your brand and business
                </li>
                <li>
                  <strong>Local SEO optimization</strong> targeting relevant keywords for
                  your area (Nice, Côte d&apos;Azur, Alpes-Maritimes)
                </li>
                <li>
                  <strong>Mobile-first</strong> development for optimal performance on all
                  devices
                </li>
                <li>
                  <strong>Contact form</strong> so leads can reach you directly
                </li>
                <li>
                  <strong>Hosting and deployment</strong> handled end-to-end
                </li>
              </ul>
              <p>
                Once your site is live, keep it accurate with this{' '}
                <Link href="/en/blog/website-update-checklist-nice" className="text-primary underline hover:opacity-80">
                  website update checklist
                </Link>.
              </p>

              <h2>Technologies</h2>
              <p>
                Built with Next.js and React — the industry standard for fast, SEO-friendly
                websites. Expect near-perfect Google PageSpeed scores and excellent search
                engine visibility.
              </p>

              <div className="not-prose mb-4">
                <GoogleReviews locale={locale} />
              </div>
              <h2>Pricing</h2>
              <p>
                Working with a freelance developer is typically 30–50% more cost-effective
                than an agency, with the same or better quality.
              </p>

              <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
                {/* Card 1 */}
                <div className="rounded-sm border border-border bg-card p-6 flex flex-col gap-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Essential showcase site</p>
                  <p className="text-3xl font-bold">From <span className="text-primary">€690</span></p>
                  <p className="text-xs text-muted-foreground">VAT not applicable (French micro-enterprise)</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Up to 5 pages</li>
                    <li>✓ Custom responsive design</li>
                    <li>✓ Local SEO basics</li>
                    <li>✓ Contact form</li>
                    <li>✓ GA4 tracking</li>
                    <li>✓ Delivered in 1 week</li>
                  </ul>
                </div>

                {/* Card 2 */}
                <div className="rounded-sm border border-primary/40 bg-primary/5 p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Complete showcase site</p>
                    <span className="text-xs font-semibold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">Most complete</span>
                  </div>
                  <p className="text-3xl font-bold">From <span className="text-primary">€1,200</span></p>
                  <p className="text-xs text-muted-foreground">VAT not applicable (French micro-enterprise)</p>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>✓ Up to 10 pages</li>
                    <li>✓ Copywriting help</li>
                    <li>✓ Integrated blog</li>
                    <li>✓ Advanced SEO</li>
                    <li>✓ Delivered in 2 weeks</li>
                  </ul>
                </div>
              </div>

              <p className="not-prose text-sm text-muted-foreground">
                Sites with advanced features (online booking, gallery, multilingual): on request. Free quote within 24h —{' '}
                <Link href={`/${locale}/contact`} className="text-primary underline hover:opacity-80">contact me</Link>
                {' '}or{' '}
                <Link href={`/${locale}/booking`} className="text-primary underline hover:opacity-80">book a call</Link>.
              </p>

              <h2>Related services</h2>
              <ul>
                <li>
                  <Link href={`/${locale}/creation-landing-page-nice`} className="text-primary underline hover:opacity-80">
                    Landing page creation in Nice
                  </Link>{' '}
                  — to convert your Google Ads or Meta Ads campaigns into leads
                </li>
                <li>
                  <Link href={`/${locale}/site-e-commerce-nice`} className="text-primary underline hover:opacity-80">
                    E-commerce website creation in Nice
                  </Link>{' '}
                  — to sell your products online
                </li>
                <li>
                  <Link href={`/${locale}/refonte-optimisation-site-web`} className="text-primary underline hover:opacity-80">
                    Website redesign & SEO optimization
                  </Link>{' '}
                  — to improve an existing site and its local rankings
                </li>
              </ul>
            </>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 pb-12">
        <h2 className="text-xl font-bold mb-6">
          {isFr ? 'FAQ – Création de site vitrine à Nice' : 'FAQ – Showcase website creation in Nice'}
        </h2>
        <div className="flex flex-col gap-3">
          {faqItems.map((item, i) => (
            <details key={i} className="border border-border rounded-sm bg-card p-6 open:border-primary/40">
              <summary className="font-semibold cursor-pointer list-none flex justify-between items-center gap-4">
                <span>{item.q}</span>
                <span className="text-primary shrink-0 text-lg leading-none">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-7">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* À lire aussi */}
      {relatedPosts.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 pb-12">
          <h2 className="text-xl font-bold mb-4">{isFr ? 'À lire aussi' : 'Further reading'}</h2>
          <div className="flex flex-col gap-3">
            {relatedPosts.map(post => (
              <a
                key={post!.slug}
                href={`/${locale}/blog/${post!.slug}`}
                className="rounded-sm border border-border bg-card hover:border-primary/50 transition-colors p-4 flex flex-col gap-1"
              >
                <span className="font-semibold text-sm">{post!.title}</span>
                <span className="text-xs text-muted-foreground leading-5">{post!.description}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 pb-24">
        <div className="relative overflow-hidden rounded-sm border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-violet-500/5 p-8">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 blur-3xl rounded-full -z-0" />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              {isFr ? 'Votre projet' : 'Your project'}
            </p>
            <p className="text-2xl font-bold mb-2">
              {isFr ? 'Un site vitrine à Nice ?' : 'A showcase website in Nice?'}
            </p>
            <p className="text-muted-foreground text-sm mb-6 max-w-md">
              {isFr
                ? 'Je suis développeur web freelance basé dans les Alpes-Maritimes. Discutons de votre projet, devis gratuit sous 24h.'
                : "Freelance web developer based in Nice, France. Let's discuss your project — free quote within 24h."}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                {isFr ? 'Discutons de votre projet' : "Let's discuss your project"}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/${locale}/booking`}
                className="inline-flex items-center gap-2 border border-primary/40 text-primary px-6 py-2.5 rounded-sm text-sm font-semibold hover:bg-primary/5 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                {isFr ? 'Réserver un appel' : 'Book a call'}
              </Link>
              <a
                href={BUSINESS_PHONE_HREF}
                className="inline-flex items-center gap-2 border border-border px-6 py-2.5 rounded-sm text-sm font-semibold hover:border-primary/50 transition-colors"
              >
                <Phone className="w-4 h-4" />
                {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
