# Gavixoo

Smart Technology. Simple Solutions.

A static Next.js, TypeScript and Tailwind CSS site: AI tools directory, software directory, guides, troubleshooting, blog and search. No database, paid API, plugin or domain is needed.

## Run it

Needs Node.js 20.9 or newer.

    npm ci
    npm run dev          # http://localhost:3000 (development)

    npm run build        # writes the finished site to /out
    npm run check        # checks links, anchors, images and metadata
    npm start            # preview /out at http://localhost:3000
    npm run typecheck

## Project layout

    app/          pages (one folder per route), sitemap, robots, search index
    components/   header, footer, cards, directory filters, article layout
    content/      AI tools, software, guides and blog posts (one Markdown file each)
    data/         settings.json and categories.json
    lib/          content loading and validation, search, SEO helpers
    public/       images, brand files, security and cache headers
    scripts/      local preview server and link checker
    .pages.yml    web editor configuration

## Deploy for free

### Cloudflare Pages (recommended)
1. Create a GitHub repository and push this folder.
2. In Cloudflare, open Workers & Pages, create a Pages project and connect the repository.
3. Build command: `npm run build`. Output directory: `out`. Environment variable: `NODE_VERSION` = `22`.
4. Put the address you are given into `siteUrl` in `data/settings.json`, then commit.

The free plan lists 500 builds a month and 20,000 files per site. Dashboard wording changes from time to time.

### Other hosts
Netlify and similar static hosts work with the same build command and output folder. Vercel also works, but its free Hobby plan is for non-commercial use only, so a site that earns money needs a paid plan there.

The site expects to live at the root of a domain (not in a sub-folder).

## Manage content

### In the browser (Pages CMS)
1. Push the project to GitHub.
2. Sign in at https://app.pagescms.org with GitHub and give it access to this repository only.
3. Add or edit tools, software, articles, categories and settings, then save. Each save is a commit, and your host rebuilds the site.

Pages CMS is a third-party service. Login is handled by GitHub, so this site contains no admin password or secret key. Turn on two-factor authentication for your GitHub account. Check the editor with one test edit before relying on it: `.pages.yml` has not been tried against the live service.

### By hand
Add a `.md` file in the right `content/` folder; copy an existing one. The file name becomes the address.

- `featured: true` puts a tool on the homepage (first six, A to Z) or a tutorial under Popular tutorials (newest three).
- `draft: true` hides an item.
- `demo: true` shows a "Demo content" label and leaves out Article structured data.
- AI tool pricing needs `pricing`, `pricingSource` and `pricingChecked`. Without them the page says "Not verified".
- The build stops with a clear message if a required field or category is wrong.

### Categories
Edit `data/categories.json`. If you use Pages CMS, update the matching dropdown list in `.pages.yml` too.

## Settings (`data/settings.json`)

| Key | Purpose |
| --- | --- |
| siteUrl | Public address, used for canonical links and the sitemap |
| allowIndexing | `false` hides the site from search engines and shows the preview bar |
| contactEmail | Shown in the footer and on Contact |
| contactFormEndpoint | Form service URL that accepts a POST (for example Formspree) |
| newsletterFormAction | Form URL from your email provider |
| newsletterEmailField | The field name that provider expects |
| googleSiteVerification | Search Console verification code |
| gaMeasurementId | Google Analytics ID |
| cloudflareAnalyticsToken | Cloudflare Web Analytics token |
| social | `[{"label": "YouTube", "url": "https://..."}]` |

These values are public. Never put a secret key in this file.

### Free and paid options for services
Contact forms and newsletters need an outside service. Form services and email providers commonly have free tiers with monthly limits, and paid plans above them. Read the current limits before choosing; nothing requires payment to run the site. An email address alone costs nothing extra to show.

## Before launch
1. Review and test every demo article on real hardware, then set `demo: false`.
2. Re-check prices and download links.
3. Add your contact details.
4. Have the Privacy Policy and Terms reviewed for your country. They are starting drafts, not legal advice.
5. If you enable Google Analytics, add a cookie consent notice where the law requires it (not included).
6. Set `siteUrl`, then `allowIndexing: true`, deploy, and submit `/sitemap.xml` in Google Search Console.

## Test results (29 December 2026, local build)
- 73 pages: no broken internal links, anchors or images; unique titles and descriptions.
- No horizontal overflow or console errors at 320, 390, 768, 1024, 1280 and 1440 px in Chrome.
- axe accessibility scan of 18 representative pages: one landmark issue found and fixed.
- Lighthouse on four pages with indexing enabled: performance 96 to 100; accessibility, best practices and SEO 100.

Lighthouse ran against a local server. Run it again on the live site. Firefox, Safari and physical devices were not tested.
