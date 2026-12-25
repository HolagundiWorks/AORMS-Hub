/**
 * Wire contract for /api/works/v1 (version below). Mirrored into AORMS-Works as docs/SYNC-CONTRACT.md; a breaking change bumps
 * WORKS_CONTRACT_VERSION. Take-off rows are schemaless string dictionaries in AORMS-Works, so `fields` is a string→string map and
 * the client mints a stable `row_id` (the `_rid` field) for each row on first sync.
 */
import { z } from "zod";

export const WORKS_CONTRACT_VERSION = "2026-12-works-1";

/** Sections of a `.bbsproj` v17 that carry rows (everything else lives in project `settings`). */
export const WORKS_SECTIONS = [
  "columns", "beams", "pedestals", "lintels", "slabs", "footings", "walls", "stairs", "masonry", "masonry_openings",
  "plaster", "finish_propose", "pcc", "earthwork", "ssm", "shuttering", "flooring", "painting", "waterproofing", "dpc",
  "coping", "screed", "vdf", "skirting", "parapet", "plinth_protection", "doors", "windows",
  "schedule_activities", "contracts", "contract_lines", "bills", "bill_lines", "transactions", "documents",
  "suppliers", "warehouses", "orders", "grns", "issues", "sites", "resources", "employees", "payroll", "link_rules",
] as const;

export const WorksRow = z.object({
  section: z.enum(WORKS_SECTIONS),
  row_id: z.string().min(1).max(64),
  // Scalars, plus nested JSON where AORMS-Works' own model nests (schedule activity `links[]`); one row stays under 64 KB.
  fields: z.record(z.string(), z.unknown()).refine((f) => JSON.stringify(f).length <= 65536, "Row too large."),
  deleted: z.boolean().optional(),
});
export type WorksRow = z.infer<typeof WorksRow>;

export const PushRowsBody = z.object({ rows: z.array(WorksRow).max(2000) });
export const PushProjectBody = z.object({
  projectOfficeId: z.string().uuid(),
  formatVersion: z.number().int().min(1).max(1000).default(17),
  settings: z.record(z.string(), z.unknown()).default({}),
  rows: z.array(WorksRow).max(20000).default([]),
});
export const AddVersionBody = z.object({
  kind: z.enum(["estimate", "boq", "bbs", "schedule", "running_bill", "ipc", "final_account", "joint_measurement", "cad_bridge"]),
  contentHash: z.string().min(8).max(128),
  summary: z.record(z.string(), z.unknown()).default({}),
  storageKey: z.string().max(300).nullish(),
});
/** One active AORMS-Works session per user; signing in again replaces the previous session. */
export const SessionBody = z.object({ clientLabel: z.string().max(120).optional() });

export const ROW_BATCH = 500;

export const UploadInitBody = z.object({
  kind: z.enum(["estimate", "boq", "bbs", "schedule", "running_bill", "ipc", "final_account", "joint_measurement", "cad_bridge"]),
  contentType: z.string().max(120),
  sizeBytes: z.number().int(),
  sha256: z.string().length(64),
});

/** AORMS-Works drawing tasks / notes (additive; no contract version bump — old clients never call these). */
export const WORKS_TASK_STATUSES = ["TODO", "IN_PROGRESS", "BLOCKED", "DONE"] as const;
export const TaskStatusBody = z.object({ status: z.enum(WORKS_TASK_STATUSES) });
export const NoteCreateBody = z.object({
  body: z.string().trim().min(1).max(2000),
  x: z.number().finite().min(-1e12).max(1e12),
  y: z.number().finite().min(-1e12).max(1e12),
});
export const NotePatchBody = z
  .object({ body: z.string().trim().min(1).max(2000).optional(), status: z.enum(["OPEN", "RESOLVED"]).optional() })
  .refine((b) => b.body !== undefined || b.status !== undefined, "Nothing to change.");
export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
