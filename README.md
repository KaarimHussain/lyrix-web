# Lyrix

Lyrix is an open-source, code-first visual CMS and block editor for Next.js. It is built for teams who want the speed of a visual editor without giving up ownership of their React components, page structure, data, and deployment pipeline.

The current repository is the Lyrix web platform: marketing pages, feature pages, authentication, dashboard workflows, project APIs, docs routes, and MongoDB-backed product foundations. The CLI/starter-template phase is the next major milestone.

## Why Lyrix?

Traditional CMS platforms often add a layer between developers and the product they are building. Lyrix takes a developer-first approach:

- Blocks are real code, not opaque vendor widgets.
- Pages are structured data that can be rendered inside a Next.js app.
- Plugins are designed to feel like writing TypeScript or JavaScript functions.
- Rendering stays framework-native instead of relying on iframe previews or runtime hacks.

## Current Features

- Public marketing site and feature pages for Lyrix AI, Renderer, Plugin Engine, Studio, Team Sync, and Visual Editor.
- Next.js App Router application using React, TypeScript, and Tailwind CSS.
- NextAuth authentication with credentials and OAuth support.
- Email verification, OTP, forgot-password, and reset-password flows.
- MongoDB/Mongoose data layer for users, accounts, projects, OTPs, and recent activity.
- Dashboard with project listing, search, pagination, stats, project status actions, quick actions, and recent activity.
- Project CRUD APIs with authenticated ownership checks.
- Dashboard project cache using session storage, a 15-minute refresh policy, manual refresh, and cache invalidation after mutations.
- Reusable UI primitives and product sections under `components/`.
- SEO metadata, Open Graph image handling, and JSON-LD metadata.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- NextAuth 5 beta
- MongoDB and Mongoose
- Nodemailer
- Lucide React
- Framer Motion

## Getting Started

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.local.example .env.local
```

If an example file is not available yet, create `.env.local` and provide the variables listed below.

Run the development server:

```bash
npm run dev
```

Open the app at:

```text
http://localhost:3000
```

## Environment Variables

The app expects these variables for the current auth, database, and email flows:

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

## Available Scripts

```bash
npm run dev      # Start the local Next.js dev server
npm run build    # Build the production app
npm run start    # Start the production server
npm run lint     # Run ESLint
```

## Project Structure

```text
app/
  (main)/              Public site, feature pages, auth pages, pricing, roadmap
  api/                 Auth, project, settings, and recent activity API routes
  dashboard/           Authenticated product dashboard
  docs/                Documentation routes
components/
  blocks/              Marketing and feature page sections
  dashboard/           Dashboard-specific UI
  docs/                Documentation navigation
  providers/           Session and notification providers
  ui/                  Reusable UI primitives
lib/
  services/            Server-side service helpers
  mongodb.ts           MongoDB adapter connection
  mongoose.ts          Mongoose connection
models/                Mongoose models
public/                Static assets
```

## API Surface

Current authenticated project endpoints include:

- `GET /api/projects` - list projects with search, status filtering, pagination, and dashboard stats.
- `POST /api/projects` - create a new project.
- `GET /api/projects/[id]` - load a single owned project.
- `PATCH /api/projects/[id]` - update project metadata, status, and options.
- `DELETE /api/projects/[id]` - delete an owned project.
- `GET /api/activity/recent` - load recent dashboard activity.

## Project Status

Lyrix is in active development. The web platform foundation is complete, and the CLI and starter template are shipped.

Scaffold a new Lyrix project with:

```bash
npx create-lyrix-app <project-name>
```

This clones the `lyrix-starter` template, patches your project name, installs dependencies, and prints next steps. The generated project includes the `/lx-admin` visual editor, `LyrixRenderer`, page and component services, and admin auth wired to the Lyrix web dashboard.

See `LYRIX_PROJECT_STATUS.md` for the full status breakdown and next focus areas.

## Philosophy

Lyrix is built around a simple idea:

> You own your content as much as you own your code.

The goal is to make visual editing, AI-assisted composition, and plugin workflows feel native to modern Next.js development instead of bolted on from the outside.

## License

MIT

## Contributing

Contributions, ideas, and discussions are welcome. More detailed contributor docs will be added as the CLI and package structure settle.
