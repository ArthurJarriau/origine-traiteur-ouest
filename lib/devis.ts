export interface DevisState {
  step: number;
  eventType: string;
  formule: string;
  guests: number;
  date: string;
  venue: string;
  city: string;
  postalCode: string;
  details: string;
  fullName: string;
  email: string;
  phone: string;
  consent: boolean;
}

export const initialDevisState: DevisState = {
  step: 1,
  eventType: "Mariage",
  formule: "",
  guests: 80,
  date: "",
  venue: "",
  city: "",
  postalCode: "",
  details: "",
  fullName: "",
  email: "",
  phone: "",
  consent: false,
};

export const STEP_LABELS = [
  "Événement",
  "Formule",
  "Date & convives",
  "Lieu",
  "Détails",
  "Coordonnées",
  "Récapitulatif",
];

export function isStepValid(state: DevisState): boolean {
  switch (state.step) {
    case 1: return !!state.eventType;
    case 2: return !!state.formule;
    case 3: return state.guests > 0 && !!state.date;
    case 4: return !!state.city;
    case 5: return true; // détails optionnels
    case 6: return !!state.fullName && !!state.email && !!state.phone;
    default: return true;
  }
}

export const EVENT_OPTIONS = [
  { label: "Mariage", desc: "Le grand jour" },
  { label: "Anniversaire", desc: "Petit ou grand" },
  { label: "Réception privée", desc: "Entre proches" },
  { label: "Autre", desc: "Parlons-en" },
];
