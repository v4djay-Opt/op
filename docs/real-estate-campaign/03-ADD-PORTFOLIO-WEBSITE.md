# 03 — Add a Portfolio Website

The portfolio is driven by **one static file** — no database, no admin UI.

**Config:** `lib/data/real-estate-portfolio.ts`
**Screenshots:** `public/images/real-estate/portfolio/<slug>/`

## Add screenshots

```
public/images/real-estate/portfolio/<slug>/desktop.webp   required (~1200×900+)
public/images/real-estate/portfolio/<slug>/mobile.webp    optional (~400×800)
```

Export WebP at quality ~80 (aim < 300 KB). If you skip `mobile.webp`, remove the
`mobileImage` line — cards simply omit the phone mockup.

## Add the project entry

Copy an entry in `realEstatePortfolio` and edit it:

```ts
{
  id: "skyline-realty",                       // unique
  title: "Skyline Realty",
  slug: "skyline-realty",                     // matches the screenshot folder
  category: "broker",                          // see category ids below
  description: "Broker website with listings, filters and WhatsApp enquiries.",
  websiteUrl: "https://skylinerealty.in",      // "" hides the live-site button
  desktopImage: "/images/real-estate/portfolio/skyline-realty/desktop.webp",
  mobileImage: "/images/real-estate/portfolio/skyline-realty/mobile.webp",
  imageAlt: "Skyline Realty website homepage screenshot",
  projectType: "client-project",               // see types below
  attribution: "",
  featured: false,
  visible: true,
  sortOrder: 4,
}
```

## Field reference

| Field | Effect |
|---|---|
| `category` | one of `broker`, `channel-partner`, `builder-developer`, `project-landing`, `luxury`, `property-listing` — controls the filter tabs |
| `websiteUrl` | shown as the browser-chrome URL + opens "View Live Website" (new tab). Empty = concept only |
| `projectType` | `client-project` (no extra badge), `demo-project` → "Concept Design" badge, `team-previous-work` → "Team's Previous Work" badge |
| `featured` | `true` → "Featured" badge **and** sorts before non-featured |
| `visible` | `false` → entry kept in file but never rendered |
| `sortOrder` | ascending within featured / non-featured groups |

## Changing categories

Edit `PORTFOLIO_CATEGORIES` in the same file (id + label). The filter bar only
shows categories that actually contain visible projects.

## Display rules (already coded)

- Featured first, then `sortOrder`
- Initial 6 cards → "Load More Projects" reveals +6 (button hides when done)
- Filtering is instant, no reload
- If **zero** projects are `visible`, the whole section renders nothing

## Deploy changes

```
npm run build        # verify
npm start            # or your normal Hostinger deploy flow
```

No other files need editing.
