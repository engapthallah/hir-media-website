export interface ProjectItem {
  id: string;
  title: string;
  category: 'Film' | 'Photography' | 'Events' | 'Branding';
  image: string;
  aspect: '16-9' | '4-3' | '3-2' | '1-1';
  summary: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'cinema-production-01',
    title: 'Documentary Field Production',
    category: 'Film',
    image: '/assets/images/2 home.webp',
    aspect: '16-9',
    summary: 'Cinematography and field documentation capturing local visual narratives across Somaliland.',
  },
  {
    id: 'stage-production-01',
    title: 'Multi-Camera Stage Lighting',
    category: 'Events',
    image: '/assets/images/3 home.webp',
    aspect: '4-3',
    summary: 'Full stage lighting design, audio recording, and live event camera engineering.',
  },
  {
    id: 'portraiture-01',
    title: 'Institutional Portraiture Stills',
    category: 'Photography',
    image: '/assets/images/4 home.webp',
    aspect: '3-2',
    summary: 'High-resolution commercial photography, portraiture, and visual documentation.',
  },

  {
    id: 'branding-identity-01',
    title: 'Visual Identity & Graphic Design',
    category: 'Branding',
    image: '/assets/images/5 home.webp',
    aspect: '1-1',
    summary: 'Strategic visual branding, campaign design, and digital communications.',
  },
  {
    id: 'corporate-expo-01',
    title: 'Corporate Launch & Expo Coverage',
    category: 'Events',
    image: '/assets/images/18.webp',
    aspect: '4-3',
    summary: 'Stage setup, audio-visual engineering, and livestream coverage for institutional launches.',
  },
  {
    id: 'film-cinematography-02',
    title: 'Cinema Lens & Field Rig Production',
    category: 'Film',
    image: '/assets/images/50.webp',
    aspect: '16-9',
    summary: 'Anamorphic lens cinematography, camera movement, and post-production color grading.',
  },
  {
    id: 'photojournalism-02',
    title: 'Humanitarian Photojournalism',
    category: 'Photography',
    image: '/assets/images/80.webp',
    aspect: '3-2',
    summary: 'Documentary photojournalism capturing humanitarian initiatives and local communities.',
  },
];
