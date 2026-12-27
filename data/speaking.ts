import { founder, site } from '@/data/site';

export const speakingPage = {
  meta: {
    title: 'Speaking and Press: Alan Goldstein on BPM and AI',
    description:
      'Talks, webinars and press with Alan Goldstein, founder of GlobeArc Corp, on AI-assisted business process management, AI readiness and enterprise architecture.',
  },
  hero: {
    lines: ['Speaking', 'and press.'],
    intro:
      'Practical, practitioner-led sessions on business process management, enterprise architecture and putting AI to work inside real processes.',
  },
  labels: {
    upcoming: 'Upcoming',
    programs: 'Programs',
    press: 'In the press',
    topics: 'Speaking topics',
    bio: 'Speaker bio',
    downloadHeadshot: 'Download headshot',
    invite: 'Invite Alan to speak',
    read: 'Read the article',
    register: 'Register',
    registerSoon: 'Registration opening soon',
    // {host} is replaced with the talk's host.
    registerSoonNote: 'The registration link will be posted here as soon as {host} opens registration.',
    past: 'Past talks',
    watchRecording: 'Watch the recording',
    noUpcoming: 'No public talks are scheduled right now. New sessions will be listed here as they are confirmed.',
    linkedin: 'See the LinkedIn post',
  },
  image: '/images/photos/speaking-stage.jpg',
  imageAlt: 'Alan Goldstein speaking with a microphone at a pitch event',
};

export interface Talk {
  title: string;
  host: string;
  hostUrl?: string;
  format: string;
  date: string;
  startDate: string;
  description: string;
  link?: string;
  // Optional recording link, shown on the talk once it has moved to Past talks.
  recording?: string;
  // Optional picture shown beside the upcoming talk (replaces the default speaking photo).
  image?: string;
  imageAlt?: string;
}

// Every talk goes in this one list. A talk shows under Upcoming until a few hours after its
// startDate, then moves to Past talks on the next daily rebuild. Nothing needs to be moved by hand.
export const talks: Talk[] = [
  {
    title: 'AI-Assisted BPM: From Describing a Process to Proving the Value of Improving It',
    host: 'ABPMP International',
    hostUrl: 'https://www.abpmp.org',
    format: 'Webinar (Zoom, recorded)',
    date: 'Wednesday, January 20, 2027, 2:00 PM ET',
    startDate: '2027-01-20T14:00:00-05:00',
    description:
      'A practitioner session for ABPMP’s global membership on how AI is changing business process work: building a process model from a plain-language description, asking questions of your process data, comparing how the same process runs across regions, and simulating the target state to show whether an improvement is worth the time and money.',
    image: '/images/photos/abpmp-webinar-four-moves.jpg',
    imageAlt: 'Webinar slide: Four moves from description to decision. Describe, Ask, Compare and Prove.',
  },
];

export const programs = [
  {
    title: 'VCU da Vinci Center Shelfie Program',
    host: 'Virginia Commonwealth University',
    description:
      'Completed the program’s structured customer discovery and MVP testing, finishing with a pitch to judges and the Richmond innovation community at the final Pitch Day.',
    image: '/images/photos/shelfie-pitch-day.jpg',
    imageAlt: 'Alan Goldstein presenting at the VCU da Vinci Center Shelfie Pitch Day',
    link: '',
  },
];

export interface PressItem {
  outlet: string;
  title: string;
  date: string;
  link: string;
}

// Add published articles here. The section stays hidden until there is at least one.
export const press: PressItem[] = [];

export const topics = [
  {
    title: 'AI-assisted business process management',
    body: 'What changes when AI helps model, analyze and improve processes, and what still needs experienced people.',
  },
  {
    title: 'Is your process ready for AI and automation?',
    body: 'How to assess which processes are ready, which need work first, and how to sequence a realistic roadmap.',
  },
  {
    title: 'What breaks when an AI pilot goes live',
    body: 'The data, ownership, control and change issues that stall AI once it leaves the lab, and how to plan for them.',
  },
  {
    title: 'Connecting BPM and enterprise architecture',
    body: 'Why process and architecture teams get better results together, from capability maps to application decisions.',
  },
  {
    title: 'Risks and controls inside your processes',
    body: 'Mapping where risks occur in each process step and which controls cover them, before the next disruption.',
  },
];

export const bio = {
  name: founder.name,
  title: `Founder, ${site.name}`,
  image: '/images/photos/alan-headshot-corp.jpg',
  imageAlt: 'Headshot of Alan Goldstein',
  headshot: '/images/alan-goldstein-headshot.jpg',
  paragraphs: [
    'Alan Goldstein is the founder of GlobeArc Corp, an advisory firm in Richmond, Virginia, focused on business process management and enterprise architecture. He is also the founder and CEO of GlobeArc Software, a separate software company.',
    'Alan has spent about 25 years leading process improvement, enterprise architecture and automation work in financial services, defense, government, pharmaceuticals and manufacturing. Most recently, he helped a global biopharmaceutical company assess more than 250 processes for automation readiness. He holds Six Sigma Black Belt and ITIL certifications and is a graduate of Virginia Commonwealth University.',
  ],
  email: `mailto:${site.email}?subject=Speaking%20request`,
};
