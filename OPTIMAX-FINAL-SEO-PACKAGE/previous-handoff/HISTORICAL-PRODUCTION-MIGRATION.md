# Historical production and migration

Browser observations on 6 December 2026. The production snapshot predates the source report. The final production audit belongs after the updated release.

- The homepage title is “Optimax Studio — Digital Agency”. It has an apex self-canonical and a general agency description. The H1 is “We Build Digital Machines That Generate Revenue”. Homepage proof includes historical outcome claims and testimonials whose approval was not established here. Exclude these from new copy pending verification. https://optimaxstudio.com/
- Production navigation exposes Blog and Case Studies, and the homepage links to a post titled “test”. The case studies listing rendered with a heading in the browser. https://optimaxstudio.com/case-studies
- The production sitemap showed 24 entries, including Blog, Case Studies and the test post. The real estate campaign path was absent from that sitemap. A sitemap entry does not establish indexing. https://optimaxstudio.com/sitemap.xml
- Production robots showed crawl allowance for pages, /api exclusion, Host and an apex sitemap declaration. https://optimaxstudio.com/robots.txt
- The homepage industry card links to /industries/ecommerce, which displayed Page Not Found in the browser. The footer and sitemap use /industries/retail-ecommerce. Verify the HTTP response codes locally and after deployment. https://optimaxstudio.com/industries/ecommerce

| Source | Local outcome | Ship decision |
|---|---|---|
| 21 production sitemap URLs other than /blog, /case-studies and /blog/test | Same stable URL per local report | Preserve URL and apex canonical. Check every destination against the built sitemap. |
| /industries/ecommerce | /industries/retail-ecommerce | Fix any stale inbound internal link. Add a permanent one-hop redirect to the matching industry page. |
| /blog/test | No equivalent editorial content | Return a true 404 or explicit 410. Omit from sitemap and links. |
| /blog | 404 while the published collection is empty | Reuse the same URL once the first approved article is ready. Keep it out of navigation and sitemap during an empty period. |
| /case-studies | 404 while the published collection is empty | Reuse the same listing when evidence-backed cases are ready. Preserve any verified legacy detail URL only when there is an equivalent approved case. |
| /real-estate-website-development | New sitemap entry in the local report | Confirm 200, indexability, correct canonical, links from the industry hub and campaign enquiry functionality. |
| /services/seo | /services/search-engine-optimization | Retain the existing permanent redirect. Validate status and destination. |
| /[slug] WordPress catch-all, old CMS-only endpoints and /locations paths | Removed | Inventory exact legacy public URLs from GSC links, access logs and exports. Map genuine equivalents individually. For retired pages without equivalents return 404 or 410. Review the existing broad /studio redirect separately. |
| www and HTTP variants | HTTPS apex | Check single-hop behavior, original path and query retention, especially UTM and click IDs. |

Search returned no domain results in the available search tool. Index coverage, old public WordPress slugs and backlinks remain unverified. Before cutover, export Google Search Console performance and links, sitemap URLs and recent server request paths. Record the source, target, rationale, HTTP status and verification result per URL. Compare top linked and traffic-bearing paths before deploying. Avoid migrating private WordPress endpoints into application routes.
