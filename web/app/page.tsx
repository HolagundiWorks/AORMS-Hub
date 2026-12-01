import { redirect } from "next/navigation";
import { createClient } from "../lib/supabase/server";
import { roleHome } from "../lib/auth/role-home";

/**
 * The root sends a signed-in user to their home and everyone else to sign-in. AORMS-Hub is in development (owner, 2026-12-01):
 * there is no public site, so there are no marketing, blog or legal pages.
 */
export default async function RootPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (data?.claims) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user?.id ?? "").maybeSingle();
    redirect(roleHome(profile?.role) ?? "/login");
  }
  redirect("/login");
}
