export interface NavItem {
  id: string;
  label: string;
  href: string;
  /** Only enabled items whose section exists on the page are rendered. */
  enabled: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'projects', label: 'Work', href: '#projects', enabled: true },
  { id: 'experience', label: 'Experience', href: '#experience', enabled: false },
  { id: 'playground', label: 'Playground', href: '#playground', enabled: false },
  { id: 'about', label: 'About', href: '#about', enabled: true },
  { id: 'contact', label: 'Contact', href: '#contact', enabled: true },
];

export const ACTIVE_NAV_ITEMS: NavItem[] = NAV_ITEMS.filter((item) => item.enabled);
