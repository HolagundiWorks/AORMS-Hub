-- Suite sign-in (2026-10-18): AOS, the offline office app, joins AAD and AQC as a third desktop app with its own session
-- (one active session per user per app, as in 0111). Nothing else changes: tokens stay shared, sessions do not.
alter table public.aqc_sessions drop constraint if exists aqc_sessions_client_app_check;
alter table public.aqc_sessions add constraint aqc_sessions_client_app_check check (client_app in ('aqc', 'aad', 'aos'));

create or replace function public.aqc_start_session_v2(p_client_label text, p_app text)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare v_firm uuid := public.current_firm_id(); v_session uuid := gen_random_uuid();
begin
  if auth.uid() is null or v_firm is null then raise exception 'not authorized'; end if;
  if p_app is null or p_app not in ('aqc', 'aad', 'aos') then raise exception 'unknown app'; end if;
  insert into public.aqc_sessions (account_id, client_app, firm_id, session_id, client_label)
  values (auth.uid(), p_app, v_firm, v_session, left(p_client_label, 120))
  on conflict (account_id, client_app) do update
    set firm_id = excluded.firm_id, session_id = excluded.session_id, client_label = excluded.client_label,
        started_at = now(), last_seen_at = now();
  return v_session;
end $$;
