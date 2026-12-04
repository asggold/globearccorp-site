import type { SiteConfig } from '@/interface';

export const site: SiteConfig = {
  name: 'GlobeArc Corp',
  legalName: 'GlobeArc Corp',
  url: 'https://www.globearccorp.com',
  title: 'GlobeArc Corp | Business Process and Enterprise Architecture Consulting',
  description:
    'GlobeArc Corp is a Virginia consulting firm that helps organizations improve business processes and align enterprise architecture with strategy.',
  email: 'info@globearccorp.com',
  phone: { label: '(804) 241-9793', href: 'tel:+18042419793' },
  hours: '8am to 5pm, Monday through Friday',
  location: 'Manakin Sabot, VA',
  license: 'Licensed by the Virginia SCC as "GlobeArc Corp" and holds a Goochland County business license',
  accent: '#f3932b',
  cta: {
    primary: { label: 'Request a consultation', href: '/request-consultation' },
    secondary: { label: 'Our services', href: '/#services' },
  },
  socials: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/globearccorp/', icon: 'linkedin' }],
};

export const softwareSite = {
  name: 'GlobeArc Software',
  url: 'https://globearcsoftware.com',
};
