export interface ClientLogo {
  id: string;
  name: string;
  shortLabel: string;
  sector: string;
  logoPath: string;
  invert?: boolean;
  showCaptionBelow?: boolean;
  imgClassName?: string;
}

export const TRUSTED_CLIENTS: ClientLogo[] = [
  {
    id: 'habitat-ethiopia',
    name: 'Habitat for Humanity Ethiopia',
    shortLabel: 'Habitat Ethiopia',
    sector: 'International Housing NGO',
    logoPath: '/assets/clients/habitat-ethiopia.jpg',
    invert: true,
    imgClassName: 'max-h-12',
  },
  {
    id: 'irc',
    name: 'International Rescue Committee (IRC)',
    shortLabel: 'IRC',
    sector: 'Humanitarian & Relief NGO',
    logoPath: '/assets/clients/irc.png',
    imgClassName: 'max-h-14',
  },
  {
    id: 'visionfund',
    name: 'VisionFund Micro Finance',
    shortLabel: 'VisionFund Micro Finance',
    sector: 'Microfinance Institution',
    logoPath: '/assets/clients/visionfund.webp',
    imgClassName: 'max-h-11',
  },
  {
    id: 'mercy-corps',
    name: 'Mercy Corps',
    shortLabel: 'Mercy Corps',
    sector: 'International Development NGO',
    logoPath: '/assets/clients/mercy-corps.jpg',
    imgClassName: 'max-h-11',
  },
  {
    id: 'ayuda-en-accion',
    name: 'Ayuda en Acción',
    shortLabel: 'Ayuda en Acción',
    sector: 'International Development NGO',
    logoPath: '/assets/clients/ayuda-en-accion.png',
    imgClassName: 'max-h-11',
  },
  {
    id: 'vita',
    name: 'Vita',
    shortLabel: 'Vita',
    sector: 'Community & Climate NGO',
    logoPath: '/assets/clients/vita.jpg',
    imgClassName: 'max-h-12',
  },
  {
    id: 'dr-feysel-clinic',
    name: 'Dr. Feysel Dermatology Specialized Clinic',
    shortLabel: 'Dr. Feysel Dermatology Specialized Clinic',
    sector: 'Specialized Medical Clinic',
    logoPath: '/assets/clients/dr-feysel-clinic.png',
    showCaptionBelow: true,
    imgClassName: 'max-h-11',
  },
];
