# NexaFinds Global Deals Hub

A static, mobile-friendly product discovery and affiliate website hosted on GitHub Pages.

## Website
- Live site: https://sathsaramihaga.github.io/NexaFinds-Global-Deals-Hub/
- Repository: https://github.com/sathsaramihaga/NexaFinds-Global-Deals-Hub

## Technology
- HTML, CSS, Tailwind CSS and browser JavaScript
- Supabase Database, Auth and Storage
- Supabase Edge Functions for secure affiliate click tracking
- GitHub Pages hosting

No Node.js build process is required for the static website.

## Main pages
- Home, product catalogue, product details and featured deals
- Category landing pages and buying guides
- About, Contact, Privacy, Terms and Affiliate Disclosure
- Owner Studio for authorised product and site management

## Data and backend
- Active products are read from the Supabase `products` table.
- Product images are stored in the public `product-images` Storage bucket.
- Owner Studio manages product records through authenticated Supabase access.
- Affiliate clicks are recorded by the `track-affiliate-click` Edge Function. The public website does not receive direct write access to product click counters.
- Currency conversion rates are fetched separately from product prices.

## Important limitations before launch
- Product prices, ratings, coupons and availability are not automatically synchronized with retailer catalogues yet. Confirm details at the retailer before publishing and purchasing.
- Amazon Creators API and other retailer product APIs require separate approval and credentials.
- Contact form submissions are stored securely and can be reviewed in Owner Studio under Messages. Email notifications are not configured yet.
- Social profile links should be added only after the official account URLs are available.
- Supabase Auth leaked-password protection is currently disabled and should be enabled before launch.
- AdSense is not configured: no publisher ID or `ads.txt` is present, and all ad slots are disabled.
- Browser-based end-to-end testing is required before deploying the `pre-launch-fixes` branch to `main`.

## Deployment
The production site is served from the `main` branch through GitHub Pages. Current audit changes are staged on the `pre-launch-fixes` branch and should be reviewed and tested before merging into `main`.

## Supabase
Project reference: `olvxgccgrvimvxalgkpk`

Never commit Supabase secret keys, Amazon Creators API credentials, or other private credentials to this repository. Store server-side credentials in Supabase Edge Function secrets.
