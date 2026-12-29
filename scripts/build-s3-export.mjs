#!/usr/bin/env node
/**
 * Builds a clean static S3-ready bundle (`./out/`) in an isolated temp workspace
 * so Vercel / Amplify SSR routes (`app/api/*`, `app/dlc-hq/*`, `middleware.ts`)
 * remain untouched in the main repository.
 *
 * Usage:
 *   NEXT_PUBLIC_API_BASE_URL=https://digitallabourchowkv2.vercel.app node scripts/build-s3-export.mjs
 */

import fs from "fs";
import os from "os";
import path from "path";
import { execSync } from "child_process";

const ROOT = process.cwd();
const TEMP_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "dlc-s3-build-"));
const OUT_DEST = path.join(ROOT, "out");

function copyProjectForExport(src, dest) {
  const skip = new Set(["node_modules", ".next", "out", ".git", "infra"]);
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyProjectForExport(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function removeIfExists(target) {
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
  }
}

function rewriteClientApiCalls(dir, apiBaseUrl) {
  const cleanBase = apiBaseUrl.replace(/\/+$/, "");
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      rewriteClientApiCalls(full, cleanBase);
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      const original = fs.readFileSync(full, "utf8");
      const updated = original
        .replace(/fetch\((["'])\/api\//g, `fetch($1${cleanBase}/api/`)
        .replace(/fetch\((`)\/api\//g, `fetch($1${cleanBase}/api/`);
      if (updated !== original) {
        fs.writeFileSync(full, updated, "utf8");
      }
    }
  }
}

console.log(`==> Preparing isolated S3 static export in ${TEMP_DIR}`);
try {
  copyProjectForExport(ROOT, TEMP_DIR);

  // Symlink node_modules so no duplicate install is needed
  const nmSrc = path.join(ROOT, "node_modules");
  if (fs.existsSync(nmSrc)) {
    fs.symlinkSync(nmSrc, path.join(TEMP_DIR, "node_modules"), "dir");
  }

  // Strip server-only files incompatible with `output: 'export'`
  removeIfExists(path.join(TEMP_DIR, "app", "api"));
  removeIfExists(path.join(TEMP_DIR, "app", "dlc-hq"));
  removeIfExists(path.join(TEMP_DIR, "middleware.ts"));

  // Convert /blog/[slug] Client Component page to Server Wrapper + generateStaticParams()
  const blogSlugDir = path.join(TEMP_DIR, "app", "blog", "[slug]");
  const blogSlugPage = path.join(blogSlugDir, "page.tsx");
  if (fs.existsSync(blogSlugPage)) {
    fs.renameSync(blogSlugPage, path.join(blogSlugDir, "ArticleClient.tsx"));
    const blogsJsonPath = path.join(ROOT, "data", "blogs.json");
    let slugs = [];
    if (fs.existsSync(blogsJsonPath)) {
      const parsed = JSON.parse(fs.readFileSync(blogsJsonPath, "utf8"));
      slugs = parsed.map((b) => b.slug).filter(Boolean);
    }
    const wrapperSource = `import ArticleClient from "./ArticleClient";

export function generateStaticParams() {
  const slugs = ${JSON.stringify(slugs)};
  return slugs.map((slug) => ({ slug }));
}

export default function SingleBlogPage() {
  return <ArticleClient />;
}
`;
    fs.writeFileSync(blogSlugPage, wrapperSource, "utf8");
  }

  // Optional external API base URL so static S3 site posts leads & reads blogs from Vercel/App Runner
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (apiBaseUrl) {
    console.log(`==> Pointing client /api/* requests to ${apiBaseUrl}`);
    rewriteClientApiCalls(path.join(TEMP_DIR, "app"), apiBaseUrl);
    rewriteClientApiCalls(path.join(TEMP_DIR, "components"), apiBaseUrl);
  }

  // Write static-export next.config.mjs inside temp workspace
  const staticConfig = `/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};
export default nextConfig;
`;
  fs.writeFileSync(path.join(TEMP_DIR, "next.config.mjs"), staticConfig, "utf8");

  console.log("==> Running Next.js static export build (`out/`)...");
  execSync("npx next build", {
    cwd: TEMP_DIR,
    stdio: "inherit",
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  });

  const builtOut = path.join(TEMP_DIR, "out");
  removeIfExists(OUT_DEST);
  fs.cpSync(builtOut, OUT_DEST, { recursive: true });
  console.log(`==> Static S3 bundle ready at ${OUT_DEST}`);
} finally {
  removeIfExists(TEMP_DIR);
}
