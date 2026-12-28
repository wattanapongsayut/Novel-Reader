import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    adminUsernameSet: !!process.env.ADMIN_USERNAME,
    adminPasswordSet: !!process.env.ADMIN_PASSWORD,
    adminUsernameValue: process.env.ADMIN_USERNAME || "not-set",
    nodeEnv: process.env.NODE_ENV,
  });
}
