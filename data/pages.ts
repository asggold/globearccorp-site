import { site } from '@/data/site';

export const journalPage = {
  meta: {
    title: 'Journal',
    description:
      'Articles from GlobeArc Corp, a Richmond, Virginia consulting firm, on business process management, enterprise architecture, risk and controls, and making AI and automation work.',
  },
  hero: {
    lines: ['Notes on process,', 'architecture', 'and change.'],
    intro:
      'Practical thinking on business process management, enterprise architecture, risk and the real work behind digital transformation.',
  },
  list: { title: 'All articles', filterLabel: 'Filter articles by topic', empty: 'Nothing in this topic yet.' },
  post: { related: 'Keep reading.', back: 'Journal' },
};

export const aboutPage = {
  meta: {
    title: 'About',
    description:
      'Meet Alan Goldstein, founder of GlobeArc Corp: about 25 years of business process improvement and enterprise architecture consulting, Six Sigma Black Belt and ITIL certified, based near Richmond, Virginia.',
  },
  hero: {
    lines: ['Process first.', 'Then the tools.'],
    accent: 1,
    intro:
      'GlobeArc Corp is the consulting practice of founder Alan Goldstein, who has spent about 25 years improving business processes and connecting them to enterprise architecture. He is a certified Six Sigma Black Belt and ITIL practitioner. Every engagement starts with understanding how your work really gets done, then helps you get more value from it: lower costs, faster results and decisions leaders can trust.',
    image: '/images/about-globearc.jpg',
    imageAlt: 'The GlobeArc Corp logo on a round wall sign',
    facts: [
      { value: 25, suffix: '+', label: 'Years in process improvement and architecture' },
      { value: 2025, from: 2000, grouping: false, label: 'GlobeArc Corp founded in Virginia' },
      { value: 2, label: 'Federal implementations recognized with a Commander’s Team Award' },
    ] as { value: number; from?: number; suffix?: string; grouping?: boolean; label: string }[],
  },
  timeline: {
    title: 'The experience behind it.',
    body: 'Two decades of delivering results across operations, process consulting, enterprise architecture and professional services leadership.',
  },
  values: { title: 'How we approach the work.' },
  fit: {
    eyebrow: 'GlobeArc Corp and GlobeArc Software',
    body: 'GlobeArc Corp is the management and advisory company alongside GlobeArc Software. Through GlobeArc Corp, we take on select advisory engagements in business process management and enterprise architecture.',
  },
};

export const consultationPage = {
  meta: {
    title: 'Request a consultation',
    description:
      'Request a consultation with GlobeArc Corp in Richmond, Virginia about business process management, enterprise architecture or operations analysis.',
  },
  hero: {
    lines: ['Let’s talk.'],
    intro:
      'Tell us what you want to improve, whether that is cost, speed, risk or better decisions. We will follow up to talk about the value we can deliver, tailored services and project pricing.',
  },
  form: {
    title: 'Consultation request form',
    src: 'https://forms.cloud.microsoft/pages/responsepage.aspx?id=wodjlAj3t0aESGm7n8I4G8gS6DfihW9BqOHSZ2lXG7BUNU5QQzFINFZUMkZUMkJaWVdOTVg0Q0YyRC4u&embed=true',
    fallback: 'Trouble seeing the form? Open it in a new tab',
    fallbackHref:
      'https://forms.cloud.microsoft/pages/responsepage.aspx?id=wodjlAj3t0aESGm7n8I4G8gS6DfihW9BqOHSZ2lXG7BUNU5QQzFINFZUMkZUMkJaWVdOTVg0Q0YyRC4u&route=shorturl',
  },
  contact: {
    title: 'Prefer email or phone?',
    hoursLabel: 'Hours',
    officeLabel: 'Office',
  },
};

export const notFoundPage = {
  meta: { title: 'Page not found', description: `This page does not exist on the ${site.name} website.` },
  eyebrow: 'Error 404',
  lines: [{ text: 'This page' }, { text: 'took a', accent: 'detour.' }],
  body: 'The page you were looking for has moved or no longer exists.',
  cta: { label: 'Back to home', href: '/' },
};
