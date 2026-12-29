import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// GET /api/health — Lightweight liveness endpoint for AWS App Runner / ALB / Uptime probes
export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "dlc-website-v2",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
