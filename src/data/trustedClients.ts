export interface ClientLogo {
  id: string;
  name: string;
  shortLabel: string;
  sector: string;
  logoPath: string;
  webpPath?: string;
  width: number;
  height: number;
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
    webpPath: '/assets/clients/habitat-ethiopia.webp',
    width: 260,
    height: 90,
    invert: true,
    imgClassName: 'max-h-12',
  },
  {
    id: 'irc',
    name: 'International Rescue Committee (IRC)',
    shortLabel: 'IRC',
    sector: 'Humanitarian & Relief NGO',
    logoPath: '/assets/clients/irc.png',
    webpPath: '/assets/clients/irc.webp',
    width: 500,
    height: 668,
    imgClassName: 'max-h-14',
  },
  {
    id: 'visionfund',
    name: 'VisionFund Micro Finance',
    shortLabel: 'VisionFund Micro Finance',
    sector: 'Microfinance Institution',
    logoPath: '/assets/clients/visionfund.webp',
    width: 640,
    height: 160,
    imgClassName: 'max-h-11',
  },
  {
    id: 'mercy-corps',
    name: 'Mercy Corps',
    shortLabel: 'Mercy Corps',
    sector: 'International Development NGO',
    logoPath: '/assets/clients/mercy-corps.jpg',
    webpPath: '/assets/clients/mercy-corps.webp',
    width: 768,
    height: 271,
    imgClassName: 'max-h-11',
  },
  {
    id: 'ayuda-en-accion',
    name: 'Ayuda en Acción',
    shortLabel: 'Ayuda en Acción',
    sector: 'International Development NGO',
    logoPath: '/assets/clients/ayuda-en-accion.png',
    width: 500,
    height: 132,
    imgClassName: 'max-h-11',
  },
  {
    id: 'vita',
    name: 'Vita',
    shortLabel: 'Vita',
    sector: 'Community & Climate NGO',
    logoPath: '/assets/clients/vita.jpg',
    webpPath: '/assets/clients/vita.webp',
    width: 200,
    height: 120,
    imgClassName: 'max-h-12',
  },
  {
    id: 'dr-feysel-clinic',
    name: 'Dr. Feysel Dermatology Specialized Clinic',
    shortLabel: 'Dr. Feysel Dermatology Specialized Clinic',
    sector: 'Specialized Medical Clinic',
    logoPath: '/assets/clients/dr-feysel-clinic.png',
    webpPath: '/assets/clients/dr-feysel-clinic.webp',
    width: 400,
    height: 400,
    showCaptionBelow: true,
    imgClassName: 'max-h-11',
  },
];
