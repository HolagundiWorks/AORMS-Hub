import { afterEach, describe, expect, it } from "vitest";
import { mailerConfigured, sendEmail } from "../lib/email/send";

const saved = { ...process.env };
afterEach(() => {
  process.env = { ...saved };
});

describe("sendEmail", () => {
  it("reports not-sent (never pretends) when SMTP isn't configured", async () => {
    delete process.env.SMTP_HOST;
    expect(mailerConfigured()).toBe(false);
    const r = await sendEmail({ to: "a@b.co", subject: "s", text: "t" });
    expect(r.sent).toBe(false);
  });
});
