import type { NavLink } from '@/interface';

export const navLinks: NavLink[] = [
  { label: 'Services', href: '/services' },
  { label: 'Who we help', href: '/who-we-help' },
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Journal', href: '/journal' },
  { label: 'About', href: '/about' },
  { label: 'Speaking', href: '/speaking' },
  { label: 'Contact', href: '/book-a-call' },
];

export const menuLinks: NavLink[] = [{ label: 'Home', href: '/' }, ...navLinks];

export const routeLabels: Record<string, string> = {
  '/': 'Home',
  '/services': 'Services',
  '/who-we-help': 'Who we help',
  '/case-studies': 'Case studies',
  '/journal': 'Journal',
  '/about': 'About',
  '/speaking': 'Speaking',
  '/capability-statement': 'Capability statement',
  '/book-a-call': 'Contact',
  '/request-consultation': 'Contact',
};
