# Search and deployment

Production origin: **https://arymaheshwari.com**

- `/`: interactive 3D room, with an ordinary link to `/portfolio/`.
- `/portfolio/`: the same comic portfolio, pre-rendered into real HTML during the build, then hydrated by React. It works before JavaScript and without WebGL. The 3D bundle is not loaded on this route.
- Both pages have the exact title `Aryan Maheshwari`, useful descriptions, self-referencing canonical URLs, Open Graph/Twitter metadata, and consistent Person/WebSite/ProfilePage JSON-LD.
- `/robots.txt` permits crawling and points to `/sitemap.xml`. The sitemap lists the two real pages; fragment identifiers are not separate pages.
- `/favicon.svg` and PNG sizes use the original red peace-sign glove design. `/social-card.png` supplies the sharing preview.
- Real names, roles, projects, and professional profile links are visible in the portfolio. There are no hidden keyword lists, fake ratings, or crawler-specific content.
- WebP assets reduce transfer size. Source PNGs and obsolete model snapshots are omitted from deployment. Build checks enforce Cloudflare Pages' 25 MiB per-file limit.

## Cloudflare Pages

Keep the existing repository connection, production branch `main`, build command `npm run build`, and output directory `dist`. Node 22 is specified in `.node-version`. The existing custom-domain configuration should continue serving `arymaheshwari.com`.

`_redirects` consolidates the `www` hostname when it is attached to this Pages project. No new DNS, domain, or account permissions are required by this code change.

## After deployment

1. In [Google Search Console](https://search.google.com/search-console), select or verify the `arymaheshwari.com` property.
2. Submit `https://arymaheshwari.com/sitemap.xml`.
3. Inspect `/` and `/portfolio/` with URL Inspection and request indexing. Check the rendered HTML and canonical selection.
4. Ensure the real GitHub and LinkedIn profiles link back to the portfolio domain.

Search Console requires the domain owner's account. This repository does not include verification tokens, request indexing automatically, or claim that these account steps have been completed.

These changes improve crawlability and relevance for the user's name and software-engineering work. Search position and indexing time are determined by search engines; first place for a name or broad queries such as `Aryan` cannot be guaranteed.

References: [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search), [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/).
