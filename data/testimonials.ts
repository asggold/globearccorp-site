// Excerpts from LinkedIn recommendations Alan received. Company and product names are replaced
// with general descriptions in [brackets], to match the rest of the site.
// Names are NOT shown on the site unless `nameApproved` is true. Set it to true only after that
// person has said it is fine to use their name.
export interface Quote {
  quote: string;
  role: string; // shown when the name is not approved, e.g. "Lead enterprise architect, client"
  name: string; // for reference; shown only when nameApproved is true
  nameApproved: boolean;
}

export const testimonials: Quote[] = [
  {
    quote:
      'We would not have achieved as much as we had without Alan’s ability to bring our needs and make them a reality.',
    role: 'Enterprise architect, client',
    name: 'John Larsen',
    nameApproved: false,
  },
  {
    quote:
      'He paved the way for others to get certified by working to bring a certification training program in house. This program not only [led] to numerous associates obtaining their certification, but also a host of improved processes. The fruit of his efforts are still being felt today.',
    role: 'Former colleague, major U.S. bank',
    name: 'Stephen Agee',
    nameApproved: false,
  },
  {
    quote:
      'His understanding of process fundamentals has helped us to create a set of standardized templates that will be used by divisions across the globe.',
    role: 'Client, global services company',
    name: 'Jason Adolf',
    nameApproved: false,
  },
  {
    quote:
      'Alan repeatedly exceeded customer expectations in his ability to provide them with the best solutions for where they were… and [set] them up for future growth and success.',
    role: 'Strategic enterprise architect, former colleague',
    name: 'Rick Nickerson',
    nameApproved: false,
  },
  {
    quote:
      'Alan is a trusted consultant who brought vision, leadership and confidence to his customers. Alan’s leadership was validated by consistent customer feedback commending him on his guidance.',
    role: 'Former manager',
    name: 'Mark Foster',
    nameApproved: false,
  },
  {
    quote:
      'His contributions have been instrumental in increasing productivity, improving performance, and aligning processes with organizational goals across various domains.',
    role: 'Business application architect, client',
    name: 'Tony Begum',
    nameApproved: false,
  },
  {
    quote: 'Alan’s contribution was key in helping us progress towards our goals.',
    role: 'Lead enterprise architect, client',
    name: 'Keith Lyall',
    nameApproved: false,
  },
  {
    quote:
      'He quickly understood how the processes work and managed to create the roadmap leading the group to improve the process.',
    role: 'Lean Six Sigma project team member, global workplace services provider',
    name: 'Roman Panak',
    nameApproved: false,
  },
];

export const testimonialsLabel = 'What clients and colleagues say';
export const testimonialsSource = 'Excerpts from LinkedIn recommendations.';
