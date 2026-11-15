// Contenu de la page /socle, repris tel quel de page-socle-v3.md (texte validé : ne pas réécrire)
// Seules corrections validées : places attribuées par sélection (tarifs) et durée de l'audit (FAQ)

import type { TestimonialContent } from '@/components/socle/Testimonial';

// Formulaire de sélection Tally (popup). Seul endroit où l'ID est défini.
export const SOCLE_TALLY_ID = 'TALLY_FORM_ID';

export const SEO = {
  title: "Socle : votre site, vos outils et l'IA, tenus avec vous",
  description:
    'Site, outils et IA réunis en un système qui tourne, tenu avec vous dans la durée. Bêta Première pierre : 3 places pour indépendants déjà lancés.',
};

export const CTA_LABEL = 'Demander un appel de cadrage de 30 min';

export type HeroContent = {
  title: string;
  mobileTitle: string;
  lead: string[];
  mobileLead: string;
};

export const HERO: HeroContent = {
  title: "Le lien vers votre site, vous oserez enfin l'envoyer.",
  mobileTitle: "Votre site, vous oserez enfin l'envoyer.",
  lead: [
    'On part de ce que vous avez déjà — sans jugement, sans tout casser.',
    'Site, outils, IA : je réunis tout en un système qui tourne, et je le tiens avec vous, mois après mois.',
  ],
  mobileLead: "Site, outils, IA : je les réunis et je m'en occupe avec vous.",
};

// Variante de test (trafic froid), prête à brancher : <SocleHero content={HERO_VARIANT_A} />. Non affichée.
export const HERO_VARIANT_A: HeroContent = {
  title: "Votre site, vos outils, votre IA : quelqu'un s'en occupe avec vous.",
  mobileTitle: "Votre site, vos outils, votre IA : quelqu'un s'en occupe avec vous.",
  lead: [
    'Votre activité tourne depuis des années, mais tout repose encore sur vos soirées. Je réunis votre site et vos outils en un système qui fonctionne, et je le tiens avec vous dans la durée.',
  ],
  mobileLead:
    'Votre activité tourne depuis des années, mais tout repose encore sur vos soirées. Je réunis votre site et vos outils en un système qui fonctionne, et je le tiens avec vous dans la durée.',
};

export const HERO_NOTE = 'Première vague de Socle : 3 places. Tout commence par un court formulaire.';

export const BANNER = { start: "L'IA suffit pour démarrer.", end: 'Pas pour grandir.' };

export const DAY = {
  title: 'Une journée comme les autres',
  paragraphs: [
    "Lundi, 8 h. Un client demande votre site. Vous envoyez le lien en espérant qu'il ne regarde pas trop la page d'accueil.",
    'Le formulaire de contact ne marche peut-être plus. Vous ne savez pas depuis quand.',
    'Vos horaires sur Google ne sont pas à jour. Votre agenda, vos devis et votre facturation ne se parlent pas. Alors vous recopiez, à la main, le soir.',
    'Vous avez quatre abonnements dont deux font la même chose. Un mot de passe est quelque part, dans un mail de 2021.',
    "Vous utilisez ChatGPT pour vos textes. Et une petite voix vous demande si vous avez le droit d'y mettre les infos de vos clients.",
  ],
  conclusion:
    "Rien n'est grave, pris un par un. Mis bout à bout, c'est une charge que vous portez seul, tous les jours.",
};

export const WHY = {
  title: "Pourquoi ça ne s'est pas réglé tout seul",
  intro: "Ce n'est pas faute d'avoir essayé.",
  paragraphs: [
    'Vous avez payé un site. Il a été livré, puis plus de nouvelles. Au premier souci, personne à appeler.',
    "Vous avez suivi une formation, ou regardé des tutos le dimanche. On vous a expliqué comment devenir technicien. Ce n'était pas votre métier, et ce n'était pas ce que vous cherchiez.",
    "Vous avez peut-être testé un outil « tout-en-un », ou fait un site avec l'IA en un week-end. Pour démarrer, c'était bien. Pour une activité qui a des clients, des données et une réputation, ça ne tient pas.",
  ],
  conclusionStart: 'À chaque fois, il manquait la même chose : ',
  conclusionBold: "quelqu'un qui voit l'ensemble, et qui reste.",
};

export const PATH = {
  title: 'Socle : un parcours en trois temps',
  intro:
    "Socle, ce n'est pas un site de plus ni un outil de plus. C'est votre site, vos outils et l'IA réunis en un seul système, avec quelqu'un qui s'en occupe avec vous dans la durée.",
  steps: [
    {
      title: "1. L'audit de lancement — 1 semaine",
      intro: 'On commence toujours par regarder ce qui existe. Pas pour juger, pour repartir du bon endroit.',
      items: [
        'Un questionnaire, à remplir à votre rythme',
        'Une séance de 1 h 30 à 2 h ensemble',
        "Sous 5 à 7 jours, un rapport écrit : la carte de votre site, de vos outils et de vos données, vos 3 priorités et un plan d'action chiffré",
      ],
      outro:
        'Vous savez enfin où vous en êtes, noir sur blanc. Et le rapport vous appartient, que vous continuiez ou non.',
    },
    {
      title: '2. Le sprint de mise en place — 4 semaines',
      intro: 'On passe du plan au concret. Je fais le travail technique, vous gardez la main sur les décisions.',
      items: [
        "4 séances d'une heure",
        'Votre site mis à jour et sécurisé',
        'Vos outils connectés entre eux, les doublons supprimés',
        '2 à 3 tâches répétitives qui se font désormais toutes seules',
        "Un cadre clair pour utiliser l'IA en règle avec le RGPD et la loi européenne sur l'IA, avec un hébergement en Europe",
        'Une documentation écrite et une séance de prise en main de 1 h 30',
      ],
    },
    {
      title: '3. Le suivi — 6 mois, puis sans engagement',
      intro: "C'est là que tout change : le système ne reste pas seul après la livraison.",
      items: [
        "Une séance mensuelle d'une heure",
        'Une réponse sous 48 h ouvrées',
        'La maintenance de votre site et de vos outils',
        "3 h d'évolutions par mois, pour avancer sur ce qui compte",
        'Un bilan écrit chaque trimestre',
      ],
      outro: 'Vos comptes, vos outils et vos données restent à votre nom. Tout le temps.',
    },
  ],
};

export const BEFORE_AFTER = {
  title: 'Ce que ça change, concrètement',
  rows: [
    ['Vous hésitez à envoyer le lien de votre site', "Vous l'envoyez sans y penser"],
    ["Vous recopiez les mêmes infos d'un outil à l'autre, le soir", 'Les outils se parlent, vos soirées vous reviennent'],
    ['Un bug, et personne à appeler', "Quelqu'un qui connaît votre activité répond sous 48 h"],
    ['Des abonnements en double, des mots de passe éparpillés', 'Une seule carte claire, à votre nom'],
    ["L'IA utilisée en cachette, sans savoir si c'est permis", 'Un cadre écrit, des données en règle'],
    ['Le lundi matin avec la boule au ventre', 'Le lundi matin, vous commencez par votre métier'],
  ] as [string, string][],
};

export const FOR_WHOM = {
  title: 'Pour qui / pas pour qui',
  yes: {
    title: 'Socle est fait pour vous si…',
    items: [
      'Vous êtes indépendant ou vous gérez une petite structure, de 0 à 5 personnes',
      'Votre activité existe depuis quelques années et elle tourne',
      'Vous avez déjà un site et des outils, même vieillissants ou en désordre',
      'Vous voulez déposer la charge, pas apprendre la technique',
      "Vous cherchez quelqu'un dans la durée, pas une livraison suivie d'un silence",
    ],
  },
  no: {
    title: "Socle n'est pas pour vous si…",
    items: [
      "Vous lancez votre activité : l'IA et un outil simple suffiront très bien pour démarrer",
      'Vous cherchez un coach pour votre stratégie commerciale',
      'Vous voulez une refonte complète de site ou un logiciel sur mesure',
      "Vous attendez une promesse de chiffre d'affaires",
      "Vous préférez tout faire vous-même, et c'est très bien aussi",
    ],
  },
};

export const SELECTION = {
  title: 'Comment se passe la sélection',
  intro:
    "Socle est en bêta. Je ne cherche pas le plus de monde possible, mais trois personnes pour qui l'offre est vraiment juste.",
  steps: [
    {
      title: '1. Vous remplissez un formulaire',
      paragraphs: [
        '8 à 10 questions, une dizaine de minutes : votre activité, depuis quand elle existe, votre site actuel, vos outils, ce qui bloque, votre disponibilité, votre budget, et pourquoi maintenant.',
      ],
    },
    {
      title: '2. Je sélectionne trois personnes',
      paragraphs: [
        "Je lis chaque réponse moi-même. Si votre situation correspond, vous recevez un lien pour réserver l'appel de cadrage de 30 minutes, sans engagement.",
        "Tout le monde ne sera pas retenu, et c'est assumé. Si ce n'est pas le bon moment, je vous réponds quand même, en vous expliquant pourquoi.",
      ],
    },
    {
      title: "3. L'audit de lancement — 290 €",
      paragraphs: ["Après l'appel, si on décide d'avancer : la séance d'audit, puis votre rapport écrit sous 5 à 7 jours."],
    },
    {
      title: '4. Si on continue ensemble',
      paragraphs: [
        "Le sprint de 4 semaines, à 1 610 € une fois l'audit déduit, payable en 3 fois sans frais. Puis le suivi, à 190 € par mois : 6 mois d'engagement, puis sans engagement, au même prix.",
      ],
    },
  ],
};

export const PRICING = {
  title: 'Le tarif Première pierre',
  intro: 'Trois places pour la première vague de Socle, réservées aux 3 personnes retenues.',
  // price : affiché dans la police manuscrite (Calloveya, sans accents : à garder sans lettres accentuées)
  blocks: [
    { title: 'Audit de lancement', price: '290 €', detail: 'Il est entièrement déduit du sprint si vous continuez.' },
    {
      title: 'Sprint de mise en place',
      price: '1 900 €',
      detailStart: 'Soit ',
      detailBold: '1 610 €',
      detailEnd: " après déduction de l'audit. Payable en 3 fois sans frais.",
    },
    {
      title: 'Suivi',
      price: '190 € par mois',
      detail: 'Engagement de 6 mois. Ensuite, le suivi continue au même prix, mois par mois, sans engagement.',
    },
  ],
  vat: 'Prix en euros HT. TVA non applicable, art. 293 B du CGI.',
  exchange: {
    title: 'Ce que la bêta vous demande en échange',
    intro:
      "Ce tarif n'est pas une promotion. C'est un échange : vous m'aidez à rendre Socle meilleur, je vous accompagne avec le même soin qu'à n'importe quel client.",
    items: [
      'Un retour sincère à mi-parcours, sur ce qui fonctionne et ce qui ne fonctionne pas',
      'Un témoignage à la fin',
      "L'autorisation d'en faire une étude de cas, anonymisée si vous le souhaitez",
    ],
  },
  excluded: {
    title: "Ce qui n'est pas compris",
    intro: 'Pour que les choses soient claires dès le départ, Socle ne comprend pas :',
    text: 'la refonte complète du site, le développement de logiciel sur mesure, les migrations lourdes de données, le coaching business, la création de contenu régulière, la publicité payante, les abonnements à vos outils, le conseil juridique formel, une astreinte 7 jours sur 7, ni une garantie de résultat commercial.',
    outro:
      "Si l'un de ces besoins apparaît pendant l'audit, je vous le dis, et on regarde ensemble la meilleure façon d'y répondre.",
  },
};

export const ABOUT = {
  title: "Qui s'en occupe avec vous",
  paragraphs: [
    "Je m'appelle Charlotte Dunand. Je suis architecte digitale, basée en Haute-Savoie.",
    "Socle n'est pas une offre « à construire ». Depuis 2024, je tiens au quotidien les sites, les automatisations, la maintenance et les données de vrais clients : cabinets d'architecture, restaurants, fondations, praticiens, marques.",
  ],
  frameStart: "Ce qui est nouveau, c'est le cadre : un parcours clair, un prix fixe, une promesse tenue par écrit. ",
  frameBold: "Je fais déjà ce travail pour mes clients. Aujourd'hui, je le propose à trois personnes, sous cette forme.",
  design:
    'Je viens du design, et je code moi-même une partie de ce que je livre. Je ne vous rends pas des présentations : je livre des sites et des outils en production, qui servent dès le lendemain.',
  ruleStart: 'Une règle que je ne négocie pas : ',
  ruleBold: "dès qu'il existe quelque chose, je commence par un audit.",
  ruleEnd: " Pas pour vendre une étape de plus, mais parce qu'on ne répare pas bien ce qu'on n'a pas regardé.",
};

export const FAQ = {
  title: 'Vos questions',
  items: [
    {
      question: 'Est-ce que je vais devoir apprendre la technique ?',
      answer:
        "Non. Je fais le travail technique. Vous recevez une documentation écrite et une séance de prise en main pour être à l'aise au quotidien, sans plus. Votre métier reste votre métier.",
    },
    {
      question: 'Et si vous partez ?',
      answer:
        "Vos comptes, vos outils et vos données sont à votre nom dès le premier jour. Tout est documenté. Si un jour on arrête de travailler ensemble, vous repartez avec l'ensemble, et n'importe quel professionnel peut reprendre la suite.",
    },
    {
      question: "Est-ce que l'IA est légale chez moi ?",
      answer:
        "Elle peut l'être, à condition d'être bien cadrée. Pendant le sprint, je mets en place un cadre écrit, en règle avec le RGPD et la loi européenne sur l'IA, avec des outils hébergés en Europe. Vous savez ce que vous pouvez faire, et avec quelles données. Ce cadre ne remplace pas l'avis d'un juriste, mais il vous donne des bases claires.",
    },
    {
      question: 'Pourquoi pas un simple site ?',
      answer:
        "Parce que votre problème n'est pas seulement le site. C'est le site, plus les outils, plus les données, plus le fait que personne ne s'en occupe. Un nouveau site seul vieillira comme l'ancien. Socle tient l'ensemble, dans la durée.",
    },
    {
      question: 'Combien de temps ça me prend ?',
      answer:
        "Une dizaine de minutes pour le formulaire, 30 minutes pour l'appel. Pendant l'audit, environ 2 h 30 : le questionnaire et notre séance. Pendant le sprint, 4 séances d'une heure et la séance de prise en main. Ensuite, une heure par mois. Le reste, c'est moi.",
    },
    {
      question: "Et si je n'ai pas le temps ?",
      answer:
        "C'est justement pour ça que Socle existe. Le temps que vous y mettez est court et prévu à l'avance. Et il sert à récupérer celui que vous perdez aujourd'hui, le soir, à recopier et à chercher.",
    },
    {
      question: 'Et si je ne suis pas retenu ?',
      answer:
        "Ce n'est pas un jugement sur vous ni sur votre activité. Cela veut dire que Socle n'est pas la bonne réponse aujourd'hui. Je vous l'explique en quelques lignes, et je vous indique, si je peux, vers quoi vous tourner.",
    },
  ],
};

export const FINAL = {
  title: 'Parlons de votre situation',
  paragraphs: [
    'Tout commence par un court formulaire. Si votre situation correspond, vous recevez un lien pour réserver un appel de 30 minutes, sans engagement.',
    'Vous me racontez où vous en êtes, je vous dis honnêtement si Socle peut vous aider. Pas de jugement, pas de présentation commerciale.',
  ],
  note: 'Première vague de Socle : 3 places, au tarif Première pierre.',
};

// Témoignages : laisser à null tant qu'il n'y a pas de vrai texte (le composant ne s'affiche pas)
export const TESTIMONIALS: { why: TestimonialContent | null; about: TestimonialContent | null } = {
  why: null,
  about: null,
};
