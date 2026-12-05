import { site, softwareSite } from '@/data/site';
import type { FooterGroup } from '@/interface';

export const footerGroups: FooterGroup[] = [
  {
    title: 'Consulting',
    links: [
      { label: 'Services', href: '/services' },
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
      { label: softwareSite.name, href: softwareSite.url },
    ],
  },
];

export const footerCopy = {
  contactTitle: 'Talk with us about your processes and architecture.',
  followTitle: 'Follow',
  backToTop: 'Back to top',
  badgeAlt: 'VCU Alumni Owned Business',
  legal: `© ${new Date().getFullYear()} ${site.legalName}. ${site.license}.`,
};
