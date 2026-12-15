// Online booking through Cal.com (the free plan).
// Cal.com checks all of Alan's calendars, creates a Google Meet link for each booking,
// sends the confirmation with alan@globearccorp.com as the reply-to, and the booking page
// then sends the visitor to the confirmation page below.
//
// live: true sends the main buttons to the booking page (set Dec 10, 2026 after testing).
// Set it to false to send them back to the Request Consultation form.
export const booking = {
  live: true,
  username: 'globearccorp',
  href: '/book-a-call',
  confirmedHref: '/book-a-call/confirmed',
  calOrigin: 'https://app.cal.com',
  // Cal.com's own booking pages, for the backup link and for AI agents and search engines.
  publicOrigin: 'https://cal.com',
  events: [
    {
      id: 'intro',
      slug: 'intro-call',
      length: '30 minutes',
      title: 'Intro call',
      description:
        'Walk through what you want to improve and how the work gets done today. You leave with a clear view of where cost, time or risk can come out, and whether a starter engagement fits.',
    },
    {
      id: 'working',
      slug: 'working-session',
      length: '60 minutes',
      title: 'Working session',
      description:
        'Dig into one process, system or decision in detail. Bring a process map, an application list or a problem you are working through, and we work on it together.',
    },
  ],
  page: {
    meta: {
      title: 'Book a call',
      description:
        'Book a 30-minute intro call or a 60-minute working session with GlobeArc Corp about business process management, enterprise architecture or operations analysis.',
    },
    hero: {
      lines: ['Pick a time.'],
      intro:
        'Choose a time that works for you. Every conversation starts with how the work really gets done today, then turns to where your organization can lower cost, move faster or reduce risk.',
    },
    chooseLabel: 'Choose a meeting',
    expectTitle: 'What to expect',
    expect: [
      'Times show in your own time zone.',
      'You get a confirmation email with a Google Meet link right away.',
      'Need to change the time? Use the link in that email.',
    ],
    fallback: 'Prefer to send a message instead?',
    fallbackLink: { label: 'Use the contact form', href: '/request-consultation' },
    loading: 'Loading available times…',
    calendarFallback: 'Trouble seeing the calendar?',
    calendarFallbackLink: 'Open it in a new tab',
    noScript: 'The calendar needs JavaScript. You can book directly instead:',
    noScriptEmail: 'Or email',
  },
  confirmed: {
    meta: {
      title: 'Your call is booked',
      description: 'Your meeting with GlobeArc Corp is booked.',
    },
    lines: ['You’re', 'booked.'],
    intro:
      'Thanks for setting up time. A confirmation with your Google Meet link is on its way to your inbox, and the meeting is ready to add to your calendar.',
    prepTitle: 'To get the most from the call',
    prep: [
      'Look for the confirmation email from Cal.com, sent on behalf of Alan Goldstein. Check your spam folder if it has not arrived in a few minutes.',
      'Reply to that email with anything that helps us prepare, such as a process map, an application list or the decision you are facing.',
      'Think about what a good outcome looks like: lower cost, faster results, less risk or better decisions.',
    ],
    nextTitle: 'While you wait',
    next: [
      { label: 'See the fixed-price starter engagements', href: '/services/starter-engagements' },
      { label: 'Read the latest from the journal', href: '/journal' },
      { label: 'Get the free service desk consolidation checklist', href: '/resources/service-desk-consolidation-checklist' },
    ],
  },
};
