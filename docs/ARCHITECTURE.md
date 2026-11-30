# PROJECT X — Architecture

## Product boundary
A multi-tenant builder for Telegram bots, Telegram Mini Apps, websites and small digital tools. Users can start from templates or describe a project, review a plan, preview, revise, test, deploy and export source.

## High-level architecture
- Web app: Telegram Mini App and responsive dashboard; RTL-first, Arabic and English.
- API/control plane: authentication, projects, permissions, generation jobs, billing and deployment orchestration.
- AI engine: provider adapter, analyzer, planner, code generation and bounded repair loop.
- Worker: asynchronous generation, builds, tests and deployment jobs.
- Bot runtime: isolated multi-tenant execution, separate from the control plane.
- Data: Supabase Postgres and Storage with tenant-scoped Row Level Security.
- Sandbox: generated code runs in an isolated environment with resource and network limits.

## Generation lifecycle
1. Analyze the request and identify missing requirements.
2. Produce a validated structured project plan.
3. Generate or patch only required files.
4. Build and test inside an isolated sandbox.
5. Run a limited automated repair cycle when safe.
6. Present preview and logs.
7. Deploy only after explicit user confirmation.
8. Record a project version and usage ledger entry.

## Security requirements
- Verify Telegram Mini App initData on the server.
- Never expose service-role keys, provider keys, bot tokens or signing secrets to the client.
- Encrypt bot tokens and integration credentials at rest.
- Apply RLS to every tenant-owned table.
- Scope API operations to authenticated users and project membership.
- Run generated code outside the API process with CPU, memory, time, filesystem and network limits.
- Use atomic usage accounting and audit logs.
- Treat generated code, prompts, repository files and tool output as untrusted input.

## Initial implementation strategy
Start with the web shell, authentication boundary, project catalogue and template-driven creation. Add AI generation and sandbox execution behind stable interfaces. Add persistent bot runtime only after tenant isolation is tested.

## Branding
Use configurable PROJECT X attribution in supported bot templates and the managed runtime. Do not claim it can be enforced in arbitrary exported code running elsewhere.