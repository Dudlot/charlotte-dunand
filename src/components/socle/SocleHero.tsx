import Header from '@/components/layout/Header';
import SocleCta from '@/components/socle/SocleCta';
import type { HeroContent } from '@/content/socle';

interface SocleHeroProps {
  content: HeroContent; // HERO ou HERO_VARIANT_A
  note: string;
}

// Un seul H1 : la version longue et l'accroche mobile y cohabitent, le CSS n'en montre qu'une (pas d'écart serveur / client)
// Pas d'animation d'entrée : le titre est visible dès le premier affichage
export default function SocleHero({ content, note }: SocleHeroProps) {
  return (
    <div className="container mx-auto px-8 pb-24 sm:pb-32">
      <div className="relative z-20">
        <Header />
      </div>

      <div className="text-white pt-24 sm:pt-36 max-w-4xl">
        <h1 className="agences-hero-title">
          <span className="hidden sm:inline">{content.title}</span>
          <span className="sm:hidden">{content.mobileTitle}</span>
        </h1>

        <div className="agences-hero-lead max-w-2xl">
          <div className="hidden sm:block">
            {content.lead.map((line) => (
              <p key={line} className="socle-lead">{line}</p>
            ))}
          </div>
          <p className="socle-lead sm:hidden">{content.mobileLead}</p>
        </div>

        <SocleCta location="hero" note={note} />
      </div>
    </div>
  );
}
