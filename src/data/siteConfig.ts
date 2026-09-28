export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  foundingYear: number;
  location: string;
  logo: {
    src: string;
    alt: string;
  };
  contact: {
    email: string;
    phone: string;
    emailVerified: boolean;
    phoneVerified: boolean;
  };
  verifiedClients: string[];
}

export const siteConfig: SiteConfig = {
  name: 'Hir Media',
  tagline: 'Visual Storytelling & Cinema Production Agency',
  description: 'Full-suite creative media, cinematography, event production, broadcasting, and strategic branding agency based in Somaliland.',
  foundingYear: 2015,
  location: 'Hargeisa, Somaliland',
  logo: {
    src: '/assets/logo/WHITE.png',
    alt: 'Hir Media Logo',
  },
  contact: {
    email: 'hirmediaproduction@gmail.com',
    phone: '+252 63 6427979',
    emailVerified: true,
    phoneVerified: true,
  },
  verifiedClients: [
    'Somaliland Government',
    'Plan International',
    'Save the Children',
  ],
};
