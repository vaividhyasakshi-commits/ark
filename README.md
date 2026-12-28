# RK Prime Estates – React website

Premium responsive green/gold redesign of the supplied ARK Realty Homes single-page website. The new website retains original property categories, Amrit Aarogyam and Amrit Plus project links, the strategic partner, contact details, and nearby landmarks. Original imagery is optimized locally as WebP; no stock property images are passed off as actual projects.

## Run locally (Windows PowerShell / VS Code)

Node.js 20.19+ or 22.12+ recommended.

```powershell
npm install
npm run dev
```

Open the URL displayed in the terminal (normally http://localhost:5173).

## Production build and hosting

Set your confirmed domain before building. Until confirmed, canonical URLs and sitemap are deliberately not created with made-up URLs.

```powershell
$env:SITE_URL="https://YOUR-ACTUAL-DOMAIN.com/"
npm run build
npm run preview
```

Upload the contents of `dist` to the website root on your hosting provider. For a subdirectory, set SITE_URL to the full public directory URL, including trailing slash. The included dist is a ready build without a canonical domain; rebuild before going live. Submit the generated sitemap.xml in Google Search Console after deployment.

## Enquiries and content configuration

- `src/data.js`: contact details, property types, projects, and existing project/partner social URLs.
- `src/App.jsx`: visual sections and WhatsApp enquiry form. No server endpoint was supplied; the form opens WhatsApp with a prepared message. Visitor must click Send in WhatsApp.
- `src/styles.css`: colors, responsive layout, motion and local fonts.
- `index.html`: title, description, Open Graph defaults, and RealEstateAgent JSON-LD.
- The old career.html was not supplied. A concise careers email enquiry replaces the missing page.
- Property finder filters category cards and records the preferred location for enquiry; it is not a live inventory or listings database.
- Confirm activation of the updated email (info@rkprimeestate.com), phone, company history (since 2013), legal registration, exact address, project details and partnership with the owner before launch. No RERA number was provided, so no registration achievement or guaranteed return is claimed.
- Social URLs belong to the original projects/partner and are labeled accordingly, rather than represented as RK Prime Estates profiles.

## SEO implementation

The production build pre-renders React to HTML and hydrates on the client, allowing page text and links to be available without JavaScript. A descriptive title and meta description, one H1, semantic sections, useful image alt text, optimized local WebP files, lazy loading, mobile responsive images, local fonts, internal anchor links, OG metadata, real estate agency schema, robots.txt, and a domain-configurable canonical URL and sitemap are included.

Recommended search-intent clusters based on public search results, not paid keyword-volume or difficulty data:

- property in Haridwar / real estate in Haridwar
- real estate agents in Uttarakhand / property consultant Haridwar
- flats in Haridwar / apartments near Patanjali Yogpeeth
- 1, 2, 3 BHK apartments in Haridwar (Amrit Aarogyam)
- villas and residential plots in Haridwar
- commercial property in Uttarakhand / industrial plots in Uttarakhand
- Amrit Aarogyam Haridwar / Amrit Plus Uttarakhand

Keywords are integrated into headings, copy, metadata, descriptions and links naturally. No promise of ranking or keyword traffic. Google Search Console measurements require live domain access and ownership.

Research sources consulted December 28, 2026:
- Official project overview: https://amritaarogyam.com/overview.html
- Official project contact: https://www.amritaarogyam.com/contact-us.html
- Housing.com project context: https://housing.com/in/buy/projects/page/5066-amrit-aarogyam-by-eminent-infradevelopers-pvt-ltd-in-badheri-rajputan
- Search-language examples: https://www.magicbricks.com/property-for-sale-in-patanjali-haridwar-pppfs
- Search-language examples: https://www.squareyards.com/sale/property-for-sale-in-haridwar
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Google JavaScript SEO: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Google image SEO: https://developers.google.com/search/docs/appearance/google-images
- Google title links: https://developers.google.com/search/docs/appearance/title-link
- Google snippets: https://developers.google.com/search/docs/appearance/snippet

Site assets including uploaded logo and property photos are provided by the user. Fonts: DM Sans and Playfair Display, SIL Open Font License (included in public/licenses).
