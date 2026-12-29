import filmsJson from '@/content/films.json';

// Version d'aperçu (Vercel), construite avec NEXT_PUBLIC_APERCU=1 : pages masquées aux moteurs,
// traceur Google Ads coupé et formulaire qui n'envoie rien. Le site publié n'est pas concerné.
export const apercu = process.env.NEXT_PUBLIC_APERCU === '1';

// Site construit par Vercel (Vercel pose VERCEL=1 pendant le build) : Vercel Web Analytics, dont le script
// /_vercel/insights n'existe que là. Lu au build : composants serveur seulement.
export const vercel = process.env.VERCEL === '1';

// Coordonnées et réglages communs à tout le site.
export const site = {
  nom: 'Hugo Gillard',
  metier: 'Photographe et vidéaste de mariage',
  url: 'https://hugogillardpro.com',
  email: 'contact@hugogillardpro.com',
  telephone: '+32493385667',
  telephoneAffiche: '0493 38 56 67',
  instagram: 'https://www.instagram.com/hugogillardpro',
  instagramNom: '@hugogillardpro',
  facebook: 'https://www.facebook.com/hugoglld',
  // Fiche Google d'Hugo (profil d'établissement), ouverte dans Google Maps : avis, téléphone, zones.
  google: 'https://maps.google.com/?cid=8450977257613030765',
  zones: 'Toute la Belgique et toute la France',
  // Commune où Hugo est basé (sans adresse : il se déplace chez les mariés).
  localite: { ville: 'Manage', codePostal: '7170', province: 'Hainaut', pays: 'BE' },
  delaiReponse: 'sous 48 heures',
  horaires: 'Sur rendez-vous',
  // Durée de conservation des demandes de contact (page Confidentialité) : à confirmer avec Hugo.
  conservation: "trois ans après notre dernier échange, si aucun contrat n'est signé",
  formspree: 'https://formspree.io/f/mqpaqwgy',
  googleSiteVerification: 'uz9a3n2h6Sc9P8yIXfVL0pPLHN7mAeqFYv8E0Qq8OZQ',
  googleAds: {
    id: 'AW-18470690217',
    conversion: 'AW-18470690217/VG4cCNaF9oIdEKm7wedE',
  },
  // Mentions légales (art. XII.6 du Code de droit économique) : à compléter avec Hugo.
  // Une ligne vide n'est pas affichée.
  legal: {
    denomination: null as string | null,
    adresse: null as string | null,
    bce: null as string | null,
    tva: null as string | null,
  },
};

// Formules : seulement le nom et une phrase, à la demande d'Hugo (`inclus` et `exemple` vides ne s'affichent pas). Le prix « à partir de » s'affiche dès qu'il est renseigné (TVAC).
// `image` : une photo choisie par Hugo pour son ancien site (ou l'image du teaser pour le film).
export type Prestation = {
  nom: string;
  description: string;
  inclus: string[];
  prix: string | null;
  note: string | null;
  image: string;
  alt: string;
  // « Voir un exemple » : un teaser YouTube (repris de l'ancien site) ou la page d'un mariage.
  exemple: { film: string; couple: string } | { mariage: string; couple: string } | null;
};

export const prestations: Prestation[] = [
  {
    nom: 'Reportage photo',
    description:
      "Des préparatifs à la pièce montée, je photographie les regards, les rires et tous ces petits moments que vous n'aurez pas vus passer.",
    inclus: [],
    prix: null,
    note: null,
    image: '/img/sophie-et-quentin/sophie-quentin-sous-le-voile',
    alt: "Sophie et Quentin sous le voile, dans la nef d'une église gothique, en noir et blanc",
    exemple: null,
  },
  {
    nom: 'Film de mariage',
    description:
      "Le film de votre journée, monté sur une musique que nous choisissons ensemble, pour la revivre autant de fois que vous voulez.",
    inclus: [],
    prix: null,
    note: null,
    image: '/img/sophie-et-quentin/sophie-quentin-contre-jour-parc',
    alt: "Sophie et Quentin marchent main dans la main sur une pelouse, à contre-jour sous les arbres.",
    exemple: null,
  },
  {
    nom: 'Photo et film, seul',
    description: 'Une seule personne à vos côtés, qui alterne photo et vidéo pour garder les grands moments de votre journée.',
    inclus: [],
    prix: null,
    note: null,
    image: '/img/laura-et-alexis/laura-alexis-portee-baiser',
    alt: "Alexis porte Laura et l'embrasse, sa robe virevoltant devant une grande demeure blanche",
    exemple: null,
  },
  {
    nom: 'Photo et film, en duo',
    description: "Nous sommes deux sur place toute la journée : l'un photographie pendant que l'autre filme.",
    inclus: [],
    prix: null,
    note: 'La plus complète',
    image: '/img/thomas-et-jenny/thomas-jenny-sortie-de-la-chapelle-invites',
    alt: "Thomas et Jenny sortent main dans la main d'une chapelle blanche, applaudis par leurs invités",
    exemple: null,
  },
];

// Teasers YouTube. `mariage` relie le film à la page du mariage quand elle existe.
export const films: { id: string; couple: string; mariage: string | null }[] = filmsJson;

// Accueil : le mariage dont la grande photo ouvre la page, et les photos de la section « Mon approche ».
export const accueil = {
  // Vidéo d'ouverture (le film de Laura & Alexis, 1920 × 1080, 10 Mo) et son affiche.
  // srcVertical : la même vidéo recadrée au centre en 9:16 (1080 × 1920, 7 Mo) pour les écrans en hauteur.
  // Pour les refaire : voir « Vidéo d'ouverture » dans le README.
  video: {
    src: '/video/hero.mp4',
    srcVertical: '/video/hero-vertical.mp4',
    affiche: '/img/accueil/hero-poster',
    couple: 'Laura & Alexis',
    mariage: 'laura-et-alexis',
  },
  mariageEnUne: 'sophie-et-quentin',
  // Mariages toujours présents dans la sélection de l'accueil, en plus des plus récents.
  mariagesChoisis: ['thomas-et-jenny'],
  // La grande photo est celle qu'Hugo avait choisie pour la présentation de son ancien site.
  apropos: {
    grande: '/img/sophie-et-quentin/sophie-quentin-pose-porte-glycine',
    petite: '/img/thomas-et-jenny/thomas-jenny-ceremonie-plein-air',
  },
};
