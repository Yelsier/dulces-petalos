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

Read [README.md](README.md) before implementing changes. Treat it as the reference
for setup, architecture, design conventions, and available checks. Keep implementation
details there rather than duplicating them here, and update it when conventions change.
Preserve the Next.js-managed blocks above.

## Architecture and reuse

- Organize code by feature and follow the existing layers and dependency direction.
  Keep application logic independent of UI frameworks and transport details.
- Look for existing components in `components/` and the relevant feature folders
  before creating new ones. Reuse or extend shared components, helpers, utilities,
  and data contracts instead of duplicating their responsibilities.
- Validate external data at boundaries and derive types from canonical contracts.
  Distinguish missing resources from request and validation failures.
- Follow the existing server/client separation, data access, caching, and revalidation
  patterns. Share queries between consumers rather than adding redundant requests.

## UI conventions

- Follow the established design system, responsive patterns, and user preferences.
  Reuse design tokens, localization, and formatting utilities.
- Use semantic elements appropriate to each interaction. Provide meaningful link
  text and descriptive link titles; titles supplement accessible names.
- Handle loading, empty, missing-resource, and error states consistently. Reserve
  space for loading placeholders to avoid layout and scroll jumps.

## SEO

For changes affecting public pages, content, or metadata:

- Maintain relevant titles, descriptions, canonical URLs, and social metadata.
  Use the configured public origin and existing URL helpers consistently.
- Provide applicable structured data using existing components and safe serialization.
  Describe real page content and omit unsupported claims.
- Keep discoverability and indexing rules aligned with the available routes,
  including sitemaps, robots directives, and missing-resource or error states.
- Inspect representative returned HTML and parse structured data to verify metadata,
  URLs, images, and content agree. Check production behavior when rendering or caching
  changes; development behavior alone is insufficient.

## Accessibility

For UI changes, check the affected experience against WCAG 2.1 AA:

- Use semantic structure, logical headings, associated form labels, and accessible
  names for controls. Give informative images meaningful alternatives and decorative
  images empty alternatives. Announce relevant status and error messages.
- Verify keyboard navigation, activation, focus visibility and order, and the absence
  of keyboard traps. Do not make essential functionality depend solely on hover,
  color, or animation. Respect reduced-motion preferences.
- Check text and control contrast, narrow screens, and 200% zoom for readability,
  usable controls, and unintended overflow.

## Validation

- Run the repository's lint, tests, and build as appropriate to the changed scope.
  Add meaningful tests for changed logic, contracts, or security boundaries.
- Perform the relevant SEO and accessibility checks above. Use existing automated
  audit tools when available and complement them with manual checks; a successful
  lint, test, or build does not replace these checks.
- For documentation-only changes, review content, referenced paths, and
  `git diff --check`; builds and browser audits are unnecessary.
- Report checks actually performed, results, unresolved issues, and verification
  limits. Do not claim checks passed when they were not run.
