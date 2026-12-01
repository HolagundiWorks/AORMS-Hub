import { NextResponse } from "next/server";
import { reportError } from "../../../../lib/observability";
import { verifyWebhookSignature } from "../../../../lib/platform/razorpay";
import { createServiceRoleClient } from "../../../../lib/platform/service";
import { applyCapturedConnectDexPayment } from "../../../../lib/platform/connectdex-payment";

/**
 * Razorpay webhook — the durable source of truth for ConnectDeX Partners onboarding fees (Company), per lib/actions/connectdex.ts's
 * header comment. Software licences and their payments were removed from the suite (ADR-0013). Configure this URL
 * (https://aorms.in/api/razorpay/webhook) in Razorpay's dashboard under Settings → Webhooks, select at minimum `payment.captured` and
 * `payment.failed`, and set RAZORPAY_WEBHOOK_SECRET to that webhook's secret (a different secret from RAZORPAY_KEY_SECRET).
 *
 * No Supabase Auth session involved at all — server-to-server, same shape
 * as app/api/calendar/[token]/route.ts's own "the token/signature IS the
 * entire authorization check" reasoning, except here the "token" is an
 * HMAC over the raw body rather than a stored per-user secret.
 *
 * Reads the raw body via request.text() (not request.json()) because
 * signature verification needs the exact bytes Razorpay sent — a
 * JSON.parse → JSON.stringify round-trip is not guaranteed byte-identical
 * (key order, whitespace) and would make a genuine request's signature
 * fail to verify.
 *
 */
export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature");

  if (!signature || !verifyWebhookSignature({ rawBody, signature })) {
    // 400, not 401/403 — Razorpay's own docs recommend a 4xx here so it
    // doesn't endlessly retry a request that will never verify (a genuine
    // signature mismatch, as opposed to a transient failure on our side).
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  let event: {
    event?: string;
    payload?: { payment?: { entity?: { id?: string; order_id?: string; status?: string } } };
  };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const payment = event.payload?.payment?.entity;
  const orderId = payment?.order_id;
  const paymentId = payment?.id;

  // 2026-09-14 — replay defense-in-depth. Keyed on event type + Razorpay's
  // own stable payment id (see the migration's own header comment for why
  // not a "Razorpay event id" — no such stable field exists in the
  // documented payload shape). A unique-violation on this insert means
  // "already processed this exact event" — short-circuit with 200 (not an
  // error; Razorpay should stop retrying) without touching the business
  // logic below at all. Additive to that logic's own status!=='CAPTURED'
  // idempotency check, not a replacement for it.
  let dedupKey: string | null = null;
  if (paymentId && (event.event === "payment.captured" || event.event === "payment.failed")) {
    const dedupService = createServiceRoleClient();
    dedupKey = `${event.event}:${paymentId}`;
    const { error: dedupError } = await dedupService.from("razorpay_webhook_events").insert({ dedup_key: dedupKey });
    if (dedupError) {
      // 23505 = unique_violation — a genuine replay, not a real error.
      if (dedupError.code === "23505") return NextResponse.json({ ok: true, replay: true });
      // Any other failure (e.g. a transient DB error): fail closed on the
      // dedup check itself would silently drop a real payment event, so
      // fall through and process normally rather than block on this
      // additive safety layer.
    }
  }

  // Process inside try/catch (2026-10-01 audit): the dedup row above is written BEFORE
  // the business logic, so a failure here used to leave the row behind and Razorpay's
  // retry would then be dropped as a "replay" — a captured payment never applied. On
  // failure: remove the dedup row, report/alert, and return 500 so Razorpay retries.
  try {
    if (event.event === "payment.captured" && orderId && paymentId) {
      const platformService = createServiceRoleClient();
      const { data: connectDexRow } = await platformService
        .schema("connectdex")
        .from("connectdex_payments")
        .select("id, company_id, status")
        .eq("razorpay_order_id", orderId)
        .maybeSingle();
      // Idempotent against the client-side confirmation's fast path: a payment already applied is not applied again.
      if (connectDexRow && connectDexRow.status !== "CAPTURED") {
        await applyCapturedConnectDexPayment(platformService, { ...connectDexRow, razorpay_payment_id: paymentId });
      }
    } else if (event.event === "payment.failed" && orderId) {
      await createServiceRoleClient()
        .schema("connectdex")
        .from("connectdex_payments")
        .update({ status: "FAILED", updated_at: new Date().toISOString() })
        .eq("razorpay_order_id", orderId);
    }
  } catch (e) {
    if (dedupKey) await createServiceRoleClient().from("razorpay_webhook_events").delete().eq("dedup_key", dedupKey);
    await reportError("razorpay-webhook", e, { event: event.event, orderId, paymentId });
    return NextResponse.json({ error: "Processing failed — will retry" }, { status: 500 });
  }

  // Always 200 for a signature-verified, recognized request — Razorpay
  // retries on non-2xx, and an event type this handler doesn't act on yet
  // (e.g. payment.authorized) isn't a failure, just a no-op.
  return NextResponse.json({ ok: true });
}
