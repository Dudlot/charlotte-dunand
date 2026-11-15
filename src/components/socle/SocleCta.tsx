'use client';

import Script from 'next/script';
import { trackEvent } from '@/lib/tracking';
import { CTA_LABEL, SOCLE_TALLY_ID } from '@/content/socle';

export type CtaLocation = 'hero' | 'tarifs' | 'fin';

interface SocleCtaProps {
  location: CtaLocation;
  note?: string; // phrase collée sous le bouton
  tone?: 'light' | 'dark'; // light : bouton blanc sur fond sombre ; dark : bouton cerise sur fond clair
  align?: 'start' | 'center';
}

type TallyApi = { openPopup: (formId: string, options?: Record<string, unknown>) => void };

// Mêmes boutons que le reste du site (Button / ButtonCerise), en <button> puisqu'ils ouvrent une popup
const BASE =
  'relative isolate inline-block px-6 py-3 rounded-2xl bg-transparent font-medium uppercase border transition-colors duration-300 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 before:absolute before:inset-0 before:-z-10 before:scale-y-0 before:origin-bottom before:transition-transform before:duration-300 hover:before:scale-y-100 motion-reduce:transition-none motion-reduce:before:transition-none';
const TONES = {
  light: 'text-white border-white hover:text-[var(--vin)] focus-visible:outline-white before:bg-white',
  dark: 'text-[var(--cerise)] border-[var(--cerise)] hover:text-white hover:border-[var(--vin)] focus-visible:outline-[var(--cerise)] before:bg-[var(--vin)]',
};

// Bouton unique de la page : ouvre le formulaire de sélection Tally en popup et envoie l'événement GTM
export default function SocleCta({ location, note, tone = 'light', align = 'start' }: SocleCtaProps) {
  const open = () => {
    trackEvent('cta_socle', { cta_location: location });

    const tally = (window as unknown as { Tally?: TallyApi }).Tally;
    if (tally) {
      tally.openPopup(SOCLE_TALLY_ID, {
        layout: 'modal',
        width: 800,
        emoji: { text: '👋', animation: 'wave' },
        hiddenFields: { source: 'socle', emplacement: location },
      });
    } else {
      // Script Tally bloqué ou pas encore chargé : formulaire dans un nouvel onglet
      window.open(`https://tally.so/r/${SOCLE_TALLY_ID}`, '_blank', 'noopener');
    }
  };

  return (
    <div className={`flex flex-col gap-3 mt-12 ${align === 'center' ? 'items-center text-center' : 'items-start'}`}>
      <button type="button" onClick={open} aria-haspopup="dialog" className={`${BASE} ${TONES[tone]}`}>
        {CTA_LABEL}
      </button>
      {note && <p className="socle-cta-note">{note}</p>}
      {/* Chargé une seule fois même avec plusieurs boutons (dédoublonné par next/script) */}
      <Script src="https://tally.so/widgets/embed.js" strategy="lazyOnload" />
    </div>
  );
}
