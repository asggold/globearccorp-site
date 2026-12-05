# GlobeArc Corp website

The website for GlobeArc Corp (www.globearccorp.com), built with Astro on the MIT-licensed
[Kairo Astro template](https://github.com/Pixels71/kairo-astro) by Pixels71.

## Where the content lives

| What | File |
| --- | --- |
| Company name, contact details, main buttons | `data/site.ts` |
| Home page text (hero, how we work) | `data/home.ts`, `data/hero.ts` |
| Service pages and advisory engagement types | `data/services.ts` |
| Homepage and timeline photos (with credits) | `assets/images/photos/` |
| About page text and career timeline | `data/pages.ts`, `data/about.ts` |
| Journal articles | `data/journal/*.md` (one file per article; `order: 1` is shown first) |
| Journal cover images | `assets/images/journal/` (file name matches the article file name) |
| Menu and footer links | `data/navbar.ts`, `data/footer.ts` |
| Colors | `styles/variables.css` |

To add an article, copy one of the files in `data/journal/`, change the text, set its `order`
(1 is the newest), and add a cover image with the same file name in `assets/images/journal/`.

## Running it locally

```bash
npm install
npm run dev        # http://localhost:4321
```

## Publishing

Every push to `main` builds and deploys the site to GitHub Pages
(`.github/workflows/deploy.yml`).

- **Preview mode (current):** without a `public/CNAME` file, the site builds for
  `https://asggold.github.io/globearccorp-site/` and tells search engines not to index it.
- **Live mode:** add a `public/CNAME` file containing `www.globearccorp.com` and the site builds for
  the custom domain, with search indexing and a sitemap.

## Legal pages

Privacy Policy, Terms of Service, Cookie Policy, Disclaimer and Security live in `data/legal/*.md` and are rendered by `pages/[legal].astro`. Edit the text and the `updated` date in each file. The footer links come from `legalLinks` in `data/footer.ts`. Security is intentionally left out of the footer and the sitemap; it is listed in `public/.well-known/security.txt`, whose `Expires` date should be renewed each year.

## IndexNow (Bing)

After each live deploy, the `indexnow` job in the deploy workflow sends the sitemap's page list to IndexNow so Bing picks up changes quickly. The key file in `public/` (a 32-character name ending in `.txt`) must stay in place. A failed submission never fails the deploy.
