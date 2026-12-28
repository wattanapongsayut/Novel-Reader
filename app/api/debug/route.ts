import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const dbUrl = process.env.DATABASE_URL || "";
  let host = "not-set";
  let hasPassword = false;
  let username = "not-set";

  try {
    const parsed = new URL(dbUrl);
    host = parsed.host;
    username = parsed.username || "not-set";
    hasPassword = !!parsed.password;
  } catch {
    host = "invalid-url";
  }

  return NextResponse.json({
    databaseUrlHost: host,
    databaseUrlUsername: username,
    databaseUrlHasPassword: hasPassword,
    nodeEnv: process.env.NODE_ENV,
    vercelEnv: process.env.VERCEL_ENV || "unknown",
  });
}
