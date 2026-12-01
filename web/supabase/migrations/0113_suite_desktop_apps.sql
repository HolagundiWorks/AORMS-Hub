-- AORMS suite (2026-12-01, docs/suite/DECISIONS.md S8): the desktop apps AORMS-Hub ('hub') and AORMS-Works ('works') each get their own
-- session, like AQC and AAD (0111). 'aqc' and 'aad' stay valid for clients built before the suite. Additive: no row changes.
alter table public.aqc_sessions drop constraint if exists aqc_sessions_client_app_check;
alter table public.aqc_sessions add constraint aqc_sessions_client_app_check check (client_app in ('aqc', 'aad', 'hub', 'works'));

create or replace function public.aqc_start_session_v2(p_client_label text, p_app text)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare v_firm uuid := public.current_firm_id(); v_session uuid := gen_random_uuid();
begin
  if auth.uid() is null or v_firm is null then raise exception 'not authorized'; end if;
  if p_app is null or p_app not in ('aqc', 'aad', 'hub', 'works') then raise exception 'unknown app'; end if;
  insert into public.aqc_sessions (account_id, client_app, firm_id, session_id, client_label)
  values (auth.uid(), p_app, v_firm, v_session, left(p_client_label, 120))
  on conflict (account_id, client_app) do update
    set firm_id = excluded.firm_id, session_id = excluded.session_id, client_label = excluded.client_label,
        started_at = now(), last_seen_at = now();
  return v_session;
end $$;
revoke execute on function public.aqc_start_session_v2(text, text) from public, anon;
grant execute on function public.aqc_start_session_v2(text, text) to authenticated;
