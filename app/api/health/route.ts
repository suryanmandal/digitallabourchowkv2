import { NextResponse } from "next/server";
import { withRouteLatency } from "@/lib/latency-tracker";

export const dynamic = "force-dynamic";

// GET /api/health — Lightweight liveness endpoint for AWS App Runner / ALB / Uptime probes
export async function GET() {
  return withRouteLatency("GET /api/health", async () => {
    return NextResponse.json(
      {
        status: "ok",
        service: "dlc-website-v2",
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  });
}
