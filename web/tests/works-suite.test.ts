import { describe, expect, it } from "vitest";
import { AddVersionBody, SessionBody, UploadInitBody } from "../lib/works/contract";
import { checkWorksUpload } from "../lib/works/files";

describe("AORMS-Works sign-in contract", () => {
  it("takes an optional client label and nothing else", () => {
    expect(SessionBody.parse({})).toEqual({});
    expect(SessionBody.parse({ clientLabel: "AORMS-Works 1.0 · PC" }).clientLabel).toBe("AORMS-Works 1.0 · PC");
  });
  it("refuses an over-long client label", () => {
    expect(SessionBody.safeParse({ clientLabel: "x".repeat(121) }).success).toBe(false);
  });
  it("accepts the cad_bridge version kind for versions and uploads", () => {
    expect(AddVersionBody.safeParse({ kind: "cad_bridge", contentHash: "a".repeat(64), summary: { drawing_id: "d1" }, storageKey: "f/p/cad_bridge/x.json" }).success).toBe(true);
    expect(UploadInitBody.safeParse({ kind: "cad_bridge", contentType: "application/json", sizeBytes: 100, sha256: "a".repeat(64) }).success).toBe(true);
    expect(AddVersionBody.safeParse({ kind: "nope", contentHash: "a".repeat(64) }).success).toBe(false);
  });
  it("allows the bridge JSON as an upload, still not arbitrary types", () => {
    expect(checkWorksUpload({ contentType: "application/json", sizeBytes: 1000, sha256: "a".repeat(64) })).toEqual({ ok: true, ext: "json" });
    expect(checkWorksUpload({ contentType: "text/html", sizeBytes: 1000, sha256: "a".repeat(64) }).ok).toBe(false);
  });
});
