import { Building, UserMultiple } from "@carbon/icons-react";
import NextLink from "next/link";
import { Column, Grid, Stack } from "@carbon/react";
import { getCurrentPlatformSessionAccount, isSuperAdmin } from "../../../lib/platform/account";
import { createServiceRoleClient as createPlatformServiceRoleClient } from "../../../lib/platform/service";
import { AdminAccessDenied } from "../../../components/aorms/platform/AdminAccessDenied";
import { KpiTile } from "../../../components/aorms/KpiTile";
import { PageHeader } from "../../../components/aorms/PageHeader";
import { SysDexPortalHeader } from "../../../components/aorms/platform/PortalHeaders";

/**
 * AORMS Platform admin back office — dashboard. Gated behind platform
 * staff status (any role, SUPER_ADMIN or SUPPORT_STAFF) — originally
 * `accounts.is_admin`, settable only via direct DB access (migration
 * 0016); as of 2026-09-14's Identity/Admin separation, that's
 * `public.platform_staff` instead (platform migrations 0022-0023), with
 * a real self-service grant/revoke UI now (SUPER_ADMIN-only —
 * /admin/accounts's AccountAdminControls.tsx) rather than "requires
 * direct DB access" being the only path. This page's own gate
 * (`account?.is_admin` below) reads the derived field
 * `getCurrentPlatformSessionAccount()` resolves from that table, not a
 * raw column, so it needed no change when the underlying table did. The
 * full platform-wide KPIs/payments/activity below are SUPER_ADMIN
 * only — support staff get a smaller, HelpDeX-focused view instead of
 * dead-end links into pages they can't open. Every count below is a
 * cheap `head: true` row count, not a full row fetch — same KPI-strip
 * pattern used throughout app/(app)/*.
 */
export default async function AdminDashboardPage() {
  const account = await getCurrentPlatformSessionAccount();
  if (!account?.is_admin) return <AdminAccessDenied title="Admin" />;

  const platformService = createPlatformServiceRoleClient();

  if (!isSuperAdmin(account)) {
    return (
      <>
        <SysDexPortalHeader />
        <Grid>
          <Column sm={4} md={8} lg={16}>
            <PageHeader title="Admin" result="Nothing to administer here." description="SysDeX: the support helpdesk was removed (support is deferred); ask a super admin for access to the back office." />
          </Column>
        </Grid>
      </>
    );
  }

  const [{ count: studioCount }, { count: accountCount }, { data: recentActivity }] = await Promise.all([
    platformService.from("studios").select("id", { count: "exact", head: true }),
    platformService.from("accounts").select("id", { count: "exact", head: true }),
    platformService.from("platform_activity_log").select("id, event_type, created_at").order("created_at", { ascending: false }).limit(5),
  ]);

  return (
    <>
      <SysDexPortalHeader />
      <Grid>
      <Column sm={4} md={8} lg={16}>
        <PageHeader title="Admin" result="A platform you can run from one page." description="AORMS Platform back office — studios, accounts and activity." />

        <div className="aorms-rail-kpis"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, 9rem)",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <KpiTile label="Studios" value={studioCount ?? 0} icon={Building} />
          <KpiTile label="Accounts" value={accountCount ?? 0} icon={UserMultiple} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(20rem, 1fr))", gap: "1.5rem" }}>
          <Stack gap={3}>
            <h2 className="cds--type-heading-02">Recent activity</h2>
            {(recentActivity ?? []).length === 0 ? (
              <p className="cds--type-body-01" style={{ color: "var(--cds-text-secondary)" }}>
                No activity logged yet.
              </p>
            ) : (
              (recentActivity ?? []).map((a) => (
                <p key={a.id} className="cds--type-body-01">
                  {a.event_type} · {new Date(a.created_at).toLocaleString()}
                </p>
              ))
            )}
            <NextLink href="/admin/logs" className="cds--type-body-01">
              View full log →
            </NextLink>
          </Stack>
        </div>
      </Column>
    </Grid>
    </>
  );
}
