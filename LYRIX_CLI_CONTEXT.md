# Lyrix CLI Handoff Context

Use this document as startup context when beginning work on the separate `lyrix-cli` project. It summarizes what the current Lyrix web app already contains, what product assumptions are established, and how the CLI should connect to the larger architecture.

## Product Vision

Lyrix is an open-source, developer-first CMS and visual block editor for Next.js. The core idea is:

> You own your content as much as you own your code.

Lyrix is inspired by Gutenberg-style block composition, but it is designed specifically for modern Next.js and React workflows. The goal is not to become a generic low-code website builder. The goal is to let developers define real blocks in TypeScript or JavaScript, compose pages visually, serialize those pages as structured data, and render them natively inside a Next.js application.

The current product language emphasizes:

- Code-first blocks
- Visual page composition
- Native Next.js rendering
- AI-assisted editing and generation
- A plugin engine where plugins feel like normal JS/TS functions
- Developer ownership of content, rendering, and deployment

## Current Repository

The current repository is named `lyrix` and lives at:

```text
C:\Users\HP\OneDrive\Desktop\My Projects\lyrix
```

It is currently a Next.js web platform app, not the CLI package. It includes marketing pages, auth, dashboard workflows, project APIs, docs routes, feature pages, and MongoDB-backed product foundations.

The separate future project should be called `lyrix-cli`. That project will hold the main scaffolding/distribution workflow for creating Lyrix-powered apps.

## Current Tech Stack

The existing Lyrix app uses:

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- NextAuth 5 beta
- MongoDB and Mongoose
- Nodemailer
- Lucide React
- Framer Motion
- shadcn-style local UI primitives

Current package scripts:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Existing App Architecture

### `app/`

The `app/` directory contains the Next.js App Router structure.

Important areas:

```text
app/(main)/
```

Public-facing product routes:

- Home page
- Changelog
- Contributing
- Login/register/auth flows
- Pricing
- Privacy policy
- Roadmap
- Terms
- Feature pages
- Plugin marketplace-style page

Feature page routes already exist for:

- `app/(main)/features/lyrix-ai/page.tsx`
- `app/(main)/features/lyrix-ai/chat/page.tsx`
- `app/(main)/features/plugin-engine/page.tsx`
- `app/(main)/features/renderer/page.tsx`
- `app/(main)/features/studio/page.tsx`
- `app/(main)/features/team-sync/page.tsx`
- `app/(main)/features/visual-editor/page.tsx`

These pages establish the product surfaces that the CLI starter should eventually demonstrate.

```text
app/dashboard/
```

Authenticated product dashboard routes:

- Dashboard home
- Project listing
- Create project
- Project detail
- Project edit
- Notifications
- Plugins
- Settings

The dashboard currently has real project workflow foundations:

- Project listing
- Search
- Pagination
- Stats cards
- Project status badges
- Quick actions
- Recent activity
- Manual refresh
- Client-side session storage cache
- Cache invalidation after project mutations

```text
app/api/
```

API routes include:

- Auth routes
- Project CRUD routes
- Recent activity route
- Settings routes

### `components/`

The app uses reusable components split by concern:

```text
components/blocks/
```

Marketing/product sections such as:

- Hero
- Problem section
- Solution section
- Code showcase
- Philosophy quote
- Roadmap teaser
- Closing CTA
- Footer
- Feature page shell
- Plugin grid/hero
- Pricing sections

```text
components/dashboard/
```

Dashboard-specific UI, including the dashboard sidebar.

```text
components/docs/
```

Docs navbar/sidebar foundations.

```text
components/providers/
```

Global providers:

- Notification provider
- Session provider

```text
components/ui/
```

Reusable UI primitives:

- Button
- Card
- Input
- Label
- Navigation menu
- Separator
- Switch
- Textarea

### `lib/`

Shared app logic:

- `lib/mongodb.ts` for MongoDB adapter connection
- `lib/mongoose.ts` for Mongoose connection
- `lib/mail.ts` for email sending
- `lib/otp.ts` for OTP helpers
- `lib/docs.ts` for docs helpers
- `lib/utils.ts` for utility helpers
- `lib/services/recent-activity.service.ts` for recent activity logging/fetching

### `models/`

Mongoose models:

- `User`
- `Account`
- `Project`
- `RecentActivity`
- `VerificationOtp`

The `Project` model is important for future CLI/product alignment. It currently supports:

- `ownerId`
- `name`
- `slug`
- `type`: `website`, `landing`, `docs`, or `app`
- `environment`: `development`, `staging`, or `production`
- `status`: `draft` or `live`
- `url`
- `enableVersioning`
- `enableTeamCollab`
- `blocksCount`
- `pagesCount`
- timestamps

## Existing API Behavior

### `GET /api/projects`

Authenticated endpoint that returns projects owned by the current user.

Capabilities:

- Search by name, slug, or URL
- Filter by status
- Pagination
- Stats aggregation
- Ownership scoping by session user

Returned dashboard stats:

- Total projects
- Live projects
- Total blocks
- Total pages

### `POST /api/projects`

Creates a project for the authenticated user.

Inputs include:

- `name`
- optional `slug`
- `type`
- `environment`
- `enableVersioning`
- `enableTeamCollab`

Behavior:

- Slugifies name if no slug is provided
- Validates project type and environment
- Ensures unique slug per owner
- Creates project as `draft`
- Logs recent activity for project creation

### `GET /api/projects/[id]`

Loads one owned project.

### `PATCH /api/projects/[id]`

Updates owned project metadata and options.

Supported updates:

- Name
- Slug
- URL
- Type
- Environment
- Status
- Versioning option
- Team collaboration option

### `DELETE /api/projects/[id]`

Deletes an owned project.

### `GET /api/activity/recent`

Returns recent activity for the authenticated user.

## Authentication and Backend

The current app has NextAuth integration using:

- MongoDB adapter
- Credentials provider
- OAuth provider support through `auth.config.ts`
- Password hashing with `bcryptjs`
- Email verification and reset flows

Expected local environment variables:

```bash
MONGODB_URI=
AUTH_SECRET=
AUTH_URL=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
SMTP_HOST=
SMTP_PORT=
SMTP_SECURE=
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
```

## Current Product Surfaces

These surfaces already exist in the Lyrix web app and should guide what the CLI-generated starter eventually exposes.

### Visual Editor

The product promise is a Gutenberg-like editing experience for composing pages from code-defined blocks. This is a core future feature for the CLI starter.

### Renderer

The renderer should take serialized page/block data and render it using real React components inside Next.js.

### Lyrix AI

Lyrix AI is positioned as an assistant for generating, editing, and improving block/page content. The starter should eventually include a clean extension point for AI features, even if the MVP uses placeholders.

### Plugin Engine

The plugin engine is a major product pillar. The desired developer experience is that creating a plugin should feel like writing a TypeScript or JavaScript function. The CLI starter should eventually include a plugin folder, a plugin registration pattern, and a simple example plugin.

### Studio

Studio is the broader product environment where content, pages, blocks, AI, and plugins come together.

### Team Sync

Team collaboration exists in product positioning and project options. The current data model has `enableTeamCollab`, but real-time collaboration is not implemented yet.

## Existing Project Status

The current app has strong web platform foundations:

- Marketing pages
- Dashboard
- Auth flows
- Project APIs
- Recent activity
- UI system
- Product positioning pages
- MongoDB models

The CLI and starter-template distribution are not implemented yet.

## Next Project: `lyrix-cli`

The next project should be a dedicated CLI package, likely named `lyrix-cli`.

The first public user-facing command should be:

```bash
npx create-lyrix-app <project-name>
```

Internally, the CLI may expose:

```bash
lyrix new <project-name>
```

Recommended MVP command contract:

```bash
lyrix new <project-name> [options]
```

Suggested flags:

- `--pm <npm|pnpm|yarn>` to choose package manager
- `--template <name>` to choose starter template
- `--no-install` to skip dependency installation
- `--yes` to skip prompts and use defaults

## CLI MVP Scope

The first useful version of `lyrix-cli` should do only enough to make onboarding real.

Required:

- Accept a project name
- Validate the project name
- Validate that the target directory is safe
- Create the project directory
- Copy a starter template into the directory
- Replace placeholders such as project/package name
- Install dependencies by default
- Support skipping install
- Print clear next steps
- Exit with useful error messages and exit codes

Not required for MVP:

- Remote template registry
- Plugin marketplace installation
- Full Lyrix AI setup
- Hosted account linking
- Advanced analytics
- Update command

## Recommended CLI Package Architecture

Suggested structure:

```text
lyrix-cli/
  package.json
  tsconfig.json
  README.md
  src/
    bin.ts
    commands/
      new.ts
    core/
      create-project.ts
      copy-template.ts
      install-dependencies.ts
      package-manager.ts
      placeholders.ts
      validate-project-name.ts
    ui/
      logger.ts
      prompts.ts
    errors/
      cli-error.ts
    templates/
      next-basic/
        package.json
        app/
        components/
        lyrix/
        README.md
  tests/
    validate-project-name.test.ts
    placeholders.test.ts
    create-project.test.ts
```

### `src/bin.ts`

Executable CLI entrypoint.

Responsibilities:

- Parse arguments
- Route to commands
- Catch top-level errors
- Print friendly failure messages
- Set process exit codes

### `src/commands/new.ts`

Owns the `lyrix new` command flow.

Responsibilities:

- Read project name and flags
- Ask prompts when needed
- Build the create-project options object
- Call core project creation logic
- Print success output

### `src/core/create-project.ts`

Orchestrates project generation.

Suggested steps:

1. Resolve target directory.
2. Validate project name.
3. Check whether the target directory exists and is empty.
4. Select template.
5. Copy template files.
6. Replace placeholders.
7. Install dependencies unless disabled.
8. Print next steps.

### `src/core/copy-template.ts`

Copies template files into the destination.

Important behavior:

- Preserve nested directories
- Ignore internal template metadata if needed
- Avoid overwriting unsafe existing files
- Be cross-platform for Windows/macOS/Linux

### `src/core/placeholders.ts`

Handles token replacement.

Example tokens:

```text
{{PROJECT_NAME}}
{{PACKAGE_NAME}}
{{LYRIX_VERSION}}
```

### `src/core/package-manager.ts`

Detects and validates package managers.

Default:

- Use `npm` unless the user passes `--pm`

Future:

- Detect from lockfiles or user agent

### `src/core/install-dependencies.ts`

Runs dependency installation.

Suggested behavior:

- `npm install`
- `pnpm install`
- `yarn install`

Must handle:

- Package manager missing
- Install command failure
- `--no-install`

### `src/core/validate-project-name.ts`

Validates npm-safe package/project names.

Must reject:

- Empty names
- Names with invalid package characters
- Reserved path names
- Existing non-empty directories

## Starter Template Direction

The first template should be a minimal Next.js app that demonstrates the Lyrix architecture without requiring the full hosted dashboard.

Suggested starter structure:

```text
starter/
  app/
    page.tsx
    layout.tsx
    globals.css
  components/
    blocks/
      HeroBlock.tsx
      RichTextBlock.tsx
      FeatureGridBlock.tsx
    LyrixRenderer.tsx
  lyrix/
    blocks.ts
    page-data.ts
    plugins/
      example-plugin.ts
  package.json
  README.md
```

The starter should demonstrate the Gutenberg-like foundation:

- A block registry
- Serialized page data
- A renderer that maps block data to React components
- A starter set of editable block definitions
- A simple plugin registration example

## Suggested Starter Architecture

### Block Definition

A Lyrix block should eventually describe:

- Block type
- Display name
- Schema/props
- Default props
- React component renderer
- Optional editor controls

Example conceptual shape:

```ts
type LyrixBlockDefinition<TProps> = {
  type: string;
  name: string;
  defaultProps: TProps;
  render: React.ComponentType<TProps>;
};
```

### Page Data

Pages should be serializable JSON-like data:

```ts
type LyrixPage = {
  id: string;
  title: string;
  blocks: Array<{
    id: string;
    type: string;
    props: Record<string, unknown>;
  }>;
};
```

### Renderer

The renderer should:

- Receive page data
- Look up each block type in the registry
- Render the matching React component
- Handle missing block types gracefully

### Plugin Engine

The plugin engine should eventually allow plugins to register:

- Blocks
- Commands
- Editor panels
- AI tools
- Render transforms

MVP plugin shape can stay intentionally small:

```ts
type LyrixPlugin = {
  name: string;
  setup: (api: LyrixPluginApi) => void;
};
```

## Milestone Plan for `lyrix-cli`

### Milestone A: CLI Bootstrap

- Create `lyrix-cli` package
- Add TypeScript config
- Add executable bin mapping
- Implement argument parser
- Implement `lyrix new <project-name>`
- Verify locally with `node dist/bin.js new demo-app`

### Milestone B: Template and Scaffolding

- Add bundled Next.js starter template
- Copy template into destination
- Replace placeholders
- Generate package name from project name
- Add `--no-install`
- Add package manager flag
- Print next commands

### Milestone C: Reliability

- Handle existing folders
- Handle invalid names
- Handle install failures
- Handle interrupted generation
- Add friendly error messages
- Add basic rollback or cleanup guidance

### Milestone D: Tests and Release

- Unit tests for validation and placeholder replacement
- Integration test for project creation output
- npm package metadata
- README for CLI usage
- Publish path for `create-lyrix-app`

## Important Design Decisions

- Keep the CLI separate from the current web app repo unless a monorepo is intentionally introduced.
- Start with a bundled local template for speed and reliability.
- Avoid remote template registries until the local MVP works.
- Keep the starter small but real: block registry, renderer, page data, and plugin example.
- Do not make the starter depend on the hosted dashboard.
- Treat AI and team sync as extension points in the starter until their core implementation is ready.
- Keep the CLI cross-platform from day one, especially because current development is on Windows.

## Current README Alignment

The current `README.md` in the Lyrix web app has been updated to describe:

- Lyrix product vision
- Current web app features
- Tech stack
- Setup scripts
- Environment variables
- API surface
- Current project status
- CLI as the next major milestone

## One-Sentence Handoff

We have built the Lyrix web platform foundation in Next.js, including public product pages, auth, dashboard, project CRUD APIs, MongoDB models, and recent activity; the next separate project, `lyrix-cli`, should create the Gutenberg-like Lyrix starter experience through a `lyrix new`/`create-lyrix-app` CLI that scaffolds a Next.js app with a block registry, renderer, serialized page data, and a simple plugin engine foundation.
