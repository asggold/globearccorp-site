import { site, softwareSite } from '@/data/site';
import type { FooterGroup } from '@/interface';

// Shows "2026" now and becomes a range (for example "2026–2027") automatically in later years.
const firstYear = 2026;
const thisYear = new Date().getFullYear();
const copyrightYears = thisYear > firstYear ? `${firstYear}–${thisYear}` : `${firstYear}`;

export const footerGroups: FooterGroup[] = [
  {
    title: 'Consulting',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'Who we help', href: '/who-we-help' },
      { label: 'Case studies', href: '/case-studies' },
      { label: 'Free white paper', href: '/resources/ai-readiness-white-paper' },
      { label: 'Free service desk checklist', href: '/resources/service-desk-consolidation-checklist' },
      { label: 'Starter engagements', href: '/services/starter-engagements' },
      { label: 'Advisory engagements', href: '/services#engagements-title' },
      { label: 'How we work', href: '/#approach' },
      { label: 'Request a consultation', href: site.cta.primary.href },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Journal', href: '/journal' },
      { label: 'Speaking and press', href: '/speaking' },
      { label: 'Capability statement', href: '/capability-statement' },
      { label: softwareSite.name, href: softwareSite.url },
    ],
  },
];

export const footerCopy = {
  contactTitle: 'Talk with us about your processes and architecture.',
  followTitle: 'Follow',
  backToTop: 'Back to top',
  badgeAlt: 'VCU Alumni Owned Business',
  copyright: `© ${copyrightYears} ${site.legalName}. All rights reserved.`,
  license: `${site.license}.`,
  legalNavLabel: 'Legal',
};

// Footer bottom bar. The Security page is left out on purpose (it is linked from the policies and security.txt).
export const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-of-service' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
  { label: 'Disclaimer', href: '/disclaimer' },
];
