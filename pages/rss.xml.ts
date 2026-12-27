import type { APIRoute } from 'astro';
import { journalPage } from '@/data/pages';
import { site } from '@/data/site';
import { getPosts, publishedOn } from '@/utils/collections';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Journal feed for feed readers and newsletters. Scheduled posts appear once they are live.
export const GET: APIRoute = async () => {
  const items = (await getPosts()).map((post) => {
    const url = `${site.url}/journal/${post.id}/`;
    const date = publishedOn(post);
    return `<item><title>${esc(post.data.title)}</title><link>${url}</link><guid>${url}</guid><description>${esc(post.data.excerpt)}</description><category>${esc(post.data.category)}</category>${date ? `<pubDate>${date.toUTCString()}</pubDate>` : ''}</item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(site.name)} Journal</title><link>${site.url}/journal/</link><atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/><description>${esc(journalPage.meta.description)}</description><language>en-us</language>
${items.join('\n')}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
