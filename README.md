# PROJECT X

**Build Telegram bots, Mini Apps, websites and digital tools with AI.**

PROJECT X is an AI-powered project factory. Start with a ready-made template or describe an idea in natural language, review the plan, generate the project, preview it, revise it, test it, deploy it and export the source.

## Product areas

- **Bot Factory:** service bots first, followed by commerce, communities, education and automation.
- **Mini App Factory:** Telegram-native applications with shared data and bot integrations.
- **Website Factory:** responsive business and product websites.
- **AI Builder:** prompt-to-plan, code generation, patch-based editing and bounded error repair.
- **Deploy & Export:** preview, user-approved deployment, version history and source export.

## Tech direction

- Next.js, React and TypeScript for the web experience.
- Supabase Postgres and Storage for persistent data.
- Provider adapters for Gemini and Grok.
- Separate worker and isolated bot runtime for long-running jobs.
- Sandboxed builds for generated, untrusted code.

## Repository layout

- `apps/` — web app, API, worker and bot runtime.
- `packages/` — shared types, AI engine, providers, database, security and UI.
- `templates/` — starter projects.
- `supabase/` — database migrations and seed data.
- `docs/` — architecture and roadmap.

## Local setup

Requirements: Node.js 20+ and pnpm 10+.

1. Copy `.env.example` to `.env.local` and fill in server-side credentials.
2. Install dependencies with `pnpm install`.
3. Start the web workspace with `pnpm dev` once the web app workspace is added.

Never commit real API keys, Telegram bot tokens or Supabase service-role credentials.

## Security

Generated code must run in an isolated sandbox, never inside the API process. Tenant data must be protected with Row Level Security. Deployments require explicit user approval.

See [Architecture](docs/ARCHITECTURE.md) and [Roadmap](docs/ROADMAP.md).