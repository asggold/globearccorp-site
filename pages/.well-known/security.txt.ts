import type { APIRoute } from 'astro';
import { site } from '@/data/site';

// Built on every deploy with an expiry about a year out. The deploy workflow
// also runs monthly on a schedule, so this file never goes stale (RFC 9116
// asks for an expiry less than a year ahead).
export const GET: APIRoute = () => {
  const expires = new Date(Date.now() + 360 * 24 * 60 * 60 * 1000);
  expires.setUTCHours(0, 0, 0, 0);
  const body = [
    'Contact: mailto:info@globearccorp.com',
    'Contact: tel:+1-804-241-9793',
    `Expires: ${expires.toISOString()}`,
    'Preferred-Languages: en',
    `Canonical: ${site.url}/.well-known/security.txt`,
    `Policy: ${site.url}/security/`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
