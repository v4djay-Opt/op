# Local verification and release sequence

## Before deployment

- Record the working-tree revision and build source. Verify Node 22 compatibility and the existing custom server command. Confirm the build output includes all five dedicated services, seven industries, and the real estate campaign.
- Inspect HTTP status, final URL, rendered title, meta description, robots directive, OG image, canonical and H1 for every marketing template. Request each OG asset directly. Compare sitemap URLs with self-canonical, indexable 200 routes, and parse robots and JSON-LD.
- Confirm the historical ecommerce path permanently redirects to the matching industry page in one hop and the test post returns 404. Verify empty and draft collection behavior. If approved posts are added later, check listing, static slug, sitemap, related content, homepage preview and mobile navigation.
- On desktop and mobile, verify course of enquiry from campaign CTA to backend-confirmed success in a test environment. Verify invalid form response, repeated submissions, keyboard focus, WhatsApp/phone CTAs, attribution and inactive tags when IDs are empty. Use test accounts and credentials appropriate to each integration.
- Capture a mobile performance baseline on the production-mode build and confirm asset dimensions, caching and absence of broken image requests. Keep the existing Hostinger and Passenger setup.

## Release and rollback

- Before deployment, obtain owner sign-off, preserve the previous working release and capture endpoint and redirect baselines. Record active environment variable names and where they are managed. Keep values out of the release paperwork.
- Deploy the owner-approved build to Hostinger using the existing Passenger configuration, Node 22 and server.js. Restart through the configured Passenger restart mechanism. Check first response, static assets, error logs and campaign flow immediately.
- If key routes fail, redirects loop or campaign leads stop, restore the previous build and relevant configuration together and restart Passenger. Repeat the public smoke tests before reopening the release.
- Verify live apex HTTPS, redirect behavior, sitemap, robots, key canonicals and structured data. Submit the production sitemap to the confirmed Search Console property and inspect core routes. Recheck indexing, crawl errors and lead events after Google processes changes. Use production PageSpeed and Search Console data for actual field metrics when available.
