# Rustic Delicatessen

A static Next.js website for a neighbourhood deli. The gallery example uses a fictitious business.
Use Node 24 or later and npm.

```sh
npm ci
npm run dev
```

`npm run check` runs the tests, type check and production build. Run `npm start` to serve the static
export in `out/`.

## Edit the site

| Where | What to edit |
| --- | --- |
| `site.config.json` | `name` is the single public business name. Set `description`, `domain` and the IANA `timeZone` here. Keep the `jamstacks` object. |
| `content/business.ts` | Edit the homepage headline and introduction, public email and phone, map address, opening schedule and landmark note. Use local 24-hour hours, e.g. `Tu-Fr 09:00–18:00; Sa 08:30–17:30`. Leave closed days out and use a blank schedule to hide hours. |
| `components/deli-details.tsx` | Edit the address visitors see alongside the map address in `content/business.ts`. Clear `mapAddress` to hide address and map sections. The portal setup updates both addresses and clears the sample landmark when the address changes. |
| `content/counter.ts` | Set `available: false` for a cut that's temporarily gone. Its ticket and links remain available to browse, and **In counter today** excludes it. Set `featured` to put a cut on the Home rail. Edit prices in GBP per 100g and update origin, tasting notes, allergens and milk information as the range changes. |
| `content/platters.ts` | Edit `priceGbp` per board, `leadTimeHours`, serving range, board shape, inclusions and allergens. The featured cheese and meat IDs link to the counter ledger. A vegetarian board uses vegetarian cheeses and an empty meat list. |
| `content/specials.ts` | Update `weekLabel` and `weeklySpecials` as the chalkboard changes. Set `featuredOnHome` for the items to show on Home. Set each window, unit, price, allergens and availability. The same file owns `deliveryRhythm` and `larderPairings`. |
| `app/counter/page.tsx`, `app/platters/page.tsx`, `app/specials/page.tsx`, `app/contact/page.tsx`, `app/not-found.tsx` | Route headings, editorial copy, calls to action and the Contact message checklist. Shared public labels and notices live in `content/labels.ts` and `content/business.ts`. |
| `app/tailwind.input.css`, `components/engraving.tsx` | Paper and slate palettes, theme mappings, print styles and original SVG engravings. Fraunces, Karla and IBM Plex Mono are self-hosted through Fontsource under SIL OFL 1.1. The notices ship in [public/licenses](public/licenses). |

Keep collection IDs unique, stable and URL-safe. Update any platter references if you retire a cut.
For example, change the Westcombe cheddar's `available` field, then visit `/counter/`.
The ticket should read **Currently unavailable** and disappear when **In counter today** is selected.
Run `npm run check` after editing content.

## Contact and configuration

The public email is always visible. Without a public Jamstacks site ID, Contact gives visitors an
email action. With a site ID, Contact loads the hosted support form. The hosted service supplies the
name, email and message fields. The team confirms collection by reply. Use only public values in
`site.config.json` and `.env.local`.

| Environment variable | Public build-time value |
| --- | --- |
| `JAMSTACKS_SITE` | Jamstacks website ID. Blank retains the file default. |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | Asset CDN origin and optional path. |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname overriding the configured domain. |
| `SITE_TIME_ZONE` | IANA time zone overriding the configured zone. |
| `PAGES_BASE_PATH` | Pages project path such as `/preview`. |
| `PAGES_BASE_URL` | Pages origin and path for canonical URLs. |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost opt-in for local verification. |

```sh
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

The Pages workflow uses GitHub Actions, including the Jamstacks `provisioning_id` dispatch input.
Run schema, link and form checks on the static export before publishing. For an Actions deployment,
manage the custom domain in GitHub Pages settings. The workflow can set it using the operator's
`PAGES_ADMIN_TOKEN`. DNS and HTTPS are configured separately. If the host uses a Content Security
Policy, allow the theme bootstrap, the Google Maps iframe, and the configured form CDN and API origins.

`jamstacks/` holds source-gallery metadata and screenshots. It can be removed from a customer site
without affecting the build, tests or GitHub Pages.
