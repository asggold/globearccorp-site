import type { APIRoute } from 'astro';
import { capability } from '@/data/capability';
import { caseStudies } from '@/data/cases';
import { services } from '@/data/services';
import { founder, site, softwareSite } from '@/data/site';
import { starterPackages, starterPage } from '@/data/starter';
import { getPosts } from '@/utils/collections';

// /llms.txt: a plain-text summary of the site for AI assistants and AI search (llmstxt.org).
// Built from the same data as the pages, so it stays current on every deploy.
export const GET: APIRoute = async () => {
  const posts = (await getPosts()).sort((a, b) => a.data.order - b.data.order);
  const u = (path: string) => `${site.url}${path}`;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.name} is a consulting firm based near Richmond, Virginia that helps organizations model how their work runs today, connect each process to the applications, data and people behind it, and improve it. Services cover business process management and process modeling, automation and AI readiness, enterprise architecture and application rationalization, operations analysis, and Lean Six Sigma training. Clients are served remotely across the US and on site in Virginia.`,
    '',
    `Founder: ${founder.name}, about 25 years of process improvement and enterprise architecture work; ${founder.credentials.join(' and ')} certified. ${site.name} (consulting) and ${softwareSite.name} (${softwareSite.url}, software) are separate companies.`,
    '',
    '## Services',
    ...services.map((s) => `- [${s.title}](${u(`/services/${s.slug}`)}): ${s.metaDescription}`),
    '',
    '## Fixed-price starter engagements',
    ...starterPackages.map((p) => `- [${p.name}](${u(`${starterPage.href}/${p.slug}`)}): ${p.tagline} ${p.duration}, ${p.price}.`),
    '',
    '## Public sector and prime contractors',
    `- [Capability statement](${u('/capability-statement')}): NAICS ${capability.naics.map((n) => n.code).join(', ')}; NIGP ${capability.nigp.map((n) => n.code).join(', ')}; registered Virginia eVA vendor (${capability.companyData.find((d) => d.label === 'eVA Vendor Customer Code')?.value}). Open to prime contracts, subcontracting and teaming.`,
    '',
    '## Case studies',
    ...caseStudies.map((c) => `- [${c.metaTitle}](${u(`/case-studies/${c.slug}`)}): ${c.metaDescription}`),
    '',
    '## Articles',
    ...posts.map((p) => `- [${p.data.title}](${u(`/journal/${p.id}`)}): ${p.data.excerpt}`),
    '',
    '## Contact',
    `- [Book a call](${u('/book-a-call')})`,
    `- Email: ${site.email}`,
    `- Phone: ${site.phone.label}`,
    `- [About ${founder.name}](${u('/about')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
