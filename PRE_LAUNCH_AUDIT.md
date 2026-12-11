# NexaFinds Global Deals Hub — Pre-launch Audit

Audit branch: `pre-launch-fixes`  
Production branch: `main`  
Live site: https://sathsaramihaga.github.io/NexaFinds-Global-Deals-Hub/

## Status

The audit fixes are staged on `pre-launch-fixes`. They have **not** been merged into `main` or published to the live site. Supabase database migrations and Edge Functions described below are deployed to the connected Supabase project.

## Completed fixes

### Product catalogue and details
- Preserved the existing Trendy Queen product record.
- Corrected product-detail lookup so an invalid product ID no longer falls back to a different product.
- Added loading, unavailable and not-found states to product detail.
- Added product-specific canonical, Open Graph URL/title and description metadata.
- Hardened retailer URLs to HTTP/HTTPS.
- Corrected unknown-price handling in filters, sorting, discount calculation and crossed-out price display.
- Corrected retailer labels so non-Amazon products are not described as Amazon products.
- Kept size, colour, features and extra retailer offers mapped from Supabase.
- Added product form validation for affiliate URL, prices, rating, review count and extra-offer prices.

### Images and Owner Studio
- Added image preview for saved URLs and uploaded images.
- Added upload validation for JPG, PNG and WebP, with a 5 MB limit.
- Added clearer upload errors and loading state.
- Preserved image preview when editing a product.
- Fixed extra-offer JSON mapping so editing a product does not silently discard extra offers.
- Fixed JSONB settings double-encoding in Owner Studio.
- Pinned the Owner Studio Supabase JavaScript CDN dependency to v2.120.0.
- Added shared affiliate click totals to the Owner Studio product list.
- Preserved live click totals when a product is edited, and kept click events from changing the product content-update timestamp.

### Affiliate click tracking
- Added `affiliate_click_events` with RLS enabled.
- Added a private atomic counter function for product click totals.
- Deployed `track-affiliate-click` Edge Function (active, version 2).
- Added a per-visitor rate limit.
- The public browser does not receive direct write permission to click events or product counters.

### Contact form
- Connected the form to `submit-contact-message` Edge Function (active, version 2).
- Added server-side field validation, a honeypot and a per-visitor rate limit.
- Added private `contact_messages` storage with role-based Owner Studio access.
- Added a Messages tab to Owner Studio; Owner/Admin can mark messages as read.
- Corrected the sponsorship call-to-action so it links to the public inquiry form instead of a non-existent Ad Slots panel.
- Updated the Privacy Policy and added a Privacy Policy link beside the form.
- **Email notifications are not configured**; messages are reviewed in Owner Studio.

### Marketplace search
- Added a dedicated `marketplace-search.html` page with outbound search links for Amazon, eBay, AliExpress and Walmart.
- Changed the shared desktop and mobile header search to open the marketplace search page instead of incorrectly sending users to the local product catalogue.
- Amazon search URLs include the configured Associates tag (fallback: `nexafindsglob-20`).
- eBay, AliExpress and Walmart currently use ordinary outbound search links; affiliate tracking is not configured for those retailers.
- The retailer's own website displays the live search listings. NexaFinds does not yet fetch or embed retailer search results; API-powered on-site results remain dependent on approved retailer API access.

### Content accuracy and navigation
- Removed the fake deal countdown and unsupported “updated daily” / “verified coupon” claims.
- Added empty and loading states to the Deals page.
- Removed placeholder social links that pointed to `#`.
- Updated About and Privacy copy to reflect manually maintained retailer information and actual data handling.
- Added Amazon search links to all 25 category cards using the configured Associates tag.
- Updated README with current architecture and remaining limitations.

### SEO and catalogue resilience
- Product-detail canonical and Open Graph metadata are product-specific.
- Added catalogue loading/error state so pages do not briefly show false “no products” or “product not found” messages while Supabase is loading.
- Checked all 38 sitemap URLs against repository files; no missing paths were found.
- JavaScript syntax checks passed for 11 key HTML/JS files, including extracted inline scripts. The checks were rerun after the latest Owner Studio and Contact page fixes.
- Checked 11 key pages/scripts; no empty `href="#"` or `javascript:void(0)` placeholders were found.
- Pinned Supabase JS to v2.120.0 in browser and Edge Function source.

## Database and security verification

- Existing Trendy Queen row remains active and unchanged: price USD 12.98, original price USD 19.99, rating 4.30, 4,879 reviews, click total 0.
- Anonymous role cannot read or insert affiliate click events.
- Anonymous role cannot read or insert contact messages.
- Anonymous role cannot execute the click-counter function.
- Owner Studio role policies control access to contact messages.
- Supabase security/performance/health checks completed.
- Recent Supabase API logs show successful HTTP 200 reads for products, categories, currencies, ads and site settings; no 4xx/5xx Edge API requests were present in the inspected log window. This does not replace browser form and click testing.
- Remaining security warning: **Leaked Password Protection is disabled** in Supabase Auth.
- Some indexes are currently reported unused because the site has little/no traffic yet; review after real usage rather than removing them prematurely.

## Remaining launch blockers

1. **Live browser testing:** no real browser-based end-to-end test has been run in this audit environment. Test Owner Studio login, product add/edit/delete, image upload, product display, affiliate navigation, contact submission and message review before merging.
2. **Automatic retailer price/availability sync:** not connected. Product prices, ratings, coupon codes and stock are manually maintained. Currency conversion is separate. Amazon Creators API requires account eligibility and credentials; eBay, AliExpress and Walmart need their own approved APIs/affiliate tracking.
3. **Amazon API access:** not confirmed. Do not place API secrets in GitHub or chat; configure them as server-side Supabase Edge Function secrets after access is approved.
4. **Supabase Auth:** enable leaked-password protection in Authentication settings.
5. **AdSense:** publisher ID is empty, all ad slots are disabled and no `ads.txt` exists. Configure only after AdSense approval and publisher ID are available.
6. **Contact email notifications:** messages are saved in Owner Studio, but automatic email notifications are not configured.
7. **Social profiles:** official profile URLs have not been supplied; placeholder links were removed.
8. **Image verification:** storage policies and code were inspected, but a real browser upload and external Amazon image load were not verified.
9. **Price freshness:** confirm retailer prices and delivery details before publishing each listing; the website cannot promise live accuracy until approved APIs are connected.

## Deployment rule

Do not merge `pre-launch-fixes` into `main` until the remaining browser checks and launch blockers have been reviewed. The live site remains on `main`.
