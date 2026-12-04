import { site, softwareSite } from '@/data/site';

export const hero = {
  lines: [{ text: 'Where process' }, { text: 'meets global' }, { text: '', accent: 'vision.' }],
  intro:
    'GlobeArc Corp partners with organizations to improve their operations across Business Process Management and Enterprise Architecture. We work alongside your teams to align tools, processes and people.',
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
    'Every engagement is shaped around your goals, your teams and the tools you already have. These are the four areas we work in most.',
  items: [
    {
      title: 'Business Process Management',
      body: 'Map, analyze and improve your end-to-end processes, with the risks and controls built into the process itself.',
      points: [
        'Current and future state process models',
        'Risk and control mapping inside each process',
        'Process documentation that gets you ready for automation and AI',
      ],
    },
    {
      title: 'Enterprise Architecture Alignment',
      body: 'Connect strategy to the capabilities, applications and data that deliver it, so every technology investment maps to an outcome.',
      points: [
        'Business capability mapping',
        'Application portfolio analysis and rationalization',
        'Architecture reporting for mergers and acquisitions',
      ],
    },
    {
      title: 'Business and Operations Analysis',
      body: 'Find the bottlenecks, handoffs and duplicated effort that slow your operations down, and size the opportunity to fix them.',
      points: [
        'Process heatmaps and value stream analysis',
        'Roles and responsibilities (RACI) models',
        'Process consolidation across teams, regions and business units',
      ],
    },
    {
      title: 'Management and Strategic Consulting',
      body: 'Turn strategy into objectives and measures your teams can own, and keep improvement going after the project ends.',
      points: [
        'Strategy deployment, objectives and measures',
        'Governance and continuous improvement programs',
        'Process improvement and Six Sigma training programs',
      ],
    },
  ],
};

export const approach = {
  eyebrow: 'How we work',
  title: 'Alongside your teams, not around them.',
  steps: [
    {
      verb: 'Listen',
      body: 'We start with your goals, your constraints and the people who run the work every day.',
    },
    {
      verb: 'Map',
      body: 'We document how processes, applications and data really connect today, gaps and workarounds included.',
    },
    {
      verb: 'Improve',
      body: 'We prioritize the changes with the biggest impact and design them with the teams who will own them.',
    },
    {
      verb: 'Sustain',
      body: 'We put the governance, measures and training in place so the improvements last.',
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
  body: 'Tell us where your processes or architecture are holding you back, and we will set up a time to talk.',
  button: 'Let’s talk',
};
