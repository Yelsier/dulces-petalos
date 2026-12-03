<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project instructions

Read [README.md](README.md) before implementing changes. Follow its design system,
feature architecture, environment configuration, and validation conventions.
Update the README when changing those conventions or adding required setup.
Keep the Next.js-managed blocks above intact.

## Runtime and project structure

- Use Node.js 24 and Bun. Install dependencies with
  `bun install --frozen-lockfile` when needed. Keep the existing lockfiles
  consistent when changing dependencies.
- Organize product functionality under `features/products/` and new functionality
  under its corresponding feature. Reuse shared components, HTTP helpers, and
  utilities instead of introducing parallel implementations.
- Preserve the data flow documented in the README: `*.api.ts` wires the service
  to its repository; the service depends on the repository port; versioned
  repositories use registered endpoints and `lib/http/`; response schemas and
  adapters validate external data before returning application DTOs.
- Infer DTO types from their Valibot schemas. Validate at external boundaries and
  keep framework and transport concerns out of services and repository ports.
- Keep missing resources distinct from request or validation failures. Handle
  absent resources with `notFound()` and provide useful error states for failures.

## Server rendering and caching

- Load catalog and product data on the server. Reuse
  [product.queries.ts](features/products/product.queries.ts) for UI, metadata, and
  sitemap data so they share the same cached queries.
- Preserve the current Cache Components configuration and `use cache` /
  `cacheLife` pattern. The product cache currently uses `stale: 300`,
  `revalidate: 60`, and `expire: 3600`, in seconds. Read the installed Next.js
  documentation before choosing caching APIs or changing that behavior.
- Use Client Components for interactions such as search and image error handling;
  do not move existing server queries into the browser as part of a UI change.
- Keep the requested Suspense loading states. Match skeleton dimensions, spacing,
  and responsive grid geometry to the loaded content to avoid layout shifts.
  Check reloads while scrolled down and navigation back to the catalog.

## UI conventions

- Reuse the tokens in [app/globals.css](app/globals.css) for colors, spacing,
  typography, radii, borders, and shadows. Follow the established Nunito headings,
  DM Sans body text, and responsive storefront layout.
- Put user-facing Spanish copy in `literals/es.json` and access it through `t`
  from `@/literals`. Reuse existing price formatting and image alternative helpers.
- Use the shared `Button` and Next.js `Link` / `Image` components. Keep navigation
  as links and actions as buttons. Respect the user's established hover behavior:
  product cards stay still with a constant shadow; their image and arrow circle
  provide hover feedback.
- Add descriptive `title` attributes to new links, following the existing product
  and navigation links. Keep meaningful visible link text; `title` is supplementary
  and must not be the only accessible name.

## SEO requirements and checks

For new or changed public routes, product content, images, or metadata:

- Provide a relevant page title and description, a correct canonical URL, and
  appropriate Open Graph and Twitter metadata, including image alternatives.
  Follow the existing title template and product metadata helpers.
- Build absolute URLs with `lib/seo/site.ts` and `SITE_URL`. Local development uses
  `http://localhost:3000`; deployment must use the actual public origin. Encode
  product IDs in URLs and keep canonicals, social URLs, JSON-LD, and sitemap URLs
  consistent. Do not substitute the external API origin for the website origin.
- Render applicable JSON-LD on the server through
  [JsonLd](components/json-ld.tsx), which escapes unsafe script content. Reuse
  [product.seo.ts](features/products/product.seo.ts) for Product / Offer and
  BreadcrumbList data. Use real, visible product information; do not invent stock,
  reviews, ratings, price expiry dates, or modification dates.
- Keep `sitemap.xml` and `robots.txt` aligned with the public routes. Missing
  products and error states must not expose product structured data or indexable
  error content.
- Inspect the returned HTML of representative pages, including a product detail:
  verify title, description, canonical, social tags, image alternatives, and
  parseable JSON-LD with matching names, prices, currency, and breadcrumb URLs.
  Also check sitemap URLs, robots directives, and missing-resource `noindex` behavior.
- For caching or streaming changes, check production behavior after a build;
  development mode alone does not establish how cached HTML is served.

## Accessibility requirements and checks

For new or changed UI, check the affected experience against WCAG 2.1 AA:

- Use semantic landmarks and a logical heading hierarchy with a meaningful page
  `h1`. Associate form controls with labels and give icon-only controls accessible
  names. Announce loading, empty, result-count, and error states appropriately.
- Every image must have `alt`. Product photos use descriptive alternatives from
  `getProductImageAlt`; decorative icons keep `alt=""` and may be hidden from
  assistive technology. Do not fill decorative alternatives with SEO keywords.
- Verify keyboard navigation, activation, visible focus, and sensible focus order.
  Avoid keyboard traps and ensure essential information or actions are available
  without relying solely on hover, color, or animation.
- Check readable contrast: at least 4.5:1 for normal text and 3:1 for large text
  and essential UI boundaries or indicators. Respect reduced-motion preferences.
- Check narrow screens and 200% zoom for usable controls, readable text, and
  unintended horizontal scrolling. Skeleton shapes should be hidden from screen
  readers while a concise loading status remains accessible.
- Use existing Lighthouse or axe tooling when available for representative routes,
  and complement automated results with keyboard and responsive checks. Do not
  add a new audit framework just to perform a small change.

## Verification before completing work

- Run `bun run lint` and `bun run test` for code changes. Run `bun run build` for
  application, routing, metadata, dependency, or configuration changes. Add or
  update meaningful tests for changed logic, contracts, or security boundaries.
- Include the SEO and accessibility checks above whenever the affected scope
  requires them. Passing ESLint, TypeScript, unit tests, or a build alone does not
  establish that SEO and accessibility have been checked.
- For documentation-only changes, review the content, referenced paths, and
  `git diff --check`; application builds and browser audits are not required.
- Report checks actually performed, their results, and any remaining issues or
  checks that could not be run. Do not claim a browser or external audit passed
  when it was not performed.
