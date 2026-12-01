import { createClient as createWebClient } from "../supabase/server";
import { createServiceRoleClient as createWebServiceRoleClient } from "../supabase/service";
import { getActiveFirmId } from "../firm/current";
import { createServiceRoleClient as createPlatformServiceRoleClient } from "./service";

export type FirmStudio = { id: string; name: string; public_id: string };

/**
 * Resolves the Platform Studio the *signed-in user's own firm* is linked
 * to (migration 0048 — firms.platform_studio_public_id). Multi-tenant as
 * of migration 0053: `firms` now holds one row per Studio, and RLS scopes
 * this read to `id = current_firm_id()` — so this is a per-session
 * resolution (the caller's own firm), not a deployment-wide one the way it
 * was when `firm` was a Postgres singleton. Returns null if the caller's
 * firm was never linked to a Platform Studio (most deployments won't have
 * this set up — every check using this treats "not linked" as "no cap
 * applies," not an error).
 */
export async function getFirmStudio(): Promise<FirmStudio | null> {
  const webSupabase = await createWebClient();
  const {
    data: { user },
  } = await webSupabase.auth.getUser();
  // Scoped explicitly to the caller's ACTIVE firm — see lib/firm/current.ts's
  // header for why an unscoped `.from("firms")` read is broken for any
  // account with 2+ firm memberships (migration 0055's additive "firms:
  // member read own memberships" SELECT policy).
  const activeFirmId = await getActiveFirmId(webSupabase, user?.id);
  if (!activeFirmId) return null;
  const { data: firm } = await webSupabase
    .from("firms")
    .select("platform_studio_public_id")
    .eq("id", activeFirmId)
    .maybeSingle();
  const handle = firm?.platform_studio_public_id;
  if (!handle) return null;

  const platformService = createPlatformServiceRoleClient();
  const { data: studio } = await platformService.from("studios").select("id, name, public_id").eq("public_id", handle).maybeSingle();
  if (!studio) return null;

  return { id: studio.id, name: studio.name, public_id: studio.public_id };
}

/**
 * B3 fix (2026-09-20 QA) — resolves the AORMS-Hub firm role
 * (`profile_firm_memberships.role`) for a Platform account's membership in
 * a given Studio, when that Studio is linked to an AORMS-Hub firm
 * (`firms.platform_studio_public_id`) and this Platform account is linked
 * to an AORMS-Hub profile (`profiles.platform_public_id`). Used by the
 * Identity Portal (app/(platform)/identity/page.tsx, resume/page.tsx via
 * getWorkHistory()) in place of the Platform-side `studio_memberships.role`
 * alone — that column is only a coarse OWNER (Studio creator, permanent —
 * see createStudio() in lib/actions/platform.ts) / MEMBER (everyone else,
 * no promotion path — see joinStudio()'s own comment there) distinction
 * about who administers the Platform Studio *object*. Migration 0055's own
 * header comment documents this as genuinely different from, and
 * deliberately allowed to diverge from, a person's real AORMS-Hub firm
 * role (OWNER/PARTNER/ASSOCIATE/…, promotable via /users) — "a person can
 * be OWNER of their own studio and, separately, ASSOCIATE... in a firm
 * that invited them." AORMS-Hub's role is the one actually enforced by
 * RLS throughout the app (current_app_role()), so it's the authoritative
 * "what is this person's role at this firm" answer for display purposes;
 * showing the Platform-only tag as if it were that answer is what QA
 * flagged as an inconsistency. Returns null when no linked firm/profile/
 * membership resolves (e.g. a Studio never onboarded to AORMS-Hub) —
 * callers fall back to the Platform-side role in that case.
 */
export async function getFirmRoleForStudio(studioPublicId: string, platformPublicId: string): Promise<string | null> {
  const webService = createWebServiceRoleClient();
  const { data: firm } = await webService.from("firms").select("id").eq("platform_studio_public_id", studioPublicId).maybeSingle();
  if (!firm) return null;

  const { data: profile } = await webService.from("profiles").select("id").eq("platform_public_id", platformPublicId).maybeSingle();
  if (!profile) return null;

  const { data: membership } = await webService
    .from("profile_firm_memberships")
    .select("role")
    .eq("profile_id", profile.id)
    .eq("firm_id", firm.id)
    .maybeSingle();
  return membership?.role ?? null;
}
