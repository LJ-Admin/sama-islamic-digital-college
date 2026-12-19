# Sama Islamic Digital College — web frontend

A React application shell for the supplied Sama Islamic Digital College website. The project uses TypeScript, Vite, Tailwind CSS, ESLint and React Router. Existing site content and media are retained; the legacy pages currently run through a compatibility adapter while they are migrated into native React components in controlled stages.

## Requirements

- Node.js 20.19+ (or a compatible newer LTS release)
- npm 10+

## Start locally

```bash
npm install
cp .env.example .env
npm run dev
```

Vite prints the local development URL after startup.

## Quality checks and production build

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript project references
npm run build      # type-check and create dist/
npm run check      # all three checks
npm run preview    # serve the production build locally
```

## Source layout

```text
src/
├── app/                 # route composition and application-level setup
├── components/          # shared UI and legacy compatibility adapter
├── config/              # typed environment configuration
├── legacy/pages/        # byte-preserved original HTML pages
├── lib/                 # shared infrastructure (HTTP client, utilities)
├── pages/               # route-level React page components
├── services/            # domain API modules (add when backend contracts exist)
├── styles/              # Tailwind entry point and responsive/accessibility layer
├── types/               # shared API and domain contracts
└── main.tsx             # application entry point
public/legacy/           # original images, fonts, scripts, styles and video
```

## Routes

| Page | URL |
| --- | --- |
| Home | `/` |
| About | `/about` |
| Contact | `/contact` |
| Courses | `/courses` |
| Course detail | `/course` |
| Classes | `/classes` |
| Class detail | `/class` |
| Lessons | `/lessons` |

## Backend integration boundary

Set `VITE_API_BASE_URL` in `.env` when the backend is ready. The shared `apiRequest<T>()` function in `src/lib/api-client.ts` handles JSON requests, `FormData`, empty responses, network errors and typed HTTP failures. Add endpoint-specific functions in `src/services/` and their request/response contracts in `src/types/`.

No API endpoints, authentication provider, payment flow, database schema or secrets were supplied, so none have been invented. Frontend environment variables prefixed with `VITE_` are public in the browser bundle; never put private credentials in them. Configure CORS and authentication/session policy on the backend when those contracts are known.

## Preservation and migration status

The exact uploaded ZIP is also included at the delivery root as `SOURCE_ARCHIVE_UNMODIFIED.zip`. It is retained byte-for-byte as a safety copy; the modernized working project is this `Public-Modern/` folder.

The original archive's files are retained. The eight HTML pages are also present byte-for-byte in `src/legacy/pages/`, and the original asset tree remains under `public/legacy/Guest User/`. The compatibility adapter resolves legacy links to React Router paths and loads page styles and scripts. This is an intentional transition layer, not a claim that every legacy page has already been rewritten as native JSX.

The next migration stage can replace each adapter-backed page with native React components, preserving the original copy, images and page-specific behavior. Keep the legacy source and assets until each replacement has been checked against the original.

## Known source constraints

The supplied archive contains a zero-byte jQuery file and references to some vendor paths that are not present in the archive. These source gaps are documented rather than silently filled with unrelated third-party code. Review browser console output and verify any external integrations when the remaining source is supplied.

## Verification note

The delivery ZIP was integrity-checked. Dependency installation could not complete in the packaging environment because the npm registry was unreachable, so the production build and ESLint run still need to be verified locally. After `npm install`, run `npm run check`.
