# Migration notes

## Included in this delivery

- React 19 + TypeScript + Vite application setup.
- React Router route modules with lazy page loading.
- Tailwind CSS configuration and a small responsive/accessibility refinement layer.
- ESLint flat configuration, TypeScript checks and production build scripts.
- Application error boundary and route loading state.
- Centralized typed API client with JSON/FormData support, empty-response handling and normalized network/HTTP errors.
- Environment configuration and backend integration guidance.

## Original source preservation

The supplied archive's contents are retained in the output project. The eight original HTML pages are copied byte-for-byte to `src/legacy/pages/`; original media, fonts, icons, CSS and JavaScript remain under `public/legacy/Guest User/`. Existing page content was not rewritten or deleted. The adapter continues to render original markup so the initial migration does not replace real site copy with placeholder content.

## Honest migration status

This is a modern React/TypeScript application shell with a compatibility layer, not yet a full component-by-component rewrite of all eight legacy pages. Each route currently uses its original page HTML. Converting all markup and interactions to native React components needs to be done page by page and validated against the original. The next source-code handoff can supply missing vendor files and clarify which legacy interactions must be retained.

## Backend readiness

No backend implementation or API contract was included. `VITE_API_BASE_URL` is the configuration boundary. Add real domain services only after endpoint, authentication, request and response contracts are supplied. Do not put secrets in Vite environment variables.

## Known gaps in supplied archive

- `public/legacy/Guest User/Scripts/Jquery/jquery.min.js` is zero bytes.
- Some HTML references point to vendor paths that are not present in the supplied ZIP.
- No backend API, authentication, payment or database source was included.

These gaps are left visible and documented rather than guessed or fabricated.

## Verification note

The output ZIP passes an archive integrity check, and all original archive paths remain present. The original uploaded ZIP is included byte-for-byte as `SOURCE_ARCHIVE_UNMODIFIED.zip`. Dependency installation could not complete because the package registry was unreachable from the build environment, so ESLint and the production build have not been executed here. Run `npm install` followed by `npm run check` on a machine with npm registry access.
