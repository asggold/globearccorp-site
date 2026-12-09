import { site, softwareSite } from '@/data/site';

export const hero = {
  eyebrow: 'Business process and enterprise architecture consulting in Richmond, Virginia',
  lines: [{ text: 'Where process' }, { text: 'meets global' }, { text: '', accent: 'vision.' }],
  intro:
    'GlobeArc Corp is a business process management and enterprise architecture advisory firm. We start by understanding how work really gets done in your organization, then work alongside your teams to align tools, processes and people. The result is processes your teams can see, own and improve, with lower costs, faster results and less risk.',
};

export const manifesto = {
  eyebrow: `Why ${site.name}`,
  parts: [
    { text: 'Most transformations do not stall on software.' },
    { image: '/images/capability-lights.jpg' },
    { text: 'They stall on messy data, change fatigue and processes nobody can see end to end.' },
    { image: '/images/gallery-corridor.jpg' },
    { text: 'We help you see the whole picture' },
    { image: '/images/about-studio.jpg' },
    { text: 'and fix what is really holding you back.' },
  ] as ({ text: string } | { image: string })[],
  hint: 'Drag across the line, or tap it',
};

export const services = {
  eyebrow: 'Core consulting services',
  title: 'Where we help.',
  intro:
    'Every engagement is aimed at a result you can measure: lower cost, faster delivery, less risk or better decisions. These are the four areas where we deliver it most.',
};

export const approach = {
  eyebrow: 'How we work',
  title: 'Alongside your teams, not around them.',
  steps: [
    {
      verb: 'Listen',
      body: 'We start with your goals, your constraints and the people who run the work, so every step is aimed at the results that matter most to you.',
    },
    {
      verb: 'Map',
      body: 'We show how processes, applications and data really connect today, so you can see where time, money and risk are going.',
    },
    {
      verb: 'Improve',
      body: 'We deliver the biggest gains first and design each change with the teams who will own it.',
    },
    {
      verb: 'Sustain',
      body: 'We put governance, measures and training in place, so the value keeps growing after we leave.',
    },
  ],
};

export const softwareBand = {
  text: 'Looking for our software platform?',
  link: { label: `Visit ${softwareSite.name}`, href: softwareSite.url },
};

export const latestWriting = {
  eyebrow: 'From the journal',
  title: 'Recent thinking.',
  cta: { label: 'All articles', href: '/journal' },
};

export const closingCta = {
  title: 'Let’s talk about your next move.',
  body: 'Tell us where your processes or architecture are costing you time, money or opportunity, and we will set up a time to talk about the value we can deliver.',
  button: 'Let’s talk',
};
