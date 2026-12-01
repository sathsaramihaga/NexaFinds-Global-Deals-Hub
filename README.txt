# NexaFindsGlobal Deals Hub

Static multi-page affiliate product-discovery website. Built with HTML, CSS, Tailwind CSS CDN and vanilla JavaScript. No Node.js build step or server is required.

## Publish
1. Extract this ZIP while keeping the folder structure unchanged.
2. Replace the starter/demo product entries in `assets/js/data.js` with products you have checked against the retailer.
3. Open `manage.html` in your browser to configure the catalogue and ad settings. Owner Studio saves changes in that browser only.
4. In Owner Studio, export the updated `assets/js/data.js`, replace the file in this project, and upload/commit the entire project to your GitHub Pages repository.
5. Test every product link, image, mobile layout and legal link after publishing.

## Affiliate setup still required
- Amazon Associates: enter your approved tracking ID in Owner Studio > Global Settings. The site will append it to Amazon links. Do not use an ID until your account is approved.
- eBay Partner Network and AliExpress Portals: create affiliate links in each approved partner dashboard and paste the complete tracking URL into each product. These networks do not share one universal tracking ID format.
- Do not publish sample prices, ratings, coupon codes, reviews or claims as factual. The starter catalogue is illustrative and must be verified/replaced.

## Google AdSense
- Apply to AdSense and add/verify the site in the AdSense account.
- After approval, enter the real `ca-pub-...` publisher ID and each real ad unit slot ID in Owner Studio.
- Default display ads are disabled until real IDs are configured. Approval and ad serving are controlled by Google and are not guaranteed.
- Add the publisher's approved `ads.txt` record when Google provides it. No placeholder publisher record is included.

## Important limitations
- This is a static GitHub Pages site. Browser Local Storage is not a shared database. Owner Studio has no secure login and must not be treated as a protected admin panel.
- The contact form and newsletter form are not connected to a delivery service yet. Connect a form/email provider before inviting visitors to submit them.
- Currency conversion uses a public exchange-rate endpoint with cached/fallback rates. Converted values are estimates; retailer checkout currency and final totals take precedence.
- The privacy, terms and affiliate disclosure pages are starter templates. Review them for your business, add your real contact details, and obtain appropriate legal advice before launch.
- Search engines and AdSense approval depend on the live site, content quality, ownership verification, policies and external review. SEO metadata and sitemap are technical foundations, not a ranking or approval guarantee.
