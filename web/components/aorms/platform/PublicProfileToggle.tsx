import NextLink from "next/link";
import { Button, Stack, Tag } from "@carbon/react";
import { setPublicProfile } from "../../../lib/actions/account-profile";

/** Opt-in switch for the public profile (/p/<handle>). */
export function PublicProfileToggle({ handle, enabled }: { handle: string; enabled: boolean }) {
  return (
    <Stack gap={4}>
      <p className="cds--type-body-01">
        A public page showing your name, photo, COA number, qualifications, certificate titles and Studio history. No files, contact details or
        pay information are ever shown. It is off unless you turn it on.
      </p>
      <Stack gap={3} orientation="horizontal" style={{ alignItems: "center" }}>
        <Tag type={enabled ? "green" : "gray"} size="md">
          {enabled ? "Public" : "Private"}
        </Tag>
        {enabled && (
          <NextLink href={`/p/${handle}`} className="cds--link">
            View public page →
          </NextLink>
        )}
      </Stack>
      <form action={setPublicProfile}>
        <input type="hidden" name="enable" value={enabled ? "0" : "1"} />
        <Button type="submit" kind={enabled ? "tertiary" : "primary"} size="sm">
          {enabled ? "Make private" : "Make public"}
        </Button>
      </form>
    </Stack>
  );
}
