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
    'Learn why only about 10 of 250+ processes at a global biopharmaceutical company were ready to automate',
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
