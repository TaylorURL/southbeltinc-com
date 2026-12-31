# Southbelt Repair and Supply site

## Requests

- There is no backend. A request is a mailto link the browser builds: plant, pugmill and equipment quotes go to quotes@, rentals to rentals@, and parts, service and everything else to sales@. Also show the message on screen, for visitors with no mail client.
- The parts quote list lives in `localStorage`, shared by every open tab. Change it only through `QuoteContext`, which edits the stored list, so no tab writes over another's parts.

## Site facts

- Machines, specs, services, parts, brands, rentals, used equipment and the FAQ live in `src/constants/<domain>/`.
- Keep the spec tables in `src/constants/equipment/EquipmentSpecConstants.js` loading only on the detail page.
- Every figure must match what the company publishes. When the site and a brochure disagree, the brochure wins.
- `scripts/CrawlFileService.mjs` runs before each build. It imports those constants files and two `src/utils/` modules by path and writes the sitemap, `robots.txt`, `llms.txt`, the LocalBusiness JSON-LD and the nav into `index.html`. Moving one of them means updating its path there, and what they import must name its `.js` extension, because plain Node loads them.

## Indexing

- Indexing stays off until `VITE_SITE_INDEXABLE` is `true`: `robots.txt` blocks every crawler and every page carries `noindex, nofollow`.
- To go live on southbeltinc.com, set `VITE_SITE_INDEXABLE` and `VITE_SITE_URL` on Vercel, then redeploy.

## Commands

- Node 22.
- `npm install`
- `npm run dev` serves on port 5173.
- `npm run build` writes the crawl files, runs the Vite build, then inlines the whole stylesheet into the page so the first screen never waits on a CSS request.
