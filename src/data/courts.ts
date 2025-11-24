import { gradients } from "@/design-system/theme";

export type CourtCategory = "indoor" | "outdoor" | "solo";

export type Court = {
  id: CourtCategory;
  title: string;
  badge: string;
  description: string;
  surface: string;
  capacity: string;
  mood: string;
  price: string;
  coverGradient: string;
  icon: "padel" | "clock" | "court";
  perks: string[];
  slots: string[];
};

export const COURTS: Court[] = [
  {
    id: "indoor",
    title: "Indoor Doux",
    badge: "Idéal pluie ou nuit",
    description: "Terrain vitré chauffé, parfait pour jouer sans se soucier de la météo.",
    surface: "Verre + moquette bleue",
    capacity: "2 à 4 personnes",
    mood: "Lumière douce et musique feel good",
    price: "32 € / heure",
    coverGradient: gradients.sunrise,
    icon: "padel",
    perks: ["Filets réactifs", "Raquettes prêtes", "Vestiaires familiaux"],
    slots: ["08:00", "09:30", "11:00", "14:30", "16:00", "19:00"],
  },
  {
    id: "outdoor",
    title: "Outdoor Soleil",
    badge: "Vue sur le jardin",
    description: "Terrain en plein air entouré d’arbres pour des parties vitaminées.",
    surface: "Moquette drainante",
    capacity: "2 à 4 personnes",
    mood: "Brise légère et musique sport chill",
    price: "28 € / heure",
    coverGradient: gradients.citrus,
    icon: "court",
    perks: ["Brumisateur", "Transats famille", "Limonade maison"],
    slots: ["07:30", "09:00", "10:30", "13:00", "17:30", "20:00"],
  },
  {
    id: "solo",
    title: "Solo Boost",
    badge: "Coaching rapide",
    description: "Mini terrain pour s’entraîner ou jouer en 1 contre mur.",
    surface: "Gazon technique",
    capacity: "1 à 2 personnes",
    mood: "Coaching audio intégré",
    price: "18 € / 45 min",
    coverGradient: gradients.ocean,
    icon: "clock",
    perks: ["Mur interactif", "Échauffement guidé", "Playlist énergie"],
    slots: ["08:15", "09:45", "12:00", "15:00", "18:15", "21:00"],
  },
];

export const BOOKING_STEPS = [
  { id: 1, title: "Choisis ton terrain", detail: "Indoor, outdoor ou solo training." },
  { id: 2, title: "Réserve ton créneau", detail: "Créneaux de 45 min ou 1 h, selon l’envie." },
  { id: 3, title: "Confirme & joue", detail: "Validation instantanée sur mobile." },
];

export function getCourtById(id: string) {
  return COURTS.find((court) => court.id === id);
}
