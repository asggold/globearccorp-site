import { site } from '@/data/site';

export const SITE_NAME = site.name;
export const DEFAULT_TITLE = site.title;
export const DEFAULT_DESCRIPTION = site.description;
// Adds " | GlobeArc Corp" only when the whole title still fits in what Google shows (about 65 characters).
export const pageTitle = (name: string) => (name.length + site.name.length + 3 <= 65 ? `${name} | ${site.name}` : name);
