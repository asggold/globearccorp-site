// Client and colleague quotes (for example from LinkedIn recommendations).
// Add entries here and they appear on the Case Studies and Who We Help pages.
// Replace company names with general descriptions, e.g. "a global manufacturer".
export interface Quote {
  quote: string;
  name: string;
  title: string; // e.g. "Director of Process Excellence, a global biopharmaceutical company"
}

export const testimonials: Quote[] = [];

export const testimonialsLabel = 'What clients and colleagues say';
