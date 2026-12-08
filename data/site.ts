import type { SiteConfig } from '@/interface';

export const site: SiteConfig = {
  name: 'GlobeArc Corp',
  legalName: 'GlobeArc Corp',
  url: 'https://www.globearccorp.com',
  title: 'Business Process and Enterprise Architecture Consulting in Richmond, VA | GlobeArc Corp',
  description:
    'GlobeArc Corp is a Richmond, Virginia consulting and advisory firm for business process management, enterprise architecture, operations analysis and M&A integration support.',
  email: 'info@globearccorp.com',
  phone: { label: '(804) 241-9793', href: 'tel:+18042419793' },
  hours: '8am to 5pm, Monday through Friday',
  location: 'Manakin Sabot, VA',
  license: 'Licensed by the Virginia SCC as "GlobeArc Corp" and holds a Goochland County business license',
  accent: '#f3932b',
  cta: {
    primary: { label: 'Request a consultation', href: '/request-consultation' },
    secondary: { label: 'Our services', href: '/services' },
  },
  socials: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/globearccorp/', icon: 'linkedin' }],
};

export const founder = {
  name: 'Alan Goldstein',
  role: 'Founder, GlobeArc Corp',
  credentials: ['Six Sigma Black Belt', 'ITIL'],
};

export const travelPartner = {
  name: 'Journeys Inc.',
  url: 'https://www.journeysinc.com',
  credit: 'Travel provided by',
  footerLabel: 'Travel partner',
  disclosure: "Disclosure: Journeys Inc. is owned by a member of our founder's family, and our founder is a part owner.",
  logo: '/images/journeys-logo-white.png',
};

export const softwareSite = {
  name: 'GlobeArc Software',
  url: 'https://globearcsoftware.com',
};

// Cloudflare Web Analytics (cookieless). Paste the site token from
// Cloudflare > Analytics & Logs > Web Analytics to switch it on. Empty = off.
// When switching it on, also update data/legal/cookie-policy.md and privacy-policy.md.
export const analytics = {
  cloudflareToken: '2986f7c81ebd4434a56f79552106a13c',
};
