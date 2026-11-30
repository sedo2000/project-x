-- PROJECT X initial multi-tenant schema
create extension if not exists pgcrypto;

create type public.project_kind as enum ('telegram_bot', 'telegram_mini_app', 'website', 'tool', 'full_stack');
create type public.project_status as enum ('draft', 'generating', 'ready', 'deployed', 'archived');
create type public.project_member_role as enum ('owner', 'editor', 'viewer');
create type public.generation_status as enum ('queued', 'running', 'succeeded', 'failed', 'cancelled');

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  locale text not null default 'ar',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 100),
  description text not null default '',
  kind public.project_kind not null,
  status public.project_status not null default 'draft',
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.project_members (
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.project_member_role not null default 'viewer',
  created_at timestamptz not null default timezone('utc', now()),
  primary key (project_id, user_id)
);

create table public.project_files (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  path text not null check (char_length(path) between 1 and 500),
  content text,
  storage_path text,
  content_sha text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (project_id, path),
  check (content is not null or storage_path is not null)
);

create table public.project_versions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  created_by uuid references auth.users(id) on delete set null,
  version_number integer not null check (version_number > 0),
  title text not null default 'حفظ تلقائي',
  snapshot jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  unique (project_id, version_number)
);

create table public.generation_jobs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  requested_by uuid not null references auth.users(id) on delete cascade,
  status public.generation_status not null default 'queued',
  prompt text not null,
  plan jsonb,
  provider text,
  model text,
  error_message text,
  attempts integer not null default 0 check (attempts >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  started_at timestamptz,
  completed_at timestamptz
);

create table public.deployments (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  created_by uuid references auth.users(id) on delete set null,
  provider text not null,
  environment text not null default 'production',
  status text not null default 'pending',
  deployment_url text,
  provider_deployment_id text,
  created_at timestamptz not null default timezone('utc', now()),
  completed_at timestamptz
);

create table public.usage_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  event_type text not null,
  units integer not null,
  metadata jsonb not null default '{}'::jsonb,
  idempotency_key text unique,
  created_at timestamptz not null default timezone('utc', now())
);

create index projects_owner_updated_idx on public.projects(owner_id, updated_at desc);
create index project_members_user_idx on public.project_members(user_id);
create index project_files_project_idx on public.project_files(project_id);
create index project_versions_project_idx on public.project_versions(project_id, version_number desc);
create index generation_jobs_project_created_idx on public.generation_jobs(project_id, created_at desc);
create index generation_jobs_status_created_idx on public.generation_jobs(status, created_at);
create index deployments_project_created_idx on public.deployments(project_id, created_at desc);
create index usage_ledger_user_created_idx on public.usage_ledger(user_id, created_at desc);

-- SECURITY DEFINER helpers avoid recursive RLS checks on project_members.
create or replace function public.is_project_member(target_project uuid)
returns boolean language sql stable security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.projects p where p.id = target_project and p.owner_id = auth.uid()
  ) or exists (
    select 1 from public.project_members m where m.project_id = target_project and m.user_id = auth.uid()
  );
$$;

create or replace function public.can_edit_project(target_project uuid)
returns boolean language sql stable security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.projects p where p.id = target_project and p.owner_id = auth.uid()
  ) or exists (
    select 1 from public.project_members m
    where m.project_id = target_project and m.user_id = auth.uid()
      and m.role in ('owner', 'editor')
  );
$$;

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_members enable row level security;
alter table public.project_files enable row level security;
alter table public.project_versions enable row level security;
alter table public.generation_jobs enable row level security;
alter table public.deployments enable row level security;
alter table public.usage_ledger enable row level security;

create policy "profiles_select_self" on public.profiles for select to authenticated using (id = auth.uid());
create policy "profiles_insert_self" on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "profiles_update_self" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "projects_select_members" on public.projects for select to authenticated using (owner_id = auth.uid() or public.is_project_member(id));
create policy "projects_insert_owner" on public.projects for insert to authenticated with check (owner_id = auth.uid());
create policy "projects_update_editors" on public.projects for update to authenticated using (public.can_edit_project(id)) with check (public.can_edit_project(id));
create policy "projects_delete_owner" on public.projects for delete to authenticated using (owner_id = auth.uid());

create policy "members_select_project" on public.project_members for select to authenticated using (public.is_project_member(project_id));
create policy "members_manage_owner" on public.project_members for all to authenticated
  using (exists (select 1 from public.projects p where p.id = project_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from public.projects p where p.id = project_id and p.owner_id = auth.uid()));

create policy "files_select_members" on public.project_files for select to authenticated using (public.is_project_member(project_id));
create policy "files_write_editors" on public.project_files for all to authenticated using (public.can_edit_project(project_id)) with check (public.can_edit_project(project_id));

create policy "versions_select_members" on public.project_versions for select to authenticated using (public.is_project_member(project_id));
create policy "versions_insert_editors" on public.project_versions for insert to authenticated with check (public.can_edit_project(project_id) and (created_by is null or created_by = auth.uid()));

create policy "jobs_select_members" on public.generation_jobs for select to authenticated using (public.is_project_member(project_id));
create policy "jobs_insert_editors" on public.generation_jobs for insert to authenticated with check (public.can_edit_project(project_id) and requested_by = auth.uid());

create policy "deployments_select_members" on public.deployments for select to authenticated using (public.is_project_member(project_id));
create policy "deployments_insert_editors" on public.deployments for insert to authenticated with check (public.can_edit_project(project_id));

create policy "usage_select_self" on public.usage_ledger for select to authenticated using (user_id = auth.uid());
-- No client insert/update/delete policies for usage_ledger. Trusted server code writes usage events.

create trigger profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger projects_updated_at before update on public.projects for each row execute function public.set_updated_at();
create trigger project_files_updated_at before update on public.project_files for each row execute function public.set_updated_at();

comment on table public.usage_ledger is 'Append-only usage history. Writes must come from trusted server-side code.';
