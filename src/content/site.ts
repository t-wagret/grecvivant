// ============================================================================
//  Contenu éditorial du site « Le Grec Vivant » (français).
//  Centralisé ici pour être facile à relire et à modifier par Thibault.
// ============================================================================

export type Bullet = { title: string; text: string };
export type Step = { title: string; text: string };
export type Quote = { text: string; author: string; role?: string };

export const site = {
  title: "Cours de grec ancien vivant en ligne | Le Grec Vivant",
  shortTitle: "Le Grec Vivant",
  tagline:
    "Le grec ancien comme une langue vivante : on l’écoute, on le parle, on le lit.",
  metaDescription:
    "Cours de grec ancien en ligne avec Thibault Wagret, agrégé et doctorant. Méthode active, 12 semaines, 6 participants au plus. Appel découverte gratuit.",
  ogTitle:
    "Le Grec Vivant — Lire Homère et Platon dans le texte, par la méthode active",
  footerBlurb:
    "Des cours de grec ancien en ligne, en petit groupe, pour lire les auteurs dans le texte. Un programme conçu et enseigné par Thibault Wagret, agrégé de lettres classiques.",
  legal: "© Thibault Wagret — Le Grec Vivant, 2026. Tous droits réservés.",
  email: "thibault.wagret@ens-lyon.fr",
  // Téléphone : à renseigner — n'est affiché que si non vide.
  phone: "",
  // Lien de réservation de l'appel découverte (Calendly).
  bookingUrl: "https://calendly.com/thibw94/30min",
};

export const nav = [
  { label: "Le professeur", href: "/#professeur" },
  { label: "La méthode", href: "/#methode" },
  { label: "Le programme", href: "/#programme" },
  { label: "Témoignages", href: "/#temoignages" },
  { label: "Ressources", href: "/ressources" },
] as const;

// DISTINCTION — Vesuvius Challenge, First Letters Prize, papyrus PHerc. 358.
// Prix collectif : équipe The Greek Library Team (Jules Deret, Thibault Wagret, Luc Pommeret).
export const award = {
  bannerLabel: "Lauréat du Vesuvius Challenge",
  bannerDetail: "First Letters Prize · papyrus PHerc. 358",
  full: "Lauréat du Vesuvius Challenge — First Letters Prize, papyrus PHerc. 358 (équipe The Greek Library Team)",
  team: "The Greek Library Team",
  papyrus: "PHerc. 358",
  year: "2026",
  url: "https://scrollprize.org/",
} as const;

export const hero = {
  id: "accueil",
  eyebrow: "Cours de grec ancien en ligne — méthode active",
  heading: "Lire Platon et Homère dans le texte.",
  subheading:
    "Sans déchiffrer, sans traduire : j’accompagne les adultes en grec ancien pour leur permettre de lire les textes originaux sans dictionnaire.",
  ctaPrimary: "Réserver mon appel découverte (30 min)",
  ctaSecondary: "Découvrir la méthode",
  urgency:
    "Il ne reste que 3 places avant le 8 janvier — réservez votre appel découverte dès aujourd’hui.",
};

// Logistique, affichée sous les boutons du héros.
export const logistique = [
  { label: "Durée", value: "12 semaines" },
  { label: "Effectif", value: "6 participants max" },
  { label: "Rythme", value: "1 h par semaine" },
  { label: "Prochaine cohorte", value: "Semaine du 11 janvier 2027" },
];

export const inclus = {
  id: "inclus",
  eyebrow: "Le programme en bref",
  heading: "Ce que vous obtenez",
  subheading:
    "Un cours de groupe sur 12 semaines, riche en textes, en audio et en exercices. Comptez 1 h de cours et 2 à 3 h de lecture personnelle par semaine.",
  bullets: [
    {
      title: "Un cours en direct chaque semaine",
      text: "Une heure en groupe, menée en grec, à 6 participants au plus.",
    },
    {
      title: "Des textes avec leur audio",
      text: "Chaque texte étudié peut être lu, écouté et réécouté.",
    },
    {
      title: "Des exercices d’entraînement",
      text: "De quoi pratiquer entre deux cours et fixer ce qui a été vu.",
    },
    {
      title: "Un suivi écrit",
      text: "Vous posez vos questions et recevez une réponse sous 48 h.",
    },
    {
      title: "Un parcours personnalisé par paliers",
      text: "Vous savez à tout moment où vous en êtes et ce qui vient ensuite.",
    },
  ] as Bullet[],
};

export const publicCible = {
  id: "public",
  eyebrow: "Pour qui",
  heading: "À qui s’adresse le programme",
  bullets: [
    {
      title: "Étudiants qui veulent progresser rapidement",
      text: "Licence, prépa, agrégation : vous connaissez la grammaire, mais vous déchiffrez encore.",
    },
    {
      title: "Autodidactes motivés qui atteignent un palier",
      text: "Vous avez avancé seul et vous voulez maintenant lire les auteurs, et non leurs traducteurs.",
    },
    {
      title: "Professeurs en poste qui veulent intégrer la méthode vivante à leurs cours",
      text: "Vous pratiquez la méthode en grec, textes et exercices à l’appui, avant de l’adapter à vos classes.",
    },
  ] as Bullet[],
  note: "Aucun prérequis : du grand débutant au candidat à l’agrégation.",
};

export const solution = {
  id: "methode",
  eyebrow: "La méthode",
  heading: "Traduire n’est pas lire",
  subheading:
    "Ce sont deux compétences distinctes. L’école enseigne la première ; nous enseignons la seconde.",
  steps: [
    {
      title: "Comprendre",
      text: "Le sens vient du contexte, la règle vient après.",
    },
    {
      title: "Entendre",
      text: "Le cours se fait en grec.",
    },
    {
      title: "Lire",
      text: "Vous lisez des textes suivis dès le premier cours.",
    },
    {
      title: "Retenir",
      text: "Aucune liste : les mots reviennent jusqu’à être à vous.",
    },
    {
      title: "Monter",
      text: "Vous avancez par paliers, jusqu’au texte original.",
    },
  ] as Step[],
};

export const programme = {
  id: "programme",
  eyebrow: "Le parcours en 12 semaines",
  heading: "Trois niveaux, jusqu’aux auteurs",
  subheading:
    "Nous fixons ensemble votre palier de départ, puis vous avancez pas à pas pendant 12 semaines.",
  greek: "κατὰ μικρόν",
  greekGloss: "pas à pas, sans précipitation",
  levels: [
    {
      numeral: "I",
      title: "Premiers pas",
      text: "Vous comprenez de courtes phrases et vous y répondez en grec. Tout part de situations concrètes, sans prérequis.",
    },
    {
      numeral: "II",
      title: "Lecteur autonome",
      text: "Vous lisez des récits gradués, des dialogues et des textes adaptés. La grammaire éclaire ce que vous comprenez déjà.",
    },
    {
      numeral: "III",
      title: "Lecture des auteurs",
      text: "Vous lisez Homère, Platon ou les tragiques dans le texte original. On lit en continu et on commente en grec.",
    },
  ],
};

export const temoignages = {
  id: "temoignages",
  eyebrow: "Témoignages",
  heading: "Ce qu’en disent mes élèves",
  // Avis réels, reproduits tels quels. Si la liste est vide, la section disparaît.
  quotes: [
    {
      text: "Je souhaitais lire depuis longtemps des textes philosophiques grecs. Mais n’ayant fait qu’une année de grec ancien au collège, je pensais qu’il était désormais trop tard pour apprendre la langue. Thibault a su dès le départ me mettre en confiance concernant mes capacités, me transmettre sa passion pour cette langue et la certitude de me faire progresser grâce à son expertise dans le domaine et les outils uniques qu’il a développés et mis à disposition. Je lui ai fait confiance à 100 %.",
      author: "Laura",
      role: "Reprise du grec après une année au collège",
    },
    {
      text: "Après l’ESSEC, je travaillais dans le conseil quand j’ai décidé de me reconvertir et de préparer l’agrégation de lettres classiques. Il fallait porter mon grec et mon latin au niveau du concours, tout en continuant à travailler. Le suivi hebdomadaire avec Thibault a été ma préparation : chaque cours était ciblé, chaque semaine me faisait avancer. J’ai obtenu l’agrégation du premier coup, avec un niveau en grec et en latin que je n’aurais pas cru atteindre.",
      author: "Pierre-Antoine",
      role: "ESSEC · ancien consultant · agrégé de lettres classiques",
    },
  ] as Quote[],
};

export const apropos = {
  id: "professeur",
  eyebrow: "Le professeur",
  heading: "Thibault Wagret",
  body: "Thibault Wagret enseigne le grec ancien comme une langue que l’on écoute, que l’on parle et que l’on lit. Sa thèse porte sur la didactique du grec ancien : elle confronte les méthodes grammaticales et les méthodes actives. Car lire le grec avec fluidité ne sert pas qu’à lire Platon : c’est cette lecture directe, appliquée aux papyrus carbonisés d’Herculanum, qui a valu à son équipe The Greek Library Team (avec Luc Pommeret et Jules Deret) de déchiffrer les premières lettres du papyrus PHerc. 358 et de remporter le First Letters Prize du Vesuvius Challenge. Le programme s’appuie directement sur cette recherche et sur cette pratique.",
  bullets: [
    "Lauréat du Vesuvius Challenge — First Letters Prize (PHerc. 358), équipe The Greek Library Team",
    "Agrégé de lettres classiques (2022)",
    "Ancien élève de l’ENS de Lyon",
    "Doctorant au laboratoire HiSoMA",
    "Formé au grec vivant à l’Accademia Vivarium Novum, en Italie",
  ],
};

export const inscription = {
  id: "inscription",
  eyebrow: "Inscription",
  heading: "Comment s’inscrire",
  subheading: "Trois étapes, à commencer par un appel gratuit.",
  steps: [
    {
      title: "Faites le point",
      text: "Notez où vous en êtes en grec, et ce que vous voulez lire.",
    },
    {
      title: "Réservez votre appel découverte",
      text: "Choisissez un créneau de 30 minutes sur Calendly. L’appel est gratuit.",
    },
    {
      title: "Fixons votre palier de départ",
      text: "Nous le choisissons ensemble, selon votre niveau et vos lectures.",
    },
  ] as Step[],
  ctaPrimary: "Réserver mon appel découverte",
  reassurance: ["Gratuit, 30 minutes, sans engagement", "Réponse écrite sous 48 h", "Inscriptions ouvertes jusqu’au 8 janvier"],
};

export const faq = {
  id: "faq",
  eyebrow: "FAQ",
  heading: "Questions fréquentes",
  items: [
    {
      title: "Faut-il déjà connaître le grec pour commencer ?",
      text: "Non, le programme accueille aussi bien les grands débutants que ceux qui reprennent le grec. Le palier de départ se fixe ensemble au début du parcours.",
    },
    {
      title: "Combien de temps faut-il y consacrer chaque semaine ?",
      text: "Comptez 1 h de cours en direct et 2 à 3 h de lecture personnelle. Mieux vaut lire un peu chaque jour qu’une seule longue séance.",
    },
    {
      title: "La méthode active aide-t-elle à préparer l’agrégation ?",
      text: "Oui : elle entraîne à lire plus vite et à reconnaître les constructions sans les décomposer. Elle complète le travail sur les textes au programme, elle ne le remplace pas.",
    },
    {
      title: "Comment se déroule l’appel découverte ?",
      text: "C’est un échange de 30 minutes, gratuit et sans engagement. Nous parlons de votre niveau, de vos lectures et du temps dont vous disposez, puis vous décidez librement.",
    },
    {
      title: "Et le latin ?",
      text: "Le programme présenté ici porte sur le grec ancien. Le latin est proposé selon la même méthode : parlons-en lors de l’appel découverte.",
    },
  ] as Bullet[],
};

export const reservation = {
  id: "reservation",
  eyebrow: "Rendez-vous et contact",
  heading: "Prenez rendez-vous avec moi",
  subheading:
    "Dites-moi où vous en êtes et ce que vous voulez lire. Je vous dirai si le programme vous convient et par où commencer.",
  ctaPrimary: "Réserver mon appel découverte",
  note: "Gratuit, 30 minutes, sans engagement.",
  urgency: "Il ne reste que 3 places avant le 8 janvier.",
};

// Sur-titres grecs bilingues (petits « titres » en grec ancien, avec glose).
export const greekTitles = {
  inclus: { greek: "ἃ λαμβάνεις", gloss: "ce que vous recevez" },
  publicCible: { greek: "τίσιν;", gloss: "pour qui ?" },
  methode: { greek: "πῶς μανθάνομεν;", gloss: "comment apprend-on ?" },
  programme: { greek: "ἡ ὁδός", gloss: "le chemin" },
  temoignages: { greek: "μαρτυρίαι", gloss: "témoignages" },
  professeur: { greek: "τίς εἰμι;", gloss: "qui suis-je ?" },
  inscription: { greek: "πῶς ἀπογράφομαι;", gloss: "comment s’inscrire ?" },
  faq: { greek: "ἀπορίαι", gloss: "questions fréquentes" },
  reservation: { greek: "Ἀρχώμεθα", gloss: "commençons !" },
} as const;

// PAGE RESSOURCES — uniquement des liens réels et vérifiés.
export const ressources = {
  metaTitle: "Ressources de grec ancien — Le Grec Vivant",
  metaDescription:
    "Dictionnaires français-grec, lecteurs de grec ancien et enregistrements à écouter : une sélection de ressources libres et disponibles en ligne pour lire et écouter le grec.",
  heroEyebrow: "Ressources choisies",
  greek: "τὰ ἐφόδια",
  greekGloss: "les provisions de route",
  heroHeading: "Lire et écouter le grec ancien",
  heroIntro:
    "Une sélection de ressources libres, disponibles en ligne, pour lire du grec dès les premières semaines et habituer l’oreille : lecteurs et textes gradués, enregistrements en grec ancien, livres audio latins — et nos dictionnaires français-grec.",
  categories: [
    {
      title: "Dictionnaires de thème",
      description:
        "Pour passer du français au grec : chercher un mot français dans trois dictionnaires français-grec, ou le retrouver dans les définitions du Bailly.",
      items: [
        {
          title: "Dictionnaires français-grec",
          kind: "Outil",
          note: "Courtaud-Diverneresse, Alexandre-Planche-Defauconpret et Feuillet réunis dans une seule recherche, avec la page imprimée, et le Bailly consulté à rebours.",
          href: "/dictionnaires",
        },
      ],
    },
    {
      title: "Outils de recherche",
      description:
        "Pour explorer des lectures possibles dans les textes grecs, sans confondre attestation et certitude papyrologique.",
      items: [
        {
          title: "The Greek Library — lettres voisines",
          kind: "Outil de recherche",
          note: "Explorer les lettres précédentes et suivantes et les lacunes approximatives à partir d’œuvres datées avant 79 dans The Greek Library. Philodème reste consultable dans un mode distinct, sans mélanger les fréquences. Version publique réduite aux éditions dont la licence est explicite (447 œuvres, dont 2 de Philodème).",
          href: "/philodeme/Philodeme-Lettres.html",
        },
      ],
    },
    {
      title: "Lecteurs et textes gradués",
      description:
        "Des livres conçus pour lire le grec en continu dès le début : texte grec accompagné de notes ou de vocabulaire, sans traduction.",
      items: [
        {
          title: "A Greek Boy at Home — W. H. D. Rouse (1909)",
          kind: "PDF",
          note: "Un récit suivi écrit en grec simple par le père de la méthode directe : à lire d’un bout à l’autre, vocabulaire en fin de volume.",
          href: "https://archive.org/details/greekboyathomest01rousuoft",
        },
        {
          title: "Tales from Herodotus — G. S. Farnell",
          kind: "PDF",
          note: "Des récits d’Hérodote mis à la portée des débutants, avec notes et vocabulaire pour tenir la lecture sans dictionnaire.",
          href: "https://archive.org/details/talesfromherodot00herorich",
        },
        {
          title: "A Greek Reader for Schools — Freeman & Lowe (1917)",
          kind: "PDF",
          note: "Fables d’Ésope, Caractères de Théophraste, Lucien, Hérodote, Thucydide, Xénophon et Platon : un lecteur gradué complet, avec notes et lexique.",
          href: "https://archive.org/details/AGreekReaderForSchools",
        },
      ],
    },
    {
      title: "Écouter et prononcer",
      description:
        "La langue s’apprend aussi par l’oreille : des textes lus à voix haute en grec ancien et en latin.",
      items: [
        {
          title: "Enregistrements en grec ancien — Luke Ranieri",
          kind: "Audio",
          note: "Lectures à voix haute de textes de cours et de dialogues, pour s’habituer au rythme et aux sonorités du grec ancien.",
          href: "https://lukeranieri.com/audio",
        },
        {
          title: "Livres audio en latin — Accademia Vivarium Novum",
          kind: "Audio",
          note: "Poètes, historiens et orateurs latins lus à voix haute par les étudiants de l’Accademia : écouter le latin pour le lire plus facilement.",
          href: "https://subsidia.vivariumnovum.it/risorse-didattiche/per-la-propria-formazione/audiolibri",
        },
      ],
    },
  ],
  ctaHeading: "Une ressource à signaler ?",
  ctaText:
    "Vous connaissez un texte gradué, un enregistrement ou un outil libre utile pour lire le grec ancien ? Écrivez à Thibault pour le signaler : les bonnes adresses se partagent.",
};
