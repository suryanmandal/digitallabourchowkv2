const MAX_SAMPLES_PER_ROUTE = 200;

interface LatencySample {
  durationMs: number;
  statusCode: number;
  timestamp: number;
}

export interface RouteLatencyStats {
  route: string;
  count: number;
  errorCount: number;
  minMs: number;
  p50Ms: number;
  p95Ms: number;
  p99Ms: number;
  avgMs: number;
  maxMs: number;
  lastMs: number;
  lastUpdated: string;
}

export interface LatencySummary {
  totalRequests: number;
  totalErrors: number;
  overallP50Ms: number;
  overallP95Ms: number;
  overallP99Ms: number;
  uptimeSeconds: number;
  routes: RouteLatencyStats[];
}

type LatencyStore = Map<string, LatencySample[]>;

const globalForLatency = globalThis as unknown as {
  __dlcLatencyStore?: LatencyStore;
  __dlcProcessStartedAt?: number;
};

const latencyStore: LatencyStore =
  globalForLatency.__dlcLatencyStore ?? new Map<string, LatencySample[]>();

if (!globalForLatency.__dlcLatencyStore) {
  globalForLatency.__dlcLatencyStore = latencyStore;
}

const processStartedAt =
  globalForLatency.__dlcProcessStartedAt ?? Date.now();

if (!globalForLatency.__dlcProcessStartedAt) {
  globalForLatency.__dlcProcessStartedAt = processStartedAt;
}

function roundMs(value: number): number {
  return Math.round(value * 100) / 100;
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = Math.min(
    sorted.length - 1,
    Math.max(0, Math.ceil((p / 100) * sorted.length) - 1)
  );
  return roundMs(sorted[idx]);
}

export function recordLatency(
  routeKey: string,
  durationMs: number,
  statusCode: number
): void {
  const safeDuration = Number.isFinite(durationMs)
    ? Math.max(0.1, roundMs(durationMs))
    : 0.1;

  const existing = latencyStore.get(routeKey) ?? [];
  existing.push({
    durationMs: safeDuration,
    statusCode,
    timestamp: Date.now(),
  });

  if (existing.length > MAX_SAMPLES_PER_ROUTE) {
    existing.splice(0, existing.length - MAX_SAMPLES_PER_ROUTE);
  }

  latencyStore.set(routeKey, existing);
}

/**
 * Wraps a Next.js Route Handler, records execution latency, and attaches
 * standard Server-Timing and X-Response-Time headers for every response path.
 */
export async function withRouteLatency<T extends Response>(
  routeKey: string,
  handler: () => Promise<T>
): Promise<T> {
  const startedAt = performance.now();
  const response = await handler();
  const elapsedMs = Math.max(
    0.1,
    roundMs(performance.now() - startedAt)
  );

  recordLatency(routeKey, elapsedMs, response.status);
  response.headers.set(
    "Server-Timing",
    `app;dur=${elapsedMs.toFixed(1)};desc="${routeKey}"`
  );
  response.headers.set("X-Response-Time", `${elapsedMs.toFixed(1)}ms`);
  return response;
}

export function getLatencySummary(): LatencySummary {
  const routes: RouteLatencyStats[] = [];
  const allDurations: number[] = [];
  let totalRequests = 0;
  let totalErrors = 0;

  for (const [route, samples] of latencyStore.entries()) {
    if (samples.length === 0) continue;

    const durations = samples.map((s) => s.durationMs);
    const sorted = [...durations].sort((a, b) => a - b);
    const sum = durations.reduce((acc, v) => acc + v, 0);
    const errorCount = samples.filter((s) => s.statusCode >= 500).length;
    const last = samples[samples.length - 1];

    totalRequests += samples.length;
    totalErrors += errorCount;
    allDurations.push(...durations);

    routes.push({
      route,
      count: samples.length,
      errorCount,
      minMs: roundMs(sorted[0]),
      p50Ms: percentile(sorted, 50),
      p95Ms: percentile(sorted, 95),
      p99Ms: percentile(sorted, 99),
      avgMs: roundMs(sum / samples.length),
      maxMs: roundMs(sorted[sorted.length - 1]),
      lastMs: roundMs(last.durationMs),
      lastUpdated: new Date(last.timestamp).toISOString(),
    });
  }

  routes.sort((a, b) => b.p95Ms - a.p95Ms);
  const allSorted = [...allDurations].sort((a, b) => a - b);

  return {
    totalRequests,
    totalErrors,
    overallP50Ms: percentile(allSorted, 50),
    overallP95Ms: percentile(allSorted, 95),
    overallP99Ms: percentile(allSorted, 99),
    uptimeSeconds: Math.floor((Date.now() - processStartedAt) / 1000),
    routes,
  };
}
