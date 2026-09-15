export interface EventStory {
  slug: string;
  label: string;
  title: string;
  category: string;
  location: string;
  coverImage: string;
  summary: string;
  context: string;
  gallery: string[];
}

export const eventsData: EventStory[] = [
  {
    slug: 'event-story-01',
    label: 'EVENT STORY 01',
    title: 'OFFICIAL LAUNCH OF ETBAS: Ethiopian Trade and Business Association in Somaliland',
    category: 'Stage & Event Production',
    location: 'Hargeisa, Somaliland',
    coverImage: '/assets/images/6 home.webp',
    summary: 'Full stage lighting design, multi-camera setup, live audio recording, and production management.',
    context: 'Comprehensive stage coverage engineered for institutional assemblies in Hargeisa. Hir Media provided stage lighting, live camera switching, and audio capture.',
    gallery: [
      '/assets/images/7h.webp',
      '/assets/images/8h.webp',
      '/assets/images/9h.webp',
      '/assets/images/10h.webp',
    ],
  },
  {
    slug: 'event-story-02',
    label: 'EVENT STORY 02',
    title: 'Cultural Summit & Stage Production',
    category: 'Cultural & Creative Summit',
    location: 'Hargeisa, Somaliland',
    coverImage: '/assets/images/22.webp',
    summary: 'Visual documentation of cultural forums, creative discourses, keynote presentations, and stage lighting.',
    context: 'Full event production documenting keynote presentations, panel sessions, and cultural discussions in Somaliland.',
    gallery: [
      '/assets/images/22.webp',
      '/assets/images/23.webp',
      '/assets/images/24.webp',
      '/assets/images/25.webp',
    ],
  },
  {
    slug: 'event-story-03',
    label: 'EVENT STORY 03',
    title: 'Corporate Brand Launch & Expo',
    category: 'Corporate Media & Expo',
    location: 'Hargeisa, Somaliland',
    coverImage: '/assets/images/18.webp',
    summary: 'Broadcasting, stage management, multi-screen video projection, and digital media coverage.',
    context: 'Technical audio-visual production supporting commercial and corporate product launches, exhibition displays, and stakeholder assemblies.',
    gallery: [
      '/assets/images/18.webp',
      '/assets/images/19.webp',
      '/assets/images/20.webp',
      '/assets/images/21.webp',
    ],
  },
  {
    slug: 'event-story-04',
    label: 'EVENT STORY 04',
    title: 'Forum & Panel Discussion',
    category: 'Forum & Panel Coverage',
    location: 'Hargeisa, Somaliland',
    coverImage: '/assets/images/28.webp',
    summary: 'Multi-microphone sound capture, stage lighting, and documentary photography for forums.',
    context: 'Documentary visual coverage and multi-channel sound capture for stakeholder dialogues and panel forums.',
    gallery: [
      '/assets/images/28.webp',
      '/assets/images/29.webp',
      '/assets/images/30.webp',
      '/assets/images/30.webp',
    ],
  },
  {
    slug: 'event-story-05',
    label: 'EVENT STORY 05',
    title: 'Documentary Field Production',
    category: 'Field & Documentary Coverage',
    location: 'Somaliland',
    coverImage: '/assets/images/34.webp',
    summary: 'Field cinematography, documentary photography, and community storytelling across Somaliland.',
    context: 'On-location field production capturing documentary visual narratives for development and humanitarian initiatives.',
    gallery: [
      '/assets/images/34.webp',
      '/assets/images/35.webp',
      '/assets/images/36.webp',
      '/assets/images/37.webp',
    ],
  },
];
