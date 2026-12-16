// Gated white paper. The signup form lives in the GlobeArc Corp MailerLite account
// (never the GlobeArc Software account). Set `live` to true once MailerLite has approved
// the account and authenticated globearccorp.com; that adds the page to search, the sitemap
// and the links around the site.

export const whitePaper = {
  live: true,
  slug: 'ai-readiness-white-paper',
  href: '/resources/ai-readiness-white-paper',
  checkEmailHref: '/resources/ai-readiness-white-paper/check-your-email',
  title: 'Is Your Process Ready for AI and Automation?',
  shortLabel: 'Free white paper: Is your process ready for AI?',
  cover: '/images/white-paper-ai-readiness-cover.jpg',
  coverAlt: 'Cover of the GlobeArc Corp white paper "Is Your Process Ready for AI and Automation?"',
  details: '9 pages · PDF · Free',
  callout: {
    eyebrow: 'Free white paper',
    body: 'Know which processes are ready for AI and automation before you spend, and put your budget where it will pay off.',
    button: 'Get the free white paper',
  },
  mailerlite: { account: '2854310', form: 'ngJzbf' },
  meta: {
    title: 'Free White Paper: Is Your Process Ready for AI and Automation?',
    description:
      'Free white paper from GlobeArc Corp: find out which processes are ready for AI and automation, what to fix first, and how to put your automation budget where it will pay off.',
  },
  hero: {
    lines: ['Is your process', 'ready for AI?'],
    intro:
      'A free, practical guide for the leaders who own processes and the leaders who decide what to automate. Know what is ready before you spend, fix what is not, and put your budget where it will pay off.',
  },
  gainsTitle: 'What you will gain',
  gains: [
    'Avoid automating broken or low-value processes, and the rework that follows',
    'See how a readiness review of 250+ processes at a global biopharmaceutical company found the 10 ready to automate first',
    'Score your own processes with a 10-question foundation checklist',
    'Decide what to automate first with a value, complexity and readiness scorecard',
    'Give IT and automation teams what they need before they start building',
  ],
  audienceTitle: 'Written for',
  audience: [
    'Process excellence and operations leaders who own the processes',
    'IT and automation leaders deciding what to automate',
  ],
  formTitle: 'Get your free copy',
  formNote:
    'After you submit, we will email you a link to confirm your address. Your copy arrives as soon as you click it.',
  fallback: 'Trouble seeing the form? Email info@globearccorp.com and we will send you a copy.',
  checkEmail: {
    meta: {
      title: 'Check Your Email',
      description: 'Confirm your email address to receive the GlobeArc Corp white paper.',
    },
    lines: ['Check your', 'email.'],
    intro:
      'We just sent you a confirmation link. Click it and your copy of the white paper will arrive in your inbox within a few minutes.',
    tipsTitle: 'Not seeing it?',
    tips: [
      'Check your spam, junk or promotions folder.',
      'Add alan@globearccorp.com to your contacts so future emails reach your inbox.',
      'Still nothing after 10 minutes? Email info@globearccorp.com and we will send it directly.',
    ],
    nextTitle: 'While you wait',
    next: [
      { label: 'See the results we have delivered', href: '/case-studies' },
      { label: 'Read the automation readiness case study', href: '/case-studies/biopharma-automation-readiness' },
      { label: 'Explore our consulting services', href: '/services' },
    ],
  },
};

// Second gated resource. Same GlobeArc Corp MailerLite account; its own form, hidden group
// ("Checklist: Service Desk Consolidation") and delivery automation.
export const serviceDeskChecklist = {
  live: true,
  slug: 'service-desk-consolidation-checklist',
  href: '/resources/service-desk-consolidation-checklist',
  checkEmailHref: '/resources/service-desk-consolidation-checklist/check-your-email',
  title: 'One Way of Working: The Service Desk Consolidation Checklist',
  shortLabel: 'Free checklist: Service desk consolidation',
  cover: '/images/checklist-service-desk-cover.jpg',
  coverAlt: 'Cover of the GlobeArc Corp checklist "One Way of Working: The Service Desk Consolidation Checklist"',
  details: '6 pages · PDF · Free',
  callout: {
    eyebrow: 'Free checklist',
    body: 'Turn many support processes into a few standard ones that resolve issues faster, train agents once and cost less to run.',
    button: 'Get the free checklist',
  },
  mailerlite: { account: '2854310', form: 'V3nsr4' },
  meta: {
    title: 'Free Checklist: Service Desk Process Consolidation',
    description:
      'Free checklist from GlobeArc Corp: five phases and 29 steps to consolidate service desk processes, cut non-value-add work and resolve issues faster with one way of working.',
  },
  hero: {
    lines: ['One way', 'of working.'],
    intro:
      'A free, practical checklist for any shared service desk: IT, facilities, HR or customer support. Turn the separate processes your clients, sites or teams each follow into a few standard ones that resolve issues faster and cost less to run.',
  },
  gainsTitle: 'What you will gain',
  gains: [
    'Resolve issues faster by separating restoring service from finding root cause',
    'Train agents once on a standard process instead of many variations',
    'Find and remove Non-Value Add steps with a simple Value Add, Business Value Add and Non-Value Add test',
    'Get consistent service levels and reporting across every client, site and team',
    'Follow five phases and 29 steps, then score your readiness to see where to focus next',
  ],
  audienceTitle: 'Written for',
  audience: [
    'Service desk, support center and shared services leaders',
    'Operations and process improvement leaders standardizing support work',
  ],
  formTitle: 'Get your free copy',
  formNote:
    'After you submit, we will email you a link to confirm your address. Your copy arrives as soon as you click it.',
  fallback: 'Trouble seeing the form? Email info@globearccorp.com and we will send you a copy.',
  checkEmail: {
    meta: {
      title: 'Check Your Email',
      description: 'Confirm your email address to receive the GlobeArc Corp service desk consolidation checklist.',
    },
    lines: ['Check your', 'email.'],
    intro:
      'We just sent you a confirmation link. Click it and your copy of the checklist will arrive in your inbox within a few minutes.',
    tipsTitle: 'Not seeing it?',
    tips: [
      'Check your spam, junk or promotions folder.',
      'Add alan@globearccorp.com to your contacts so future emails reach your inbox.',
      'Still nothing after 10 minutes? Email info@globearccorp.com and we will send it directly.',
    ],
    nextTitle: 'While you wait',
    next: [
      { label: 'Read the help desk consolidation case study', href: '/case-studies/help-desk-process-consolidation' },
      { label: 'See the results we have delivered', href: '/case-studies' },
      { label: 'Explore our consulting services', href: '/services' },
    ],
  },
};

export type GatedResource = typeof whitePaper;
