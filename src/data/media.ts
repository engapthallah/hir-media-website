export interface MediaItem {
  id: string;
  title: string;
  category: string;
  poster: string;
  summary: string;
  youtubeUrl?: string;
  externalUrl?: string;
}

export const mediaData: MediaItem[] = [
  {
    id: 'media-01',
    title: 'Creative Media & Visual Storytelling Discourse',
    category: 'Studio Discourse',
    poster: '/assets/images/podcast.webp',
    summary: 'In-house studio conversation focusing on visual storytelling, graphic design, and cinematography in Somaliland.',
    youtubeUrl: 'https://www.youtube.com/watch?v=fnpH1IPvvUw',
  },
  {
    id: 'media-02',
    title: 'Stage Engineering & Event Production Craft',
    category: 'Documentary',
    poster: '/assets/images/73.webp',
    summary: 'Technical dialogue discussing multi-camera video switching, audio recording, and live event lighting.',
    youtubeUrl: 'https://www.youtube.com/watch?v=js_pFQUpnHk&t=97s',
  },
  {
    id: 'media-03',
    title: 'Documentary Filmmaking & Visual Impact',
    category: 'Documentary',
    poster: '/assets/images/96.webp',
    summary: 'Field production insights and visual storytelling techniques for humanitarian and institutional documentaries.',
    externalUrl: 'https://www.facebook.com/reel/1392498245691732',
  },
  {
    id: 'media-04',
    title: 'Broadcasting & Livestream Technology',
    category: 'Broadcasting',
    poster: '/assets/images/98.webp',
    summary: 'Discourse on broadcast infrastructure, multi-channel streaming, and live video engineering.',
    youtubeUrl: 'https://www.youtube.com/watch?v=0RdpzKXCrRo',
  },

];
