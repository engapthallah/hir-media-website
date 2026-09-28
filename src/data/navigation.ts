export interface NavItem {
  label: string;
  href: string;
}

export const navigationConfig: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Events', href: '/events' },
  { label: 'Podcast', href: '/podcast' },
];

export const primaryCTA: NavItem = {
  label: 'Start a Project',
  href: '/contact',
};
