import type { NavLink } from '@/interface';

export const navLinks: NavLink[] = [
  { label: 'Services', href: '/services' },
  { label: 'Journal', href: '/journal' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/request-consultation' },
];

export const menuLinks: NavLink[] = [{ label: 'Home', href: '/' }, ...navLinks];

export const routeLabels: Record<string, string> = {
  '/': 'Home',
  '/services': 'Services',
  '/journal': 'Journal',
  '/about': 'About',
  '/request-consultation': 'Contact',
};
