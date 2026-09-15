export interface MediaItem {
  id: string;
  title: string;
  category: string;
  poster: string;
  summary: string;
}

export const mediaData: MediaItem[] = [
  {
    id: 'media-01',
    title: 'Creative Media & Visual Storytelling Discourse',
    category: 'Studio Discourse',
    poster: '/assets/images/66.webp',
    summary: 'In-house studio conversation focusing on visual storytelling, graphic design, and cinematography in Somaliland.',
  },
  {
    id: 'media-02',
    title: 'Stage Engineering & Event Production Craft',
    category: 'Production Craft',
    poster: '/assets/images/73.webp',
    summary: 'Technical dialogue discussing multi-camera video switching, audio recording, and live event lighting.',
  },
  {
    id: 'media-03',
    title: 'Documentary Filmmaking & Visual Impact',
    category: 'Filmmaking',
    poster: '/assets/images/96.webp',
    summary: 'Field production insights and visual storytelling techniques for humanitarian and institutional documentaries.',
  },
  {
    id: 'media-04',
    title: 'Broadcasting & Livestream Technology',
    category: 'Broadcasting',
    poster: '/assets/images/98.webp',
    summary: 'Discourse on broadcast infrastructure, multi-channel streaming, and live video engineering.',
  },
  {
    id: 'media-05',
    title: 'Strategic Brand Communications',
    category: 'Branding Strategy',
    poster: '/assets/images/99.webp',
    summary: 'Strategic discussion on brand identity, graphic design systems, and digital communication strategies.',
  },
];
