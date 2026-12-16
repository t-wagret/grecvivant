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
  { label: "La méthode", href: "/#methode" },
  { label: "Le programme", href: "/#programme" },
  { label: "Témoignages", href: "/#temoignages" },
  { label: "Le professeur", href: "/#professeur" },
  { label: "Ressources", href: "/ressources" },
] as const;

export const hero = {
  id: "accueil",
  eyebrow: "Cours de grec ancien en ligne — méthode active",
  heading: "Lire Platon et Homère dans le texte.",
  subheading:
    "Sans déchiffrer, sans traduire : j’accompagne les adultes en grec ancien pour leur permettre de lire les textes originaux sans dictionnaire.",
  ctaPrimary: "Réserver mon appel découverte (30 min)",
  ctaSecondary: "Découvrir la méthode",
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
      text: "Une heure en visio, menée en grec, à 6 participants au plus.",
    },
    {
      title: "Un diagnostic d’entrée écrit",
      text: "Vous savez d’où vous partez et par quels textes commencer.",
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
  body: "Thibault Wagret enseigne le grec ancien comme une langue que l’on écoute, que l’on parle et que l’on lit. Sa thèse porte sur la didactique du grec ancien : elle confronte les méthodes grammaticales et les méthodes actives. Le programme s’appuie directement sur cette recherche.",
  bullets: [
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
  reassurance: ["Gratuit, 30 minutes, sans engagement", "Réponse écrite sous 48 h"],
};

// TARIF — montant non affiché sur le site : il est communiqué lors de
// l'appel découverte.
export const tarif = {
  id: "tarif",
  eyebrow: "Le tarif",
  price: "Sur demande",
  period: "lors de l’appel découverte",
  note: "Prochaine cohorte : première séance la semaine du 11 janvier 2027, inscriptions jusqu’au 8 janvier. 6 places, sans engagement au-delà des 12 semaines.",
};

export const faq = {
  id: "faq",
  eyebrow: "FAQ",
  heading: "Questions fréquentes",
  items: [
    {
      title: "Faut-il déjà connaître le grec pour commencer ?",
      text: "Non, le programme accueille aussi bien les grands débutants que ceux qui reprennent le grec. Un diagnostic d’entrée fixe votre palier de départ.",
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
};

// Sur-titres grecs bilingues (petits « titres » en grec ancien, avec glose).
export const greekTitles = {
  professeur: { greek: "τίς εἰμι;", gloss: "qui suis-je ?" },
  methode: { greek: "πῶς μανθάνομεν;", gloss: "comment apprend-on ?" },
  programme: { greek: "ἡ ὁδός", gloss: "le chemin" },
  tarif: { greek: "πόσου;", gloss: "à quel prix ?" },
  reservation: { greek: "Ἀρχώμεθα", gloss: "commençons !" },
} as const;

// PAGE RESSOURCES (documents partageables, surtout pour les enseignants).
export const ressources = {
  metaTitle: "Ressources de grec ancien",
  metaDescription:
    "Textes gradués, fiches de grammaire en contexte, audio de prononciation et séquences de classe pour enseigner le grec ancien par la méthode active.",
  heroEyebrow: "Ressources partagées",
  greek: "τὰ ἐφόδια",
  greekGloss: "les provisions de route",
  heroHeading: "Des outils pour faire vivre le grec ancien",
  heroIntro:
    "Une bibliothèque de documents conçus pour la méthode active : textes gradués à lire sans dictionnaire, fiches de grammaire en contexte, fichiers audio de prononciation et séquences clés en main. Pensés d'abord pour les enseignants de grec ancien, libres à partager avec vos élèves comme avec vos collègues.",
  categories: [
    {
      title: "Dictionnaires de thème",
      description:
        "Pour passer du français au grec : chercher un mot français dans trois dictionnaires français-grec, ou le retrouver dans les définitions du Bailly.",
      items: [
        {
          title: "Dictionnaires français-grec",
          kind: "Lien",
          note: "Courtaud-Diverneresse, Alexandre-Planche-Defauconpret et Feuillet réunis dans une seule recherche, avec la page imprimée, et le Bailly consulté à rebours.",
          href: "/dictionnaires",
        },
      ],
    },
    {
      title: "Textes gradués à lire en continu",
      description:
        "Des récits écrits pour être lus de bout en bout, sans le détour du dictionnaire — calibrés juste au-dessus du niveau visé.",
      items: [
        { title: "Μῦθοι ῥᾴδιοι — dix fables d'Ésope adaptées", kind: "PDF", note: "Fables reformulées en grec simple, avec illustrations et lexique réduit. Dès les premières semaines." },
        { title: "Les travaux d'Héraclès — récit en six épisodes", kind: "PDF", note: "Un feuilleton mythologique à difficulté croissante, pour une lecture continue sur un trimestre." },
        { title: "Premiers pas chez Xénophon — extraits de l'Anabase", kind: "PDF", note: "Passages authentiques légèrement allégés, marche-pied vers l'auteur véritable." },
      ],
    },
    {
      title: "Fiches de grammaire en contexte",
      description:
        "La règle n'arrive pas avant la lecture mais après : on observe une régularité déjà rencontrée, puis on la nomme.",
      items: [
        { title: "L'aoriste, par l'usage", kind: "PDF", note: "Un court récit où l'aoriste revient sans cesse, puis la mise au jour de la régularité." },
        { title: "Les cas en situation — six tableaux", kind: "PDF", note: "Chaque emploi part d'une phrase concrète tirée des textes gradués, avant toute systématisation." },
        { title: "Le génitif absolu sans peur", kind: "PDF", note: "Reconnaître la construction d'un coup d'œil en lecture. Exemples chez Lucien et Platon." },
      ],
    },
    {
      title: "Audio de prononciation et écoute",
      description:
        "Une langue s'apprend d'abord par l'oreille : entendre le grec dit à voix haute et habituer l'oreille au rythme de la phrase.",
      items: [
        { title: "L'alphabet et les diphtongues", kind: "Audio", note: "Chaque lettre et diphtongue dites lentement puis en mots. Idéal pour les premières séances." },
        { title: "Cent phrases de la vie quotidienne", kind: "Audio", note: "Énoncés brefs dits à débit naturel, avec une pause pour la reprise." },
        { title: "Le prologue de l'Évangile de Jean, lu à voix haute", kind: "Audio", note: "Un texte connu, lu posément, pour entendre le mouvement de la phrase grecque." },
      ],
    },
    {
      title: "Séquences et capsules pour la classe",
      description:
        "Des dispositifs prêts à mener, du déroulé d'une séance menée en grec aux courtes vidéos d'input compréhensible.",
      items: [
        { title: "Première heure de grec — déroulé minute par minute", kind: "PDF", note: "Une séance d'ouverture entièrement menée dans la langue, gestes et images à l'appui." },
        { title: "Capsule vidéo : une journée à Athènes", kind: "Vidéo", note: "Court récit illustré et narré en grec simple, à projeter ou à donner en amont." },
        { title: "Atelier de conversation guidée", kind: "Lien", note: "Cartes-questions et situations pour faire parler la classe en grec, du débutant au lecteur autonome." },
      ],
    },
  ],
  ctaHeading: "Une ressource à partager, une demande particulière ?",
  ctaText:
    "Cette bibliothèque s'enrichit au fil des rencontres entre enseignants. Si vous avez créé un texte gradué, une fiche ou une séquence à partager, ou si vous cherchez un document précis pour votre classe, écrivez à Thibault. Les contributions sont les bienvenues et créditées.",
};
