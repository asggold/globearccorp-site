import type { Moment } from '@/interface';

export const moments: Moment[] = [
  {
    client: 'Experience',
    label: 'years of experience',
    value: 25,
    suffix: '+',
    image: '/images/about-studio.jpg',
    alt: 'Hands sketching a process on paper around a table',
  },
  {
    client: 'Facilities services',
    label: 'processes merged into 3',
    value: 24,
    suffix: '+',
    image: '/images/step-connect.jpg',
    alt: 'Network cables connected in a server rack',
  },
  {
    client: 'Federal flight testing',
    label: 'award-winning projects',
    value: 2,
    image: '/images/gallery-corridor.jpg',
    alt: 'A long corridor of light and shadow',
  },
  {
    client: 'Global manufacturer',
    label: 'lines in one value stream',
    value: 3,
    image: '/images/story-halden.jpg',
    alt: 'A long, brightly lit warehouse aisle',
  },
];

export const briefPortrait = {
  image: '/images/gallery-window.jpg',
  alt: 'A laptop on a desk by a window at sunset',
};
