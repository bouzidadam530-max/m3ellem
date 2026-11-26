import type { ImageSourcePropType } from 'react-native';
import type { ComponentProps } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export type CategoryId =
  | 'peintre'
  | 'plombier'
  | 'electricien'
  | 'menuisier'
  | 'camion'
  | 'grue'
  | 'mecanicien'
  | 'menage';

export type Category = {
  id: CategoryId;
  label: string;
  subtitle: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>['name'];
};

export type Service = {
  name: string;
  price: number;
};

export type Review = {
  name: string;
  city: string;
  date: string;
  text: string;
};

export type Craftsman = {
  id: string;
  name: string;
  categoryId: CategoryId;
  city: string;
  rating: number;
  reviewCount: number;
  yearsExperience: number;
  startingPrice: number;
  phone: string;
  photo: ImageSourcePropType;
  gallery: ImageSourcePropType[];
  description: string;
  services: Service[];
  reviews: Review[];
};

const painterPhoto = require('../assets/images/painter-portrait.jpg') as ImageSourcePropType;
const electricianPhoto = require('../assets/images/electrician-portrait.jpg') as ImageSourcePropType;
const carpenterPhoto = require('../assets/images/carpenter-workshop.jpg') as ImageSourcePropType;

export const categories: Category[] = [
  { id: 'peintre', label: 'Sebbagh', subtitle: 'Peintre', icon: 'format-paint' },
  { id: 'plombier', label: 'Plombier', subtitle: 'Plomberie', icon: 'pipe-wrench' },
  { id: 'electricien', label: 'Electricien', subtitle: 'Électricité', icon: 'lightning-bolt' },
  { id: 'menuisier', label: 'Nejar', subtitle: 'Menuisier', icon: 'saw-blade' },
  { id: 'camion', label: 'Camion', subtitle: 'Transport', icon: 'truck-delivery' },
  { id: 'grue', label: 'Grue', subtitle: 'Levage', icon: 'crane' },
  { id: 'mecanicien', label: 'Mecanicien', subtitle: 'Mécanique', icon: 'car-wrench' },
  { id: 'menage', label: 'Menage', subtitle: 'Ménage', icon: 'broom' },
];

export const craftsmen: Craftsman[] = [
  {
    id: 'mounir-peinture',
    name: 'Mounir El Amrani',
    categoryId: 'peintre',
    city: 'Khouribga',
    rating: 4.9,
    reviewCount: 128,
    yearsExperience: 12,
    startingPrice: 150,
    phone: '',
    photo: painterPhoto,
    gallery: [painterPhoto, carpenterPhoto, electricianPhoto],
    description:
      'Peinture intérieure et extérieure soignée. Mounir vous accompagne du choix des couleurs jusqu’aux finitions, avec un chantier propre et des délais respectés.',
    services: [
      { name: 'Peinture d’une chambre', price: 450 },
      { name: 'Peinture salon', price: 850 },
      { name: 'Enduit et préparation des murs', price: 150 },
    ],
    reviews: [
      { name: 'Salma B.', city: 'Khouribga', date: 'Il y a 2 semaines', text: 'Travail propre et rapide, le résultat est exactement comme je voulais. Merci Mounir !' },
      { name: 'Hamza R.', city: 'Khouribga', date: 'Il y a 1 mois', text: 'Ponctuel, sérieux et très bon conseil pour les couleurs.' },
    ],
  },
  {
    id: 'yassine-plomberie',
    name: 'Yassine Berrada',
    categoryId: 'plombier',
    city: 'Casablanca',
    rating: 4.8,
    reviewCount: 92,
    yearsExperience: 9,
    startingPrice: 120,
    phone: '',
    photo: electricianPhoto,
    gallery: [electricianPhoto, painterPhoto, carpenterPhoto],
    description:
      'Plombier disponible pour les urgences comme pour les rénovations. Diagnostic clair, devis annoncé avant de commencer et travail garanti.',
    services: [
      { name: 'Dépannage fuite', price: 120 },
      { name: 'Installation robinetterie', price: 250 },
      { name: 'Pose chauffe-eau', price: 600 },
    ],
    reviews: [
      { name: 'Nadia F.', city: 'Casablanca', date: 'Il y a 5 jours', text: 'Très réactif, la fuite a été réparée le jour même.' },
      { name: 'Omar A.', city: 'Casablanca', date: 'Il y a 3 semaines', text: 'Prix correct et explications très claires.' },
    ],
  },
  {
    id: 'amine-electricite',
    name: 'Amine El Idrissi',
    categoryId: 'electricien',
    city: 'Khouribga',
    rating: 5.0,
    reviewCount: 76,
    yearsExperience: 11,
    startingPrice: 180,
    phone: '',
    photo: electricianPhoto,
    gallery: [electricianPhoto, carpenterPhoto, painterPhoto],
    description:
      'Électricien certifié pour vos installations, réparations et mises aux normes. Amine prend le temps de sécuriser chaque intervention.',
    services: [
      { name: 'Diagnostic électrique', price: 180 },
      { name: 'Installation prise ou interrupteur', price: 120 },
      { name: 'Mise aux normes', price: 900 },
    ],
    reviews: [
      { name: 'Khadija M.', city: 'Khouribga', date: 'Il y a 1 semaine', text: 'Très professionnel, tout fonctionne parfaitement.' },
      { name: 'Younes T.', city: 'Khouribga', date: 'Il y a 1 mois', text: 'Ponctuel et soigneux. Je recommande.' },
    ],
  },
  {
    id: 'rachid-menuiserie',
    name: 'Rachid Ait Lahcen',
    categoryId: 'menuisier',
    city: 'Marrakech',
    rating: 4.9,
    reviewCount: 64,
    yearsExperience: 16,
    startingPrice: 250,
    phone: '',
    photo: carpenterPhoto,
    gallery: [carpenterPhoto, painterPhoto, electricianPhoto],
    description:
      'Menuisier passionné, spécialisé dans les meubles sur mesure et la restauration du bois. Des pièces solides, pensées pour votre maison.',
    services: [
      { name: 'Réparation de porte', price: 250 },
      { name: 'Étagère sur mesure', price: 700 },
      { name: 'Meuble sur mesure', price: 1400 },
    ],
    reviews: [
      { name: 'Imane L.', city: 'Marrakech', date: 'Il y a 2 semaines', text: 'La bibliothèque est magnifique, finitions impeccables.' },
      { name: 'Mehdi Z.', city: 'Marrakech', date: 'Il y a 2 mois', text: 'Artisan à l’écoute, très beau travail.' },
    ],
  },
  {
    id: 'soufiane-camion',
    name: 'Soufiane Oubaha',
    categoryId: 'camion',
    city: 'Beni Mellal',
    rating: 4.7,
    reviewCount: 51,
    yearsExperience: 8,
    startingPrice: 300,
    phone: '',
    photo: painterPhoto,
    gallery: [painterPhoto, electricianPhoto, carpenterPhoto],
    description:
      'Transport de meubles et de matériaux dans la région. Soufiane vous aide à organiser le chargement et livre à l’heure convenue.',
    services: [
      { name: 'Petit déménagement local', price: 300 },
      { name: 'Transport de matériaux', price: 250 },
      { name: 'Trajet inter-ville', price: 500 },
    ],
    reviews: [
      { name: 'Amina E.', city: 'Beni Mellal', date: 'Il y a 3 semaines', text: 'Tout est arrivé en bon état et à l’heure.' },
      { name: 'Anas D.', city: 'Beni Mellal', date: 'Il y a 1 mois', text: 'Très serviable pour le déménagement.' },
    ],
  },
  {
    id: 'karim-grue',
    name: 'Karim Chraibi',
    categoryId: 'grue',
    city: 'Casablanca',
    rating: 4.8,
    reviewCount: 38,
    yearsExperience: 14,
    startingPrice: 700,
    phone: '',
    photo: carpenterPhoto,
    gallery: [carpenterPhoto, electricianPhoto, painterPhoto],
    description:
      'Location de grue avec opérateur expérimenté pour chantiers, levage et accès difficiles. Intervention planifiée selon vos besoins.',
    services: [
      { name: 'Levage (première heure)', price: 700 },
      { name: 'Demi-journée', price: 1800 },
      { name: 'Journée complète', price: 3200 },
    ],
    reviews: [
      { name: 'Brahim S.', city: 'Casablanca', date: 'Il y a 2 semaines', text: 'Équipe bien organisée, chantier terminé sans retard.' },
      { name: 'Sanae O.', city: 'Casablanca', date: 'Il y a 6 semaines', text: 'Opérateur très expérimenté et rassurant.' },
    ],
  },
  {
    id: 'hamza-mecanique',
    name: 'Hamza El Fassi',
    categoryId: 'mecanicien',
    city: 'Rabat',
    rating: 4.8,
    reviewCount: 83,
    yearsExperience: 10,
    startingPrice: 200,
    phone: '',
    photo: electricianPhoto,
    gallery: [electricianPhoto, painterPhoto, carpenterPhoto],
    description:
      'Mécanicien auto pour l’entretien courant et les pannes. Hamza explique les réparations et vous prévient avant tout remplacement.',
    services: [
      { name: 'Diagnostic auto', price: 200 },
      { name: 'Vidange et filtres', price: 350 },
      { name: 'Dépannage sur place', price: 300 },
    ],
    reviews: [
      { name: 'Yassir K.', city: 'Rabat', date: 'Il y a 4 jours', text: 'Diagnostic honnête, pas de mauvaise surprise.' },
      { name: 'Lina R.', city: 'Rabat', date: 'Il y a 1 mois', text: 'Très disponible et explique bien le problème.' },
    ],
  },
  {
    id: 'fatima-menage',
    name: 'Fatima Zahra Naciri',
    categoryId: 'menage',
    city: 'Khouribga',
    rating: 4.9,
    reviewCount: 109,
    yearsExperience: 7,
    startingPrice: 100,
    phone: '',
    photo: painterPhoto,
    gallery: [painterPhoto, carpenterPhoto, electricianPhoto],
    description:
      'Service de ménage fiable et attentif pour appartements et maisons. Fatima adapte la prestation à vos habitudes et à votre emploi du temps.',
    services: [
      { name: 'Ménage appartement', price: 180 },
      { name: 'Ménage après travaux', price: 450 },
      { name: 'Repassage (par heure)', price: 100 },
    ],
    reviews: [
      { name: 'Meryem B.', city: 'Khouribga', date: 'Il y a 1 semaine', text: 'Maison impeccable, personne de confiance.' },
      { name: 'Sara H.', city: 'Khouribga', date: 'Il y a 3 semaines', text: 'Très soigneuse et toujours à l’heure.' },
    ],
  },
];

export function findCraftsman(id: string) {
  return craftsmen.find((craftsman) => craftsman.id === id);
}

export function filterCraftsmen(query: string, categoryId?: string | null) {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return craftsmen.filter((craftsman) => {
    const matchesCategory = !categoryId || craftsman.categoryId === categoryId;
    const category = categories.find((item) => item.id === craftsman.categoryId);
    const searchableText = [
      craftsman.name,
      craftsman.city,
      category?.label,
      category?.subtitle,
      ...craftsman.services.map((service) => service.name),
    ]
      .join(' ')
      .toLocaleLowerCase();

    return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
  });
}

export function getCategoryLabel(categoryId: CategoryId) {
  const category = categories.find((item) => item.id === categoryId);
  return category ? `${category.subtitle} · ${category.label}` : categoryId;
}
