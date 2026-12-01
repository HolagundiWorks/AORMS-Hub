#!/usr/bin/env node
/**
 * One-time move of AORMS-Works version files into the `works` storage bucket (migration 0113).
 *
 *   NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/move-works-files.mjs <old-bucket-id> [--apply]
 *
 * The old bucket's id is listed in docs/LEGACY-NAMES.md. Without --apply the script only lists what it would copy.
 * With --apply it copies every object to the same path in `works`, checks each copy's size, removes the originals,
 * and then removes the empty old bucket. Paths do not change, so works_versions.storage_key needs no update.
 */
import { createClient } from "@supabase/supabase-js";

const [oldBucket, flag] = process.argv.slice(2);
const apply = flag === "--apply";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!oldBucket || !url || !key) {
  console.error("Usage: NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/move-works-files.mjs <old-bucket-id> [--apply]");
  process.exit(2);
}
const NEW_BUCKET = "works";
const supabase = createClient(url, key, { auth: { persistSession: false } });

/** Every object path under a prefix (storage lists one folder level at a time). */
async function listAll(bucket, prefix = "") {
  const out = [];
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await supabase.storage.from(bucket).list(prefix, { limit: 1000, offset });
    if (error) throw new Error(`list ${bucket}/${prefix}: ${error.message}`);
    for (const item of data) {
      const path = prefix ? `${prefix}/${item.name}` : item.name;
      if (item.id === null) out.push(...(await listAll(bucket, path)));
      else out.push({ path, size: item.metadata?.size ?? null, type: item.metadata?.mimetype ?? "application/octet-stream" });
    }
    if (data.length < 1000) return out;
  }
}

const objects = await listAll(oldBucket);
console.log(`${objects.length} object(s) in ${oldBucket}`);
if (!apply) {
  for (const o of objects) console.log(`  would copy ${o.path} (${o.size ?? "?"} bytes)`);
  console.log("Dry run. Add --apply to copy, verify and remove.");
  process.exit(0);
}

for (const o of objects) {
  const { data: blob, error: dl } = await supabase.storage.from(oldBucket).download(o.path);
  if (dl) throw new Error(`download ${o.path}: ${dl.message}`);
  const { error: up } = await supabase.storage.from(NEW_BUCKET).upload(o.path, blob, { contentType: o.type, upsert: true });
  if (up) throw new Error(`upload ${o.path}: ${up.message}`);
  console.log(`  copied ${o.path}`);
}

const copied = new Map((await listAll(NEW_BUCKET)).map((o) => [o.path, o.size]));
const missing = objects.filter((o) => !copied.has(o.path) || (o.size !== null && copied.get(o.path) !== o.size));
if (missing.length > 0) {
  console.error(`Not removing the old bucket: ${missing.length} object(s) did not copy intact:`, missing.map((o) => o.path));
  process.exit(1);
}

for (let i = 0; i < objects.length; i += 100) {
  const { error } = await supabase.storage.from(oldBucket).remove(objects.slice(i, i + 100).map((o) => o.path));
  if (error) throw new Error(`remove from ${oldBucket}: ${error.message}`);
}
const { error: rm } = await supabase.storage.deleteBucket(oldBucket);
if (rm) throw new Error(`remove bucket ${oldBucket}: ${rm.message}`);
console.log(`Moved ${objects.length} object(s) to ${NEW_BUCKET} and removed ${oldBucket}.`);
