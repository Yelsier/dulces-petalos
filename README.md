# Dulces Pétalos

A plant catalog web application built with Next.js, React, and TypeScript.
The project includes a Tailwind CSS design system and an integration with an
external product API, with contracts validated using Valibot.

## Local development

Requires Node.js 24 and Bun.

```bash
bun install --frozen-lockfile
```

Create a `.env.local` file at the project root and set the external API origin
and product image directory.
The development configuration is available in `bruno/environments/dev.yml`.

```dotenv
API_BASE_URL=https://api.example.com
PRODUCT_IMAGE_BASE_URL=https://api.example.com/images/
SITE_URL=http://localhost:3000
```

The image directory configures Next Image's allowed remote paths through the
server environment variable `PRODUCT_IMAGE_BASE_URL`. Cards use the absolute
image URL supplied by the API. Restart development or rebuild production after
changing the allowed image directory.

`SITE_URL` is the public origin used for canonical URLs, Open Graph metadata,
JSON-LD, `sitemap.xml`, and `robots.txt`. It defaults to `http://localhost:3000`
for local development. Set it to the real public URL and rebuild before deploying.
Product metadata and structured data share the catalog's server cache, with
revalidation after 60 seconds. Structured data includes product prices in EUR
and breadcrumbs; stock, reviews, and modification dates are omitted because the
API does not provide them.

```bash
bun run dev
```

The application runs at `http://localhost:3000`.

## Design system

Design tokens are defined in [app/globals.css](app/globals.css) using `@theme`.
Tailwind generates the utility classes used by components.

Keep global CSS limited to design tokens, shared utilities, and base styles.
Component styling and interaction states belong in the component's Tailwind
classes. Use a colocated CSS Module only when utilities are insufficient.
Buttons and product cards use explicit `:hover` variants to preserve their
feedback even when the browser reports `(hover: none)`; movement still respects
reduced-motion preferences. Button hover feedback excludes the active state.

| Category | Definition | Example classes |
| --- | --- | --- |
| Colors | Primary, secondary, accent, neutral, error, warning, and success palettes | `bg-primary-100`, `text-accent-600`, `border-neutral-300` |
| Transparency | Variants at 10% and 50% opacity for each palette | `bg-primary-10`, `bg-success-50` |
| Headings | Nunito, six styles with predefined font size, line height, and weight | `font-heading text-h1`, `font-heading text-h6` |
| Body text | DM Sans, four text styles | `font-sans text-b1`, `text-b3` |
| Spacing | Scale from 4 to 96 px | `p-petal-s`, `gap-petal-m` |
| Border radius | Scale from 0 to 999 px | `rounded-petal-xs`, `rounded-petal-full` |
| Borders | Widths from 0 to 12 px | `border-stroke-m`, `border-stroke-l` |
| Effects | Outer and inset shadows E0–E9 | `shadow-e3`, `inset-shadow-e7` |

Fonts are loaded with `next/font` in [app/layout.tsx](app/layout.tsx).
Effects are approximations of the visual samples in the design reference.

```tsx
<article className="rounded-petal-s bg-primary-50 p-petal-s shadow-e2">
  <h2 className="font-heading text-h4 text-accent-600">Caring for your plants</h2>
  <p className="font-sans text-b1">Find your next plant.</p>
</article>
```

## Contracts and requests

Code is organized by feature under `features/`. Each feature exposes a server
entry point and defines its own data contracts and repository port.

The following file conventions describe the responsibilities within a feature.

| File pattern | Responsibility |
| --- | --- |
| `*.api.ts` | Connects the service to a repository implementation and exports the operations used by pages. |
| `*.service.ts` | Receives a repository through a factory and exposes application operations. |
| `*.repository.ts` | Defines the repository port at the feature root. Under `api/`, implements that port by calling the HTTP client, handling endpoint-specific responses, validating external data, and invoking adapters. |
| `*.dto.ts` | Defines the data contract consumed by the application, its Valibot schema, and its inferred TypeScript type. |
| `*.endpoints.ts` | Registers relative endpoint paths by key, including templates for path parameters. |
| `*.response.schema.ts` | Defines the external API response schema and its inferred TypeScript type. |
| `*.adapter.ts` | Maps validated external data to the application DTO and validates the result. |

API implementations live in subfolders under each feature's `api/` directory.
Each implementation groups its repository, endpoints, response schemas,
and adapters. The service depends on the repository port, and `*.api.ts` selects
the implementation to inject.

The diagram shows the call and data flow. The service depends on the repository
port, and the implementation fulfills that contract.

```mermaid
flowchart TD
    Page["Page"] --> Entry["*.api.ts"]
    Entry --> Service["*.service.ts"]
    Service --> Port["Repository port"]
    Repository["Repository implementation"] -. implements .-> Port
    Port --> Repository
    Endpoints["*.endpoints.ts"] --> Repository
    Repository --> HTTP["Shared HTTP client"]
    HTTP --> External["External API"]
    External --> JSON["JSON response"]
    JSON --> Response["*.response.schema.ts"]
    Response --> Adapter["*.adapter.ts"]
    Adapter --> DTO["*.dto.ts validation"]
    DTO --> Result["DTO returned through repository and service to page"]
```

A query follows these steps.

1. A page calls an operation exported by `*.api.ts`.
2. The service delegates to its injected repository.
3. The repository requests data using the keyed endpoint registry.
4. The shared HTTP client combines the path with `API_BASE_URL`, resolves and encodes
   `pathParams`, checks the HTTP status, and reads the JSON.
5. The response schema validates the received structure using Valibot.
6. The adapter maps external fields and validates the result against the DTO
   schema before the repository returns it through the service to the page.

### Validation and errors

Response schemas describe the external data structure. DTO schemas define the
contract consumed by the application. Types are inferred from these schemas using
Valibot, and reusable validators live in `utils/`.

The shared HTTP client in `lib/http/` supports optional handling of HTTP 404.
Requests that represent a missing resource return `null` through the repository,
allowing the page to call Next.js `notFound()`.
Other unsuccessful HTTP responses throw an `Error` whose message includes the
status code. Data that violates a response or DTO contract produces a Valibot
validation error.

GET requests retry network failures, per-attempt timeouts, and HTTP 408, 429,
500, 502, 503, and 504 responses up to twice (three attempts total). Each attempt
has a 5-second timeout and uses a fresh abort signal to bypass React's fetch
memoization; the existing product query cache still applies. Retries wait 250 ms
and then 500 ms, respecting a longer `Retry-After` delay in seconds or HTTP-date
format. If the requested delay exceeds 2 seconds, the request fails instead of
retrying early or blocking a render for that long. Other HTTP errors, cancellations,
invalid JSON, and contract validation failures are not retried.

## Tests and checks

```bash
bun run test
bun run lint
bun run build
```

Vitest covers the HTTP client, path parameter resolution, and the service layer.
Client tests mock `fetch`, and service tests use an in-memory repository.

The [pr-checks.yml](.github/workflows/pr-checks.yml) workflow installs
dependencies and runs the tests and ESLint when a PR is opened, reopened, or
updated.
