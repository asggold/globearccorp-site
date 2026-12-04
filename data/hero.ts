import type { Moment } from '@/interface';

export const moments: Moment[] = [
  {
    client: 'Experience',
    label: 'years of experience',
    value: 25,
    suffix: '+',
    image: '/images/photos/hero-experience.jpg',
    alt: 'A consultant mapping a process on a wall of sticky notes',
  },
  {
    client: 'Facilities services',
    label: 'processes merged into 3',
    value: 24,
    suffix: '+',
    image: '/images/photos/hero-help-desk.jpg',
    alt: 'Help desk agents wearing headsets at their workstations',
  },
  {
    client: 'Federal flight testing',
    label: 'award-winning projects',
    value: 2,
    image: '/images/photos/hero-flight-test.jpg',
    alt: 'A two-seat fighter jet on the flight line',
  },
  {
    client: 'Global manufacturer',
    label: 'lines in one value stream',
    value: 3,
    image: '/images/photos/hero-manufacturing.jpg',
    alt: 'Workers on a factory assembly line',
  },
];

export const briefPortrait = {
  image: '/images/photos/timeline-2025.jpg',
  alt: 'The Richmond, Virginia skyline and James River at dusk',
};
