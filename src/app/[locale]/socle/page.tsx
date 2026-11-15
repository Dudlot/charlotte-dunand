import { MotionConfig } from 'motion/react';
import Footer from '@/components/layout/Footer';
import FadeInStagger from '@/components/layout/FadeInStagger';
import BeforeAfter from '@/components/socle/BeforeAfter';
import PricingBlocks from '@/components/socle/PricingBlocks';
import SocleCta from '@/components/socle/SocleCta';
import SocleFaq from '@/components/socle/SocleFaq';
import SocleHero from '@/components/socle/SocleHero';
import Testimonial from '@/components/socle/Testimonial';
import {
  ABOUT,
  BANNER,
  BEFORE_AFTER,
  DAY,
  FAQ,
  FINAL,
  FOR_WHOM,
  HERO,
  HERO_NOTE,
  PATH,
  PRICING,
  SELECTION,
  SEO,
  TESTIMONIALS,
  WHY,
} from '@/content/socle';
import { SITE_URL } from '@/lib/site';

import type { Metadata } from 'next';

// Page en français uniquement : pas d'alternates.languages (hreflang) tant que la traduction n'existe pas
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: SEO.title,
    description: SEO.description,
    alternates: { canonical: '/socle' },
    openGraph: {
      title: SEO.title,
      description: SEO.description,
      url: '/socle',
      siteName: 'Charlotte Dunand',
      locale: 'fr_FR',
      type: 'website',
      // Image générique du site, à remplacer par un visuel Socle (1200 × 630)
      images: [{ url: '/opengraph.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title: SEO.title, description: SEO.description, images: ['/opengraph.jpg'] },
  };
}

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Socle',
    description: SEO.description,
    url: `${SITE_URL}/socle`,
    provider: { '@id': `${SITE_URL}/#charlotte-dunand` },
    areaServed: { '@type': 'Country', name: 'France' },
    offers: [
      { '@type': 'Offer', name: 'Audit de lancement', price: '290', priceCurrency: 'EUR' },
      { '@type': 'Offer', name: 'Sprint de mise en place', price: '1900', priceCurrency: 'EUR' },
      {
        '@type': 'Offer',
        name: 'Suivi',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: '190', priceCurrency: 'EUR', unitText: 'mois' },
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  },
];

const SECTION = 'container mx-auto px-8 py-28 sm:py-36';

export default function Socle() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

        {/* Accroche */}
        <section id="hero" className="gradient-primary">
          <SocleHero content={HERO} note={HERO_NOTE} />
        </section>

        {/* Bandeau */}
        <section aria-label="En résumé" className="border-b border-[var(--froid)]">
          <div className="container mx-auto px-8 py-20 sm:py-28">
            <p className="socle-banner text-center max-w-4xl mx-auto">
              {BANNER.start} <span>{BANNER.end}</span>
            </p>
          </div>
        </section>

        {/* Une journée comme les autres */}
        <section id="journee">
          <div className={`${SECTION} grid lg:grid-cols-[2fr_3fr] gap-16`}>
            <h2 className="agences-h2">{DAY.title}</h2>
            <div className="agences-text">
              <FadeInStagger staggerDelay={0.1}>
                {DAY.paragraphs.map((p) => (
                  <p key={p} className="pb-6">{p}</p>
                ))}
              </FadeInStagger>
              <p className="agences-resolution">{DAY.conclusion}</p>
            </div>
          </div>
        </section>

        {/* Pourquoi ça ne s'est pas réglé tout seul */}
        <section id="pourquoi" className="bg-[var(--vin)] text-white">
          <div className={`${SECTION} grid lg:grid-cols-[2fr_3fr] gap-16`}>
            <h2 className="agences-h2">{WHY.title}</h2>
            <div className="agences-text">
              <p className="socle-strong pb-8">{WHY.intro}</p>
              {WHY.paragraphs.map((p) => (
                <p key={p} className="pb-6">{p}</p>
              ))}
              <p className="socle-strong pt-4">
                {WHY.conclusionStart}
                <strong>{WHY.conclusionBold}</strong>
              </p>
              <Testimonial content={TESTIMONIALS.why} />
            </div>
          </div>
        </section>

        {/* Le parcours */}
        <section id="parcours">
          <div className={SECTION}>
            <h2 className="agences-h2 pb-8">{PATH.title}</h2>
            <p className="agences-text agences-text-large max-w-3xl pb-16">{PATH.intro}</p>
            <FadeInStagger className="grid lg:grid-cols-3 gap-6" itemClassName="flex">
              {PATH.steps.map((step) => (
                <div key={step.title} className="socle-card">
                  <h3 className="socle-h3 text-[var(--cerise)]">{step.title}</h3>
                  <p className="agences-text pb-6">{step.intro}</p>
                  <ul className="custom-list">
                    {step.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {step.outro && <p className="agences-text font-semibold pt-4">{step.outro}</p>}
                </div>
              ))}
            </FadeInStagger>
          </div>
        </section>

        {/* Avant / après */}
        <section id="avant-apres" className="bg-[var(--vin)] text-white">
          <div className={SECTION}>
            <h2 className="agences-h2 pb-16">{BEFORE_AFTER.title}</h2>
            <BeforeAfter rows={BEFORE_AFTER.rows} />
          </div>
        </section>

        {/* Pour qui / pas pour qui */}
        <section id="pour-qui">
          <div className={SECTION}>
            <h2 className="agences-h2 pb-16">{FOR_WHOM.title}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[FOR_WHOM.yes, FOR_WHOM.no].map((group) => (
                <div key={group.title} className="socle-card">
                  <h3 className="socle-h3">{group.title}</h3>
                  <ul className="custom-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* La sélection */}
        <section id="selection" className="bg-[var(--vin)] text-white">
          <div className={SECTION}>
            <h2 className="agences-h2 pb-8">{SELECTION.title}</h2>
            <p className="agences-text agences-text-large max-w-3xl pb-16">{SELECTION.intro}</p>
            <FadeInStagger className="grid md:grid-cols-2 gap-6" itemClassName="flex">
              {SELECTION.steps.map((step) => (
                <div key={step.title} className="socle-card-dark">
                  <h3 className="socle-h3">{step.title}</h3>
                  {step.paragraphs.map((p) => (
                    <p key={p} className="agences-text pb-4 last:pb-0">{p}</p>
                  ))}
                </div>
              ))}
            </FadeInStagger>
          </div>
        </section>

        {/* Tarifs */}
        <section id="tarifs">
          <div className={SECTION}>
            <h2 className="agences-h2 pb-8">{PRICING.title}</h2>
            <p className="agences-text agences-text-large max-w-3xl pb-16">{PRICING.intro}</p>
            <PricingBlocks />

            <div className="grid lg:grid-cols-2 gap-16 pt-24">
              <div>
                <h3 className="socle-h3">{PRICING.exchange.title}</h3>
                <p className="agences-text pb-6">{PRICING.exchange.intro}</p>
                <ul className="custom-list agences-text">
                  {PRICING.exchange.items.map((item) => (
                    <li key={item} className="pb-2">{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="socle-h3">{PRICING.excluded.title}</h3>
                <p className="agences-text pb-4">{PRICING.excluded.intro}</p>
                <p className="agences-text pb-6">{PRICING.excluded.text}</p>
                <p className="agences-text">{PRICING.excluded.outro}</p>
              </div>
            </div>

            <SocleCta location="tarifs" tone="dark" />
          </div>
        </section>

        {/* Qui s'en occupe */}
        <section id="qui" className="bg-[var(--vin)] text-white">
          <div className={`${SECTION} grid lg:grid-cols-[2fr_3fr] gap-16`}>
            <h2 className="agences-h2">{ABOUT.title}</h2>
            <div className="agences-text">
              {ABOUT.paragraphs.map((p) => (
                <p key={p} className="pb-6">{p}</p>
              ))}
              <p className="pb-6">
                {ABOUT.frameStart}
                <strong>{ABOUT.frameBold}</strong>
              </p>
              <p className="pb-6">{ABOUT.design}</p>
              <p>
                {ABOUT.ruleStart}
                <strong>{ABOUT.ruleBold}</strong>
                {ABOUT.ruleEnd}
              </p>
              <Testimonial content={TESTIMONIALS.about} />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="questions">
          <div className={`${SECTION} grid lg:grid-cols-[2fr_3fr] gap-16`}>
            <h2 className="agences-h2">{FAQ.title}</h2>
            <SocleFaq items={FAQ.items} />
          </div>
        </section>

        {/* Fin de page */}
        <section id="commencer" className="agences-final bg-[var(--vin)] text-white">
          <div className="relative container mx-auto px-8 py-36 sm:py-48 text-center flex flex-col items-center">
            <h2 className="agences-h2 max-w-3xl">{FINAL.title}</h2>
            {FINAL.paragraphs.map((p) => (
              <p key={p} className="agences-text max-w-2xl pt-8">{p}</p>
            ))}
            <SocleCta location="fin" note={FINAL.note} align="center" />
          </div>
        </section>

        <Footer showCurrencySwitcher={false} />
      </main>
    </MotionConfig>
  );
}
