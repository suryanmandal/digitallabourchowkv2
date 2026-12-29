import { NextResponse } from "next/server";
import { requireAdminPermission } from "@/lib/admin-store";
import { getLatencySummary, withRouteLatency } from "@/lib/latency-tracker";

export const dynamic = "force-dynamic";

// GET /api/dlc-hq/latency — Protected P50/P95/P99 latency telemetry ("overview" permission required)
export async function GET() {
  return withRouteLatency("GET /api/dlc-hq/latency", async () => {
    const auth = await requireAdminPermission("overview");
    if ("errorResponse" in auth) return auth.errorResponse;

    const summary = getLatencySummary();
    return NextResponse.json(
      { success: true, summary },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  });
}
