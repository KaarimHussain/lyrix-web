# Lyrix Project Status and Next Execution Plan

**Last Updated:** November 8, 2026  
**Focus Phase:** Marketing website redesign complete — starter/dashboard integration next

## 1. Current Snapshot

Lyrix now has a complete **web platform foundation** and a fully shipped **CLI + starter template**.

The CLI (`create-lyrix-app` v1.0.1) is published and functional. You can scaffold a new Lyrix project with:

```bash
npx create-lyrix-app <project-name>
```

This command clones the `lyrix-starter` template from GitHub, patches the project name in `package.json`, installs dependencies, and prints next steps. The generated project includes:

- `/lx-admin` visual editor dashboard with login, page management, and component registry
- `LyrixRenderer` — maps serialized page/block data to React components
- Page and component service layer (`lib/lyrix-page-service.ts`, `lib/lyrix-component-service.ts`)
- Admin session management (`lib/lx-admin-session.ts`, `lib/lx-admin-auth.ts`)
- Full API routes: login, logout, pages, components, page-document
- Tailwind CSS 4, Framer Motion, Lucide React, shadcn-style UI primitives

## 2. What Is Completed

## Product and UI

### Marketing Website Redesign (completed October 2026)

The whole public site was rebuilt from the approved Penpot design ("Lyrix Landing — Desktop") and merged into `main`.

- **Landing page** (`components/landing/`): one component per section, from Hero and ProductDemo through Run It Your Way (a stacked plan cards layout on mobile), Features, Platform, Showcase, Pricing, Testimonials, FAQ, Blog, ClosingCta and Footer.
- **Design system:** colour and font tokens in `app/globals.css` (Geist, Instrument Serif, Geist Mono), plus shared `Btn`, `Pill` and `Accent` components in `components/landing/ui.tsx`. Pages are scaled to 0.85 so they don't overwhelm the screen.
- **Navbar** (`components/marketing/marketing-nav.tsx`): 60px logo; the "Lyrix" wordmark tucks into the logo on scroll and slides back out at the top; larger click targets on the links.
- **Motion:** scroll reveals with staggered timing (`components/landing/Reveals.tsx` plus CSS), a rise-in for heroes, and a scroll-linked product demo. Respects reduced-motion settings.
- **Footer watermark:** each letter of "lyrix" lifts and takes a feature colour on hover.
- **Redesigned pages:**
  - Shared page frame: `PageShell`, `PageHero`.
  - Pricing: Cloud $10/mo yearly, $12/mo monthly.
  - Legal: MIT license, privacy policy, terms (`LegalPage`, with a table of contents).
  - Plugins, changelog, roadmap, contributing.
  - The 404 page.
- **Feature pages** (`FeaturePage` plus `components/landing/features/*Details.tsx`): Visual Editor, Renderer, Lyrix AI, Plugin Engine, Team Sync and Studio, each with an in-depth explanation and illustrations.
  - Lyrix AI and Plugin Engine are marked "Coming soon".
  - Team Sync is **Lyrix Cloud only**: not available self-hosted, and marked coming soon.
  - Studio is presented as the `/lx-admin` dashboard: Pages and Blocks work today; the AI and Site tabs are coming soon.
- **Removed:**
  - The `/features/lyrix-ai/chat` page.
  - The old `landing-page` component and its CSS.
  - The old pricing, plugin and feature-page blocks.
  - The unused old navbar (`navbar.tsx` and `navbar-client.tsx`), which loaded images from an external CDN.
- **Performance:**
  - All images live locally in `public/images` and were compressed to WebP with ffmpeg: landing images went from ~13.7 MB to ~1.7 MB, and navbar thumbnails from ~32 MB to ~24 KB, resized to 256px.
  - `next.config.ts` serves AVIF/WebP through `next/image`.
- **Not part of this redesign:** login, register, the password and email pages, and docs.
- **Hidden until real content exists:** Testimonials and Showcase. The components stay in `components/landing/`; add them back in `LandingPage.tsx`.
- **Moved out (November 2026):** login, register, password and email pages and the dashboard now live in `lyrix-cloud`. This site redirects to them, and production builds require `LYRIX_APP_URL`.
- **Product media (November 2026):** product film with voiceover, Lyrix AI video and product images are in `public/`.

## Dashboard and User Workflow

- Dashboard with projects listing, search, pagination, status badges, quick actions.
- Project CRUD APIs (`GET`, `POST`, `PATCH`, `DELETE`) and dashboard integrations.
- Recent activity integration exists and is connected to project creation flow.
- Dashboard caching enhancement implemented:
- Client-side cache layer for projects
- 15-minute refresh policy
- Manual refresh button
- Cache invalidation after mutations

## Auth and Backend Foundations

- NextAuth integration is present with credentials and Google OAuth.
- Email verification, OTP, forgot/reset password flows are present.
- **Database migrated from MongoDB/Mongoose → Neon PostgreSQL + Prisma 5** (May 28, 2026).
  - All 6 models (User, Account, Session, Project, Notification, RecentActivity, VerificationOtp) now live in Prisma schema at `prisma/schema.prisma`.
  - `lib/prisma.ts` replaces `lib/mongodb.ts` and `lib/mongoose.ts`.
  - `@auth/prisma-adapter` replaces `@auth/mongodb-adapter`.
  - All 11 API routes and 2 services rewritten for Prisma client.
  - `postinstall: prisma generate` added to `package.json` for Vercel builds.
- API route structure for auth/projects/settings/activity exists.

## Developer Platform Foundations

- Next.js app structure and reusable components are established.
- Existing core primitives for “Lyrix as a product” are visible in the app UX.
- Project has enough baseline maturity to start distribution workflows.

## 3. CLI Phase — Completed

## `create-lyrix-app` CLI Package

- CLI package (`lyrix-cli/`) is scaffolded and published as `create-lyrix-app` v1.0.1.
- Built with `commander` (argument parsing), `degit` (template cloning), `chalk` (terminal output), and `prompts` (interactive input).
- Clones the `KaarimHussain/lyrix-starter` GitHub repository into the target directory.
- Patches `package.json` name to match the user's project name.
- Runs `npm install` automatically and prints clear next steps.
- Handles existing directory conflicts with an error and early exit.

## Starter Template (`lyrix-starter`)

- Published at `KaarimHussain/lyrix-starter` on GitHub.
- Full Next.js 16 + React 19 + Tailwind CSS 4 starter.
- Includes `/lx-admin` visual editor with login, dashboard, page editor, and component registry.
- `LyrixRenderer` maps serialized block data to real React components.
- Page and component service layer with file-system-backed data.
- Admin session cookie auth wired to the Lyrix web dashboard API.

## 4. What To Work On Next

The CLI and starter template are shipped and the database migration is complete. The recommended next focus areas are:

1. **Landing page redesign** — ✅ Done (October 2026); see "Marketing Website Redesign" above. Remaining: real testimonials and customer sites, then bring those two sections back.

2. **Connect starter to the web dashboard more deeply** — the current `/lx-admin` login proxies auth through `LYRIX_WEB_URL`. Harden this integration, document the env setup clearly, and test end-to-end with a real project ID.

3. **Lyrix block registry and plugin engine** — the starter has a renderer and component service but the plugin engine is still a product surface. Define the block definition type, plugin registration API, and a working example plugin in the starter.

4. **Lyrix AI integration** — the feature page exists on the web platform. Begin wiring an AI extension point in the starter (even if placeholder-backed for MVP).

5. **CLI improvements** — add `--no-install` flag support, optional `--pm` flag, and improve Windows path handling in the `execSync` install step (currently uses `cd ${targetDir} && npm install` which may fail on Windows without quoting).

6. **Tests and CI** — no tests exist yet for the CLI or starter. Add unit tests for name validation and integration tests for the scaffold output.

## 5. CLI v1.0.1 — What Was Shipped

- `npx create-lyrix-app <project-name>` — interactive prompt if no name given
- Clones `KaarimHussain/lyrix-starter` via `degit` (no git history included)
- Patches `package.json` name to the user's project name
- Runs `npm install` with stdio inherited (user sees install output live)
- Prints `cd <project>` + `npm run dev` on success
- Exits with code 1 on existing directory or clone failure

## 6. Known Gaps to Address in Next CLI Version

- `execSync(`cd ${targetDir} && npm install`)` is not quoted — will break on paths with spaces on Windows. Should use `{ cwd: targetPath }` option instead.
- No `--no-install`, `--pm`, or `--yes` flags yet.
- No rollback if install fails after template is cloned.
- No template version pinning — always pulls latest `main` from GitHub.

## 7. Definition of Done for “Ecosystem Phase Ready”

The project can be considered ecosystem-ready when:

- `npx create-lyrix-app` works end-to-end on Windows, macOS, and Linux.
- The starter boots with `npm run dev` without any manual setup beyond env vars.
- The `/lx-admin` editor connects to a real Lyrix web dashboard project.
- At least one real block type is registered and editable through the visual editor.
- A plugin registration example works in the starter.

