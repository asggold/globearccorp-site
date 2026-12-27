import type { SiteConfig } from '@/interface';
import { booking } from '@/data/booking';

export const site: SiteConfig = {
  name: 'GlobeArc Corp',
  legalName: 'GlobeArc Corp',
  url: 'https://www.globearccorp.com',
  title: 'BPM & Enterprise Architecture Consulting, Richmond VA | GlobeArc Corp',
  description:
    'Richmond, Virginia consulting firm for process modeling, business process management, enterprise architecture and automation readiness. Remote across the US.',
  email: 'info@globearccorp.com',
  phone: { label: '(804) 241-9793', href: 'tel:+18042419793' },
  hours: '8am to 6pm, Monday through Friday',
  location: 'Manakin Sabot, VA',
  license: 'Licensed by the Virginia SCC as "GlobeArc Corp" and holds a Goochland County business license',
  accent: '#f3932b',
  cta: {
    // Main buttons go to the booking page once Cal.com is live (see data/booking.ts).
    primary: { label: 'Request a consultation', href: booking.live ? booking.href : '/request-consultation' },
    secondary: { label: 'Our services', href: '/services' },
  },
  socials: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/company/globearccorp/', icon: 'linkedin' }],
  // Google Business Profile (verified Dec 15, 2026). Add /review to the end for the review link.
  googleProfile: 'https://g.page/r/Cb749KoW0D94EBM',
};

export const founder = {
  name: 'Alan Goldstein',
  role: 'Founder, GlobeArc Corp',
  credentials: ['Six Sigma Black Belt', 'ITIL'],
  linkedin: 'https://www.linkedin.com/in/asggold/',
  image: '/images/alan-goldstein-headshot.jpg',
};

export const travelPartner = {
  name: 'Journeys Inc.',
  url: 'https://www.journeysinc.com',
  credit: 'Travel provided by',
  footerLabel: 'Travel partner',
  disclosure: "Disclosure: Journeys Inc. is owned by a member of our founder's family, and our founder is a part owner.",
  logo: '/images/journeys-logo-white.png',
};

// Public-sector purchasing. IDs as shown on the eVA Company Info page.
// Empty vendorId = show "Registered" only.
export const procurement = {
  eva: {
    name: 'eVA',
    vendorId: 'SUP378102', // eVA Vendor Customer Code
    vlin: 'VA10143086', // Virginia vendor location ID (VLIN)
    url: 'https://eva.virginia.gov',
    heading: 'Buying for a Virginia public body?',
    body: 'GlobeArc Corp is a registered vendor in eVA, Virginia’s procurement system. State agencies, localities and public universities can contract with us through the process they already use, with no new vendor setup.',
    contactLabel: 'eVA vendor',
  },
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
