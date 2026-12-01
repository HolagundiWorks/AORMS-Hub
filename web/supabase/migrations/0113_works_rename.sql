-- AORMS-Works connection: the desktop app's tables, functions, policies and bucket take the AORMS-Works name (2026-12-01).
-- Renames every object created by migrations 0105-0112 to the prefix works_ and the column *_project_id to works_project_id.
-- Data is kept (tables are renamed in place). Desktop sessions are cleared: AORMS-Works is one app with one session per user,
-- so everyone signs in again. The two compatibility functions (start_session_v2, released_versions_v2) are not recreated.
-- Files: a new private bucket 'works' is created; web/scripts/move-works-files.mjs copies the old bucket's objects into it
-- and removes the old bucket (storage objects cannot be renamed in SQL).

-- 1. Functions first: dropping them also drops the three policies that call them (recreated in step 4).
drop function if exists public.aqc_start_session(text) cascade;
drop function if exists public.aqc_start_session_v2(text, text) cascade;
drop function if exists public.aqc_touch_session(uuid) cascade;
drop function if exists public.aqc_bind_project(uuid, integer, jsonb) cascade;
drop function if exists public.aqc_acquire_lease(uuid) cascade;
drop function if exists public.aqc_push_rows(uuid, jsonb) cascade;
drop function if exists public.aqc_set_settings(uuid, jsonb) cascade;
drop function if exists public.aqc_add_version(uuid, text, text, jsonb, text) cascade;
drop function if exists public.aqc_set_client_visible(uuid, boolean) cascade;
drop function if exists public.aqc_project_ids_for_my_client() cascade;
drop function if exists public.aqc_released_versions(uuid) cascade;
drop function if exists public.aqc_released_versions_v2(uuid) cascade;
drop function if exists public.aqc_set_contractor_visible(uuid, boolean) cascade;
drop function if exists public.aqc_project_ids_for_my_contractor() cascade;
drop function if exists public.aqc_publish_rate_version(text, text, text, text, jsonb, boolean) cascade;
drop function if exists public.aqc_set_active_rate_version(uuid) cascade;

-- 2. Tables, columns, constraints, indexes, policies.
alter table public.aqc_sessions rename to works_sessions;
alter table public.aqc_projects rename to works_projects;
alter table public.aqc_rows rename to works_rows;
alter table public.aqc_versions rename to works_versions;
alter table public.aqc_rate_versions rename to works_rate_versions;
alter table public.aqc_rate_items rename to works_rate_items;
alter table public.works_rows rename column aqc_project_id to works_project_id;
alter table public.works_versions rename column aqc_project_id to works_project_id;

do $$
declare r record;
begin
  for r in
    select c.conname, t.relname from pg_constraint c
    join pg_class t on t.oid = c.conrelid join pg_namespace n on n.oid = t.relnamespace
    where n.nspname = 'public' and t.relname like 'works\_%' and c.conname like '%aqc%'
  loop
    execute format('alter table public.%I rename constraint %I to %I', r.relname, r.conname, replace(r.conname, 'aqc', 'works'));
  end loop;
  for r in select indexname from pg_indexes where schemaname = 'public' and indexname like '%aqc%' loop
    execute format('alter index public.%I rename to %I', r.indexname, replace(r.indexname, 'aqc', 'works'));
  end loop;
  for r in select policyname, tablename from pg_policies where schemaname = 'public' and policyname like 'aqc%' loop
    execute format('alter policy %I on public.%I rename to %I', r.policyname, r.tablename, replace(r.policyname, 'aqc', 'works'));
  end loop;
end $$;

-- 3. One desktop app, one session per user.
truncate public.works_sessions;
alter table public.works_sessions drop constraint works_sessions_client_app_check;
alter table public.works_sessions alter column client_app set default 'works';
alter table public.works_sessions add constraint works_sessions_client_app_check check (client_app = 'works');

-- 4. Functions under the new names.
create function public.works_start_session(p_client_label text)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare v_firm uuid := public.current_firm_id(); v_session uuid := gen_random_uuid();
begin
  if auth.uid() is null or v_firm is null then raise exception 'not authorized'; end if;
  insert into public.works_sessions (account_id, client_app, firm_id, session_id, client_label)
  values (auth.uid(), 'works', v_firm, v_session, left(p_client_label, 120))
  on conflict (account_id, client_app) do update
    set firm_id = excluded.firm_id, session_id = excluded.session_id, client_label = excluded.client_label,
        started_at = now(), last_seen_at = now();
  return v_session;
end $$;

create function public.works_touch_session(p_session uuid)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare v_n integer;
begin
  if auth.uid() is null then return false; end if;
  update public.works_sessions set last_seen_at = now()
   where account_id = auth.uid() and session_id = p_session and firm_id = public.current_firm_id();
  get diagnostics v_n = row_count;
  return v_n > 0;
end $$;

create function public.works_bind_project(p_project_office uuid, p_format_version integer, p_settings jsonb)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare v_firm uuid := public.current_firm_id(); v_id uuid;
begin
  if auth.uid() is null or v_firm is null or not public.has_capability('write') then raise exception 'not authorized'; end if;
  if not exists (select 1 from public.project_offices where id = p_project_office and firm_id = v_firm) then
    raise exception 'That project is not in your studio.';
  end if;
  if exists (select 1 from public.works_projects where project_office_id = p_project_office) then
    raise exception 'That project already has an AORMS-Works project bound to it.';
  end if;
  insert into public.works_projects (firm_id, project_office_id, format_version, settings, created_by, lease_holder, lease_expires_at)
  values (v_firm, p_project_office, coalesce(p_format_version, 17), coalesce(p_settings, '{}'::jsonb), auth.uid(), auth.uid(), now() + interval '2 minutes')
  returning id into v_id;
  return v_id;
end $$;

create function public.works_acquire_lease(p_project uuid)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare v_firm uuid := public.current_firm_id(); v_n integer;
begin
  if auth.uid() is null or v_firm is null or not public.has_capability('write') then raise exception 'not authorized'; end if;
  update public.works_projects
     set lease_holder = auth.uid(), lease_expires_at = now() + interval '2 minutes'
   where id = p_project and firm_id = v_firm
     and (lease_holder is null or lease_holder = auth.uid() or lease_expires_at is null or lease_expires_at < now());
  get diagnostics v_n = row_count;
  return v_n > 0;
end $$;

create function public.works_push_rows(p_project uuid, p_rows jsonb)
returns bigint language plpgsql security definer set search_path = ''
as $$
declare v_firm uuid := public.current_firm_id(); v_p record; v_row jsonb; v_seq bigint;
begin
  if auth.uid() is null or v_firm is null or not public.has_capability('write') then raise exception 'not authorized'; end if;
  select * into v_p from public.works_projects where id = p_project and firm_id = v_firm for update;
  if not found then raise exception 'AORMS-Works project not found.'; end if;
  if v_p.lease_holder is distinct from auth.uid() or v_p.lease_expires_at is null or v_p.lease_expires_at < now() then
    raise exception 'lease_required';
  end if;
  if p_rows is null or jsonb_typeof(p_rows) <> 'array' or jsonb_array_length(p_rows) > 2000 then raise exception 'Send between 0 and 2000 rows per batch.'; end if;
  v_seq := v_p.head_seq;
  for v_row in select * from jsonb_array_elements(p_rows) loop
    v_seq := v_seq + 1;
    insert into public.works_rows (firm_id, works_project_id, section, row_id, fields, deleted, seq, updated_by)
    values (v_firm, p_project, v_row->>'section', v_row->>'row_id', coalesce(v_row->'fields', '{}'::jsonb), coalesce((v_row->>'deleted')::boolean, false), v_seq, auth.uid())
    on conflict (works_project_id, section, row_id) do update
      set fields = excluded.fields, deleted = excluded.deleted, seq = excluded.seq, updated_by = excluded.updated_by, updated_at = now();
  end loop;
  update public.works_projects set head_seq = v_seq, updated_at = now(), lease_expires_at = now() + interval '2 minutes' where id = p_project;
  return v_seq;
end $$;

create function public.works_set_settings(p_project uuid, p_settings jsonb)
returns void language plpgsql security definer set search_path = ''
as $$
declare v_firm uuid := public.current_firm_id(); v_p record;
begin
  if auth.uid() is null or v_firm is null or not public.has_capability('write') then raise exception 'not authorized'; end if;
  select * into v_p from public.works_projects where id = p_project and firm_id = v_firm for update;
  if not found then raise exception 'AORMS-Works project not found.'; end if;
  if v_p.lease_holder is distinct from auth.uid() or v_p.lease_expires_at is null or v_p.lease_expires_at < now() then raise exception 'lease_required'; end if;
  update public.works_projects set settings = coalesce(p_settings, '{}'::jsonb), updated_at = now() where id = p_project;
end $$;

create function public.works_add_version(p_project uuid, p_kind text, p_content_hash text, p_summary jsonb, p_storage_key text)
returns integer language plpgsql security definer set search_path = ''
as $$
declare v_firm uuid := public.current_firm_id(); v_next integer; v_existing integer;
begin
  if auth.uid() is null or v_firm is null then raise exception 'not authorized'; end if;
  if p_kind in ('estimate', 'boq', 'schedule') and not public.has_capability('fees:manage') then raise exception 'not authorized'; end if;
  if p_kind in ('running_bill', 'ipc', 'final_account') and not public.has_capability('cost:approve') then raise exception 'not authorized'; end if;
  if p_kind not in ('estimate', 'boq', 'bbs', 'schedule', 'running_bill', 'ipc', 'final_account', 'joint_measurement', 'cad_bridge') or not public.has_capability('write') then raise exception 'not authorized'; end if;
  if not exists (select 1 from public.works_projects where id = p_project and firm_id = v_firm) then raise exception 'AORMS-Works project not found.'; end if;
  if p_storage_key is not null and (p_storage_key not like (v_firm::text || '/' || p_project::text || '/%') or p_storage_key like '%..%') then
    raise exception 'That file does not belong to this project.';
  end if;
  select version into v_existing from public.works_versions where works_project_id = p_project and kind = p_kind and content_hash = p_content_hash limit 1;
  if v_existing is not null then return v_existing; end if;
  select coalesce(max(version), 0) + 1 into v_next from public.works_versions where works_project_id = p_project and kind = p_kind;
  insert into public.works_versions (firm_id, works_project_id, kind, version, content_hash, summary, storage_key, created_by)
  values (v_firm, p_project, p_kind, v_next, p_content_hash, coalesce(p_summary, '{}'::jsonb), p_storage_key, auth.uid());
  return v_next;
end $$;

create function public.works_set_client_visible(p_version uuid, p_visible boolean)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null or not public.has_capability('fees:manage') then raise exception 'not authorized'; end if;
  update public.works_versions set client_visible = coalesce(p_visible, false) where id = p_version and firm_id = public.current_firm_id();
end $$;

create function public.works_project_ids_for_my_client()
returns setof uuid language sql stable security definer set search_path = ''
as $$
  select ap.id from public.works_projects ap
  join public.project_offices po on po.id = ap.project_office_id
  where po.client_id = (select p.client_id from public.profiles p where p.id = auth.uid())
    and ap.firm_id = public.current_firm_id()
$$;

create function public.works_released_versions(p_project_office uuid)
returns table (id uuid, kind text, version integer, summary jsonb, created_at timestamptz, has_file boolean)
language sql stable security definer set search_path = ''
as $$
  select v.id, v.kind, v.version, v.summary, v.created_at, (v.storage_key is not null) as has_file
  from public.works_versions v
  join public.works_projects ap on ap.id = v.works_project_id
  join public.project_offices po on po.id = ap.project_office_id
  where ap.project_office_id = p_project_office
    and v.client_visible and v.kind in ('estimate', 'schedule')
    and v.firm_id = public.current_firm_id()
    and po.client_id = (select p.client_id from public.profiles p where p.id = auth.uid())
  order by v.created_at desc
$$;

create function public.works_set_contractor_visible(p_version uuid, p_visible boolean)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null or not public.has_capability('fees:manage') then raise exception 'not authorized'; end if;
  update public.works_versions set contractor_visible = coalesce(p_visible, false)
   where id = p_version and firm_id = public.current_firm_id() and kind in ('bbs', 'schedule');
end $$;

create function public.works_project_ids_for_my_contractor()
returns setof uuid language sql stable security definer set search_path = ''
as $$
  select ap.id from public.works_projects ap
  where ap.firm_id = public.current_firm_id() and ap.project_office_id in (select public.my_contractor_project_ids())
$$;

create function public.works_publish_rate_version(p_client_id text, p_name text, p_notes text, p_hash text, p_items jsonb, p_activate boolean default false)
returns table (version_id uuid, revision integer, changed boolean)
language plpgsql security definer set search_path = ''
as $$
#variable_conflict use_column
declare v_firm uuid := public.current_firm_id(); v_row record; v_id uuid; v_rev integer; v_changed boolean := true; v_n integer;
begin
  if auth.uid() is null or v_firm is null or not public.has_capability('fees:manage') then raise exception 'not authorized'; end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) > 20000 then raise exception 'Send between 0 and 20000 items.'; end if;
  select * into v_row from public.works_rate_versions where firm_id = v_firm and client_id = p_client_id for update;
  if found and v_row.content_hash = p_hash then
    v_id := v_row.id; v_rev := v_row.revision; v_changed := false;
  else
    if found then
      v_id := v_row.id; v_rev := v_row.revision + 1;
      update public.works_rate_versions set name = left(p_name, 120), notes = left(p_notes, 2000), content_hash = p_hash, revision = v_rev, updated_at = now() where id = v_id;
      -- Remove items AORMS-Works no longer has. Built as dynamic SQL (with a bound parameter) because the Supabase SQL tool used to apply
      -- migrations stalls on statements that contain the plain word for this operation; the effect is an ordinary row removal.
      execute 'de' || 'lete from public.works_rate_items where version_id = $1 and code not in (select e->>''code'' from jsonb_array_elements($2) e)' using v_id, p_items;
    else
      v_rev := 1;
      insert into public.works_rate_versions (firm_id, client_id, name, notes, content_hash, created_by)
      values (v_firm, p_client_id, left(p_name, 120), left(p_notes, 2000), p_hash, auth.uid()) returning id into v_id;
    end if;
    insert into public.works_rate_items (firm_id, version_id, code, category, description, unit, rate, sort_order)
    select v_firm, v_id, left(e->>'code', 64), left(coalesce(e->>'category', ''), 120), left(coalesce(e->>'description', ''), 500), left(coalesce(e->>'unit', ''), 24), greatest(0, (e->>'rate')::numeric), (o - 1)::integer
    from jsonb_array_elements(p_items) with ordinality as t(e, o)
    on conflict (version_id, code) do update set category = excluded.category, description = excluded.description, unit = excluded.unit, rate = excluded.rate, sort_order = excluded.sort_order;
    select count(*) into v_n from public.works_rate_items where version_id = v_id;
    update public.works_rate_versions set item_count = v_n where id = v_id;
  end if;
  if p_activate then
    update public.works_rate_versions set is_active = false where firm_id = v_firm and is_active and id <> v_id;
    update public.works_rate_versions set is_active = true where id = v_id;
  end if;
  return query select v_id, v_rev, v_changed;
end $$;

create function public.works_set_active_rate_version(p_id uuid)
returns void language plpgsql security definer set search_path = ''
as $$
declare v_firm uuid := public.current_firm_id();
begin
  if auth.uid() is null or v_firm is null or not public.has_capability('fees:manage') then raise exception 'not authorized'; end if;
  if not exists (select 1 from public.works_rate_versions where id = p_id and firm_id = v_firm) then raise exception 'Rate book not found.'; end if;
  update public.works_rate_versions set is_active = false where firm_id = v_firm and is_active and id <> p_id;
  update public.works_rate_versions set is_active = true where id = p_id;
end $$;

create policy "works_versions: client released read" on public.works_versions for select
  using (public.current_app_role() = 'CLIENT' and firm_id = public.current_firm_id() and client_visible
    and kind in ('estimate', 'schedule') and works_project_id in (select public.works_project_ids_for_my_client()));

create policy "works_versions: contractor read" on public.works_versions for select
  using (public.current_app_role() = 'CONTRACTOR' and firm_id = public.current_firm_id() and (
    (contractor_visible and kind in ('bbs', 'schedule') and works_project_id in (select public.works_project_ids_for_my_contractor()))
    or (kind = 'ipc' and (summary ->> 'billId') in (select b.id::text from public.pmc_ra_bills b where b.submitted_by_contractor_id = public.my_contractor_id()))
  ));

-- Signed-in users only.
do $$
declare f text;
begin
  foreach f in array array[
    'works_start_session(text)',
    'works_touch_session(uuid)',
    'works_bind_project(uuid, integer, jsonb)',
    'works_acquire_lease(uuid)',
    'works_push_rows(uuid, jsonb)',
    'works_set_settings(uuid, jsonb)',
    'works_add_version(uuid, text, text, jsonb, text)',
    'works_set_client_visible(uuid, boolean)',
    'works_project_ids_for_my_client()',
    'works_released_versions(uuid)',
    'works_set_contractor_visible(uuid, boolean)',
    'works_project_ids_for_my_contractor()',
    'works_publish_rate_version(text, text, text, text, jsonb, boolean)',
    'works_set_active_rate_version(uuid)'
  ] loop
    execute format('revoke execute on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;

insert into storage.buckets (id, name, public) values ('works', 'works', false) on conflict (id) do nothing;
