// Fixed-scope, fixed-price starter engagements (GlobeArc Corp consulting).
// Keep prices, scope and wording in step with the "GlobeArc Corp Starter Engagements" Word template.

export interface StarterPackage {
  slug: string;
  name: string;
  bestFor: string;
  tagline: string;
  duration: string;
  days: number;
  price: string;
  priceValue: number;
  effort: string;
  situation: string;
  steps: { label: string; text: string }[];
  deliverables: string[];
  value: string[];
  scope: string;
  proof: { label: string; text: string; href: string; linkLabel: string };
  services: string[]; // service slugs this package is a natural first step for
  // Standalone page (/services/starter-engagements/<slug>)
  seoTitle: string;
  seoDescription: string;
  related: { label: string; href: string }[];
  faqs?: { q: string; a: string }[];
}

export const starterPackages: StarterPackage[] = [
  {
    slug: 'automation-readiness-review',
    name: 'Automation Readiness Review',
    bestFor: 'Deciding where AI and automation will pay off',
    tagline: 'Know which processes are ready for AI and automation before you spend on building them.',
    duration: '3 weeks',
    days: 12,
    price: '$19,500',
    priceValue: 19500,
    effort: '6 to 8 hours',
    situation:
      'Leaders are being asked to show results from AI and automation, but most processes are not documented well enough to automate safely. Building on an unclear or broken process wastes money and often makes the problem faster instead of better.',
    steps: [
      { label: 'Week 1', text: 'Inventory your candidate processes with the people who run them, using what you already have (documents, system data, interviews).' },
      { label: 'Week 2', text: 'Score each process on readiness: stability, volume, rules, data quality, exceptions and ownership.' },
      { label: 'Week 3', text: 'Rank the opportunities, separate "automate now" from "fix first," and present a roadmap to leadership.' },
    ],
    deliverables: [
      'Readiness scorecard for up to 30 processes',
      'Ranked shortlist of the processes worth automating first, with the reasons',
      'A "fix first" list with the specific gaps to close before automating',
      'A short roadmap and leadership readout',
    ],
    value: [
      'Spend automation budget only where it will pay off',
      'Avoid costly builds on processes that are not ready',
      'Give leadership a clear, defensible answer on where AI fits',
    ],
    scope: 'Up to 30 processes in one business area. Larger reviews can be quoted separately.',
    proof: {
      label: 'Proven in practice',
      text: 'A review of 250+ processes at a global biopharmaceutical company found the roughly 10 worth automating.',
      href: '/case-studies/biopharma-automation-readiness',
      linkLabel: 'Read the case study',
    },
    services: ['business-process-management', 'business-operations-analysis'],
    seoTitle: 'AI and Automation Readiness Assessment',
    seoDescription: 'A fixed-price, 3-week automation readiness assessment that scores up to 30 processes and shows which to automate now and which to fix first.',
    related: [
      { label: 'Is this process ready to automate? 6 questions to ask', href: '/journal/is-this-process-ready-to-automate' },
      { label: 'Process documentation for AI and automation readiness', href: '/journal/process-documentation-for-ai-and-automation' },
      { label: 'Free white paper: Is your process ready for AI and automation?', href: '/resources/ai-readiness-white-paper' },
    ],
    faqs: [
      { q: 'What makes a process ready to automate?', a: 'A process is ready when it is stable, runs often enough to pay back the build, follows clear rules, has reliable data, has manageable exceptions and has a clear owner. The review scores each candidate on those factors with the people who run the work.' },
      { q: 'What if a process is not ready?', a: 'It goes on the "fix first" list with the specific gaps to close, such as missing documentation, unclear ownership or poor data, so you know exactly what it would take to automate it later.' },
    ],
  },
  {
    slug: 'current-state-foundation-sprint',
    name: 'Current-State Foundation Sprint',
    bestFor: 'Getting the current state clear before a tool or transformation',
    tagline: 'Get a clear picture of how your business works today, before you choose tools or start a transformation.',
    duration: '4 weeks',
    days: 16,
    price: '$25,000',
    priceValue: 25000,
    effort: '10 to 12 hours',
    situation:
      'Tool selections and transformation programs stall when nobody can show how capabilities, processes, systems and people connect today. Teams end up arguing about the tool instead of the work, and new tools get configured around guesses.',
    steps: [
      { label: 'Week 1', text: 'Agree on scope and gather what already exists: org charts, process documents, application lists and strategy goals.' },
      { label: 'Week 2', text: 'Build the capability map and value streams with your subject matter experts.' },
      { label: 'Week 3', text: 'Model the key processes and RACI, and connect them to the capabilities and applications they rely on.' },
      { label: 'Week 4', text: 'Review gaps, overlaps and quick wins with leadership, and hand over the model.' },
    ],
    deliverables: [
      'Business capability map (to level 2) for one business unit',
      'Up to 5 value streams, connected to the capabilities they use',
      'Up to 8 key processes with a RACI for each',
      'Gaps, overlaps and quick wins, with recommended next steps',
    ],
    value: [
      'Make tool and investment decisions from facts, not assumptions',
      'Give every team the same picture of who does what',
      'Start any new tool with clean, ready-to-load content',
    ],
    scope: 'One business unit or division. Additional units can be added at a set price.',
    proof: {
      label: 'Proven in practice',
      text: 'Process standards and BPMN training at a financial services firm made processes consistent and easier to find.',
      href: '/case-studies/process-modeling-standards-financial-services',
      linkLabel: 'Read the case study',
    },
    services: ['enterprise-architecture', 'management-strategic-consulting', 'business-process-management'],
    seoTitle: 'Current-State Process and Capability Modeling',
    seoDescription: 'A fixed-price, 4-week sprint that models your capabilities, value streams, key processes and RACI before a tool selection or transformation.',
    related: [
      { label: 'Current-state process modeling: why a clear picture of today lets you change fast', href: '/journal/current-state-process-modeling' },
      { label: 'End-to-end process modeling: see the whole picture', href: '/journal/what-giraffes-teach-us-about-process-mapping' },
      { label: 'BPMN process standards case study', href: '/case-studies/process-modeling-standards-financial-services' },
    ],
    faqs: [
      { q: 'Why model the current state before choosing a tool?', a: 'A tool gets configured around whatever picture of the business you give it. Starting from a shared, accurate model of capabilities, processes, systems and roles means decisions rest on facts and the new tool starts with clean content.' },
      { q: 'What is the difference between a process map and a process model?', a: 'A map shows the steps. A model also connects each process to the capabilities, applications, data and people it depends on, so you can see what a change will touch before you make it.' },
    ],
  },
  {
    slug: 'service-desk-consolidation-assessment',
    name: 'Service Desk Consolidation Assessment',
    bestFor: 'Shared service desks running many versions of the same process',
    tagline: 'Find out how many of your support processes can become one, and what it will take to get there.',
    duration: '3 weeks',
    days: 10,
    price: '$16,000',
    priceValue: 16000,
    effort: '6 to 8 hours',
    situation:
      'Shared service desks supporting several clients, sites or teams drift into many versions of the same process. Agents keep separate procedures, issues get handled differently depending on who called, and service levels cannot be compared.',
    steps: [
      { label: 'Week 1', text: 'Inventory every process variant and pull 3 to 6 months of ticket data as a baseline.' },
      { label: 'Week 2', text: 'Model the variants side by side with the people who run them, and label every step Value Add, Business Value Add or Non-Value Add.' },
      { label: 'Week 3', text: 'Design the target set of standard processes and a phased rollout plan.' },
    ],
    deliverables: [
      'Baseline of volumes, resolution times and service levels by variant',
      'Side-by-side comparison of up to 10 process variants',
      'Non-Value Add steps to remove, with the estimated effort saved',
      'Target standard processes and a phased rollout plan',
    ],
    value: [
      'Faster incident resolution with one way of working',
      'Train agents once instead of on every variation',
      'Consistent, comparable service levels and a lower cost to serve',
    ],
    scope: 'Up to 10 process variants across IT, facilities, HR or customer support desks.',
    proof: {
      label: 'Proven in practice',
      text: 'A global call center consolidated 24+ help desk processes into 2 to 3.',
      href: '/case-studies/help-desk-process-consolidation',
      linkLabel: 'Read the case study',
    },
    services: ['business-operations-analysis', 'business-process-management'],
    seoTitle: 'Service Desk Process Consolidation Assessment',
    seoDescription: 'A fixed-price, 3-week assessment that compares up to 10 service desk process variants and designs one standard way of working.',
    related: [
      { label: 'Free checklist: Service desk process consolidation', href: '/resources/service-desk-consolidation-checklist' },
      { label: 'Help desk process consolidation case study', href: '/case-studies/help-desk-process-consolidation' },
    ],
    faqs: [
      { q: 'Which service desks is this for?', a: 'Any shared desk running several versions of the same process: IT service desks supporting multiple clients or sites, facilities help desks, HR service centers and customer support teams.' },
      { q: 'Do we need ticket data?', a: 'Three to six months of ticket data gives the baseline for volumes, resolution times and service levels by variant. If data is limited, we work from what you have and note the gaps.' },
    ],
  },
  {
    slug: 'application-rationalization-assessment',
    name: 'Application Rationalization Assessment',
    bestFor: 'Cutting overlapping application spend',
    tagline: 'See which applications to keep, invest in, migrate or retire, based on the business capabilities they support.',
    duration: '4 weeks',
    days: 15,
    price: '$24,000',
    priceValue: 24000,
    effort: '8 to 10 hours',
    situation:
      'Application portfolios grow through projects, mergers and one-off purchases until nobody is sure what each system does or whether it is worth the cost. Without a clear view, budgets keep funding overlap while strategic work waits.',
    steps: [
      { label: 'Week 1', text: 'Gather your application inventory, costs and owners from the systems and spreadsheets you already have.' },
      { label: 'Week 2', text: 'Connect each application to the business capabilities it supports, and find overlaps.' },
      { label: 'Week 3', text: 'Score each application on business value and technical fit with its owners.' },
      { label: 'Week 4', text: 'Recommend a disposition for each application and the savings opportunities, then present to leadership.' },
    ],
    deliverables: [
      'Application inventory for up to 150 applications, mapped to capabilities',
      'Business value and technical fit scores for each application',
      'Recommended disposition: tolerate, invest, migrate or eliminate',
      'Prioritized savings opportunities and a leadership readout',
    ],
    value: [
      'Cut spend on duplicate and low-value applications',
      'Free budget for the work that moves your strategy',
      'Simplify the landscape before a merger, migration or tool change',
    ],
    scope: 'Up to 150 applications. Larger portfolios can be quoted separately.',
    proof: {
      label: 'Experience behind it',
      text: 'Based on application portfolio and merger work Alan has led for clients over more than 20 years.',
      href: '/case-studies',
      linkLabel: 'See our case studies',
    },
    services: ['enterprise-architecture', 'management-strategic-consulting'],
    seoTitle: 'Application Rationalization Assessment',
    seoDescription: 'A fixed-price, 4-week application rationalization assessment for up to 150 applications, mapped to capabilities with a disposition for each.',
    related: [
      { label: 'What does an application rationalization assessment cost?', href: '/journal/application-rationalization-assessment-cost' },
      { label: '5 EA reports for application rationalization and M&A', href: '/journal/high-value-reports-for-rationalization-and-ma' },
    ],
    faqs: [
      { q: 'What does each disposition mean?', a: 'Tolerate keeps an application as it is, invest puts more into it, migrate moves its users and data to another application, and eliminate retires it. Each recommendation comes with the business value and technical fit scores behind it.' },
      { q: 'Do we need a clean application inventory to start?', a: 'No. We start from the systems and spreadsheets you already have and build the inventory, costs and owners as part of the first week.' },
    ],
  },
];

// Timing offers. Each one disappears from the site after its date; the site
// rebuilds on the 1st of every month (see .github/workflows/deploy.yml).
const offers = [
  { label: 'Use this year’s budget', text: 'Sign by December 31, 2026 and the work can start in January.', until: '2027-01-01T05:00:00Z' },
  { label: 'Limited Q1 starts', text: 'We are taking on three starter engagements beginning in Q1 2027.', until: '2027-04-01T04:00:00Z' },
];

export const activeOffers = () => offers.filter((o) => Date.now() < new Date(o.until).getTime());

export const starterPage = {
  href: '/services/starter-engagements',
  pdf: '/downloads/starter-engagements/GlobeArc-Corp-Starter-Engagements.pdf',
  meta: {
    title: 'Fixed-Price Process and EA Consulting Packages',
    description:
      'Four fixed-price, 3 to 4 week engagements: automation readiness review, current-state process modeling, service desk consolidation and application rationalization.',
  },
  hero: {
    lines: ['Starter', 'engagements.'],
    intro:
      'Each starter engagement is a fixed-scope, fixed-price piece of work from GlobeArc Corp. We start by understanding how your work really gets done, then deliver a specific, usable result in three to four weeks, so you can see the value before committing to anything larger.',
  },
  howTitle: 'How every starter engagement works',
  how: [
    { title: 'Fixed scope and price', body: 'You know the cost and the deliverables up front. 50% at the start, 50% on delivery.' },
    { title: 'Built with your people', body: 'We work alongside the people who do the work, using the information you already have. Your team’s time is listed for each engagement.' },
    {
      title: 'A GlobeArc workspace included',
      body: 'The work is built in a GlobeArc workspace at no extra cost, so you can see how everything connects. Keeping it afterward is optional, through a separate subscription with GlobeArc Software Corp. Everything also exports to Excel and BPMN, so the results are yours either way.',
    },
    { title: 'On-site or remote', body: 'On-site sessions across central Virginia are included. Travel elsewhere is billed at cost, with your approval.' },
  ],
  labels: {
    duration: 'Duration',
    price: 'Fixed price',
    effort: 'Your team’s time',
    situation: 'The situation',
    steps: 'What we do',
    deliverables: 'What you get',
    value: 'The value',
    scope: 'Scope',
    details: 'See the details',
    cta: 'Talk about this engagement',
    timing: 'Timing',
    pdf: 'Download the overview (PDF)',
  },
  footnote:
    '* Duration is calendar time. Each engagement is 10 to 16 consulting days spread across that time, a mix of on-site sessions and remote work, not a full-time, on-site commitment. Prices valid through March 31, 2027. GlobeArc Corp (consulting) and GlobeArc Software Corp (software, globearcsoftware.com) are separate companies.',
  teaser: {
    eyebrow: 'Start small',
    title: 'Starter engagements.',
    body: 'Four fixed-scope, fixed-price engagements that deliver a usable result in three to four weeks, from $16,000.',
    button: 'See the starter engagements',
  },
  serviceLink: 'A good first step:',
};

export const starterFor = (serviceSlug: string) => starterPackages.filter((pk) => pk.services[0] === serviceSlug || pk.services.includes(serviceSlug));
