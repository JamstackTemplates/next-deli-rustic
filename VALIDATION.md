# Local verification

- `npm run check` passed with 30 tests, route type generation and the production static export. It
  also passed with the entire gallery folder temporarily removed.
- Chromium review covered Home, Counter, Platters, Specials, Contact and the 404 in both colour
  schemes at 1440px and 390px. A refinement pass corrected desktop navigation placement, improved
  contrast on the chalkboard availability stamps and enlarged/framed the platter diagrams.
- Chromium exercised the skip link, keyboard radio navigation, availability and dietary filters,
  theme switching, clipboard copy, no-JavaScript fallbacks, reduced motion and dark-mode printing.
  The map embed returned HTTP 200 when scrolled into view.
- Root and `/preview` exports verified public links, canonical URLs, social asset URLs and sitemap.
  The unconfigured Contact page showed the email action. With a fixture website ID, only Contact
  requested the bootstrap, once per document visit. Simulated request failure showed the email
  alternative. Both Contact navigation directions used full-document loads.
- Temporary test edits confirmed a 45-character wordmark, short and long hero headlines, and blank
  phone/address at both widths. Changing the featured cheddar's availability updated the exported
  ticket and the live filter. The original demo settings were restored.
- Visible copy and identity spot checks found the expected single source locations. Prices, weights,
  hours, time zone and live filter counts use runtime or build-time formatting.
- Both gallery screenshot contract tests passed. The gallery JPEGs came from the exported site,
  and the 1200 × 630 PNG social preview contains only artwork.

Remote Pages publishing, a live Jamstacks form and enquiry delivery require separate verification.
