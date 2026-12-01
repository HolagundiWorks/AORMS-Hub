import { NextResponse } from "next/server";
import { WORKS_CONTRACT_VERSION } from "../../../../../lib/works/contract";

/** GET (no auth): what the AORMS-Works client needs to talk to this deployment. The URL and anon key are the public ones the web app ships. */
export async function GET() {
  return NextResponse.json({
    contract: WORKS_CONTRACT_VERSION,
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? null,
    supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? null,
    endpoints: { login: "/api/works/v1/auth/login", session: "/api/works/v1/session", projects: "/api/works/v1/projects" },
    limits: { rowBatch: 500, maxRowsPerProject: 20000, maxFileBytes: 25 * 1024 * 1024, leaseSeconds: 120 },
  });
}
