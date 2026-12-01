import { Column, Grid, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Tag } from "@carbon/react";
import { createClient } from "../../../lib/supabase/server";
import { WorksReleaseButton } from "../../../components/aorms/WorksReleaseButton";
import { PageHeader } from "../../../components/aorms/PageHeader";
import { BigStat } from "../../../components/aorms/BigStat";

const KIND_LABEL: Record<string, string> = { estimate: "Estimate", boq: "BOQ", bbs: "BBS schedule", schedule: "Schedule", running_bill: "Running bill", ipc: "Certificate (IPC)", final_account: "Final account", joint_measurement: "Joint measurement" };
const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
const inr = (paise: unknown) => (typeof paise === "number" ? `₹${(paise / 100).toLocaleString("en-IN")}` : null);

/**
 * AORMS-Works · Costing (2026-10-09) — what AORMS-Works has synced for each bound project: versions (estimate, BOQ, certified bills, final
 * account) with the headline figure AORMS-Works computed, and the staff action to release an estimate or schedule to the client.
 * Estimation and costing are done in AORMS-Works; this page only shows and releases (docs/03-products/AORMS_WORKS.md).
 */
export default async function WorksPage() {
  const supabase = await createClient();
  const [{ data: projects, error }, { data: versions }, { data: rateBooks }] = await Promise.all([
    supabase.from("works_projects").select("id, head_seq, updated_at, lease_expires_at, project_offices(ref, title)").order("updated_at", { ascending: false }),
    supabase.from("works_versions").select("id, works_project_id, kind, version, summary, client_visible, contractor_visible, storage_key, created_at").order("created_at", { ascending: false }),
    supabase.from("works_rate_versions").select("id, name, notes, revision, item_count, is_active, updated_at").order("updated_at", { ascending: false }),
  ]);
  const rows = projects ?? [];
  const one = <T,>(v: T | T[] | null): T | null => (Array.isArray(v) ? (v[0] ?? null) : v);

  return (
    <Grid>
      <Column sm={4} md={8} lg={16}>
        <PageHeader title="AORMS-Works · Costing" result="Estimation and costing, done in AORMS-Works." description="Projects synced from AORMS-Works, their issued versions, and what has been released to the client." />
        <div className="aorms-bigstat-row">
          <BigStat value={rows.length} label="Projects in AORMS-Works" />
          <BigStat value={(versions ?? []).length} label="Versions" active />
          <BigStat value={(versions ?? []).filter((v) => v.client_visible).length} label="Released to clients" />
        </div>
        {error && <p className="cds--type-body-01" style={{ color: "var(--cds-support-error)" }}>Couldn&apos;t load AORMS-Works projects: {error.message}</p>}
        {rows.length === 0 && !error && (
          <p className="cds--type-body-01" style={{ color: "var(--cds-text-secondary)" }}>
            No project has been pushed from AORMS-Works yet. Sign in to AORMS-Works with your AORMS account, open a project online, or push a local project online.
          </p>
        )}
        <section style={{ marginBottom: "2rem" }}>
          <h2 className="cds--type-heading-02" style={{ marginBottom: "0.5rem" }}>Shared rate books</h2>
          <p className="cds--type-helper-text-01" style={{ color: "var(--cds-text-secondary)", marginBottom: "0.5rem" }}>
            The rate books every AORMS-Works seat in this studio prices from. Edited and published in AORMS-Works; shown here read-only.
          </p>
          <Table aria-label="Shared rate books" size="sm" className="aorms-table-spaced">
            <TableHead>
              <TableRow>
                <TableHeader>Rate book</TableHeader>
                <TableHeader className="aorms-num">Items</TableHeader>
                <TableHeader className="aorms-num">Revision</TableHeader>
                <TableHeader>Updated</TableHeader>
                <TableHeader>Status</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {(rateBooks ?? []).map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{r.name}{r.notes ? ` — ${r.notes}` : ""}</TableCell>
                  <TableCell className="aorms-num">{r.item_count}</TableCell>
                  <TableCell className="aorms-num">{r.revision}</TableCell>
                  <TableCell>{day(r.updated_at)}</TableCell>
                  <TableCell>{r.is_active ? <Tag type="green" size="sm">Active</Tag> : <span className="cds--type-helper-text-01">—</span>}</TableCell>
                </TableRow>
              ))}
              {(rateBooks ?? []).length === 0 && (
                <TableRow>
                  <TableCell colSpan={5}><p className="cds--type-body-01" style={{ color: "var(--cds-text-secondary)" }}>No rate book published from AORMS-Works yet.</p></TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </section>
        {rows.map((p) => {
          const po = one(p.project_offices as { ref: string; title: string } | { ref: string; title: string }[] | null);
          const vs = (versions ?? []).filter((v) => v.works_project_id === p.id);
          const editing = !!p.lease_expires_at && new Date(p.lease_expires_at) > new Date();
          return (
            <section key={p.id} style={{ marginBottom: "2rem" }}>
              <h2 className="cds--type-heading-02" style={{ marginBottom: "0.5rem" }}>
                {po?.title ?? "Project"} <span className="cds--type-helper-text-01">{po?.ref}</span>{" "}
                {editing && <Tag type="blue" size="sm">Being edited in AORMS-Works</Tag>}
              </h2>
              <p className="cds--type-helper-text-01" style={{ color: "var(--cds-text-secondary)", marginBottom: "0.5rem" }}>
                Synced {day(p.updated_at)} · change {p.head_seq}
              </p>
              <Table aria-label={`Versions for ${po?.title ?? "project"}`} size="sm" className="aorms-table-spaced">
                <TableHead>
                  <TableRow>
                    <TableHeader>Version</TableHeader>
                    <TableHeader>Figure from AORMS-Works</TableHeader>
                    <TableHeader>Issued</TableHeader>
                    <TableHeader>File</TableHeader>
                    <TableHeader>Client</TableHeader>
                    <TableHeader>Contractor</TableHeader>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {vs.map((v) => {
                    const s = v.summary as Record<string, unknown>;
                    const figure = inr(s.grandTotalPaise) ?? inr(s.netPaise) ?? inr(s.finalValuePaise) ?? "—";
                    const releasable = ["estimate", "schedule"].includes(v.kind);
                    return (
                      <TableRow key={v.id}>
                        <TableCell>{KIND_LABEL[v.kind] ?? v.kind} · v{v.version}</TableCell>
                        <TableCell className="aorms-num">{figure}</TableCell>
                        <TableCell>{day(v.created_at)}</TableCell>
                        <TableCell>{v.storage_key ? <a href={`/api/contractor-file?t=works&id=${v.id}`}>Download</a> : "—"}</TableCell>
                        <TableCell>
                          {releasable ? <WorksReleaseButton versionId={v.id} visible={v.client_visible} /> : <span className="cds--type-helper-text-01">Staff only</span>}
                        </TableCell>
                        <TableCell>
                          {["bbs", "schedule"].includes(v.kind) ? <WorksReleaseButton versionId={v.id} visible={v.contractor_visible} audience="contractor" /> : v.kind === "ipc" ? <span className="cds--type-helper-text-01">Their own bill</span> : <span className="cds--type-helper-text-01">—</span>}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {vs.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6}><p className="cds--type-body-01" style={{ color: "var(--cds-text-secondary)" }}>No version issued from AORMS-Works yet.</p></TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </section>
          );
        })}
      </Column>
    </Grid>
  );
}
