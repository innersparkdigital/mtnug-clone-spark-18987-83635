# SEO architecture
- Derive public static route inventory and literal metadata from the TypeScript syntax tree in scripts/seo-routes.mjs; exclude private and redirect routes so the sitemap cannot advertise protected or duplicate pages.
- Generate raw HTML for every sitemap URL during the production build and fail on missing or duplicate metadata; React still owns the interactive experience.
- Use paginated, published-only CMS reads for blog prerendering and sitemap generation, and fail rather than silently shipping incomplete blog output.
- Sitemap modification dates may use editorial last_updated_at or publication timestamps only; never use generic record updates or generation dates.

# Hero media
- Keep hero video URLs in the shared `src/lib/heroVideos.ts` module using asset-pointer imports, so homepage and country/segment heroes use working hosted media rather than unavailable public-file URLs.

# Reach map
- Keep geographic outlines local in `src/assets/maps/worldPaths.ts` and render the reach section through the shared homepage layout; this avoids external map requests and keeps country pages consistent.
# Backend function access
- Scheduled functions authenticate with `_shared/cron-auth.ts` and are scheduled only through managed HTTP schedules; staff-only functions call `requireRole` from `_shared/authz.ts`, so no function relies on being unlisted.
- Public email functions send confirmations only to an address found by `_shared/recipient-binding.ts` in a just-saved form record, and internal notices only to our own inboxes; a new public form must save its record before requesting its email.
- Send email through the Resend connector gateway, not `api.resend.com`, because the stored key is a connector key.
- Build every CSV cell with `csvSafeCell` from `src/lib/csv.ts` so exports cannot carry spreadsheet formulas.
