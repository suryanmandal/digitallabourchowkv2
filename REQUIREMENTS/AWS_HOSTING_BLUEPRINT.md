# Digital Labour Chowk (`dlc-website-v2`) — AWS Production Hosting Blueprint

This project is a **full-stack Next.js 15 App Router SSR application** (`/api/*` Route Handlers, Edge `middleware.ts`, `/dlc-hq` authentication, and `next/image` optimization). It requires a Node.js / Next.js SSR compute runtime on AWS rather than static-only S3 hosting.

---

## Which AWS File Should You Upload?

| AWS Hosting Option | Blueprint File Created | Best For | Effort |
| :--- | :--- | :--- | :--- |
| **1. AWS CloudFormation** *(1-click Stack Upload)* | [`infra/aws-cloudformation-blueprint.yaml`](../infra/aws-cloudformation-blueprint.yaml) | Provisioning App Runner + Auto-Scaling + `/api/health` + CloudWatch 5xx Alarms via **AWS CloudFormation → Create stack → Upload a template file** | **Low (Recommended)** |
| **2. AWS Amplify Hosting** *(Vercel-like AWS UI)* | [`amplify.yml`](../amplify.yml) | Connecting GitHub directly in **AWS Amplify Console** with automatic Next.js 15 SSR, CDN caching, preview branches, and `.env.production` SSR injection | **Lowest** |
| **3. AWS App Runner Console** *(Source / GitHub)* | [`apprunner.yaml`](../apprunner.yaml) | Connecting GitHub directly inside **AWS App Runner** using repo config | **Low** |
| **4. AWS ECS Fargate / ECR / EC2** *(Container)* | [`Dockerfile`](../Dockerfile) + [`.dockerignore`](../.dockerignore) | Enterprise VPC isolation, custom ALB/WAF rules, and minimal `NEXT_STANDALONE=true` Alpine image | **Medium** |

> [!WARNING]
> **Why S3 + CloudFront Static Hosting (`output: 'export'`) is NOT compatible:**  
> Static S3 hosting cannot execute server Route Handlers (`/api/contact`, `/api/blogs`, `/api/dlc-hq/*`, `/api/upload`), Edge auth `middleware.ts`, or server-side Supabase queries (`SUPABASE_SERVICE_ROLE_KEY` would be exposed or non-functional). Always use **AWS Amplify (WEB_COMPUTE SSR)**, **AWS App Runner**, or **ECS Fargate**.

---

## Pre-Upload Checklist (Run Once Before AWS Deploy)

1. **Create Missing Production Tables in Supabase SQL Editor**:
   - `admin_users` (from `lib/admin-store.ts` `ADMIN_USERS_SQL_SCHEMA`) so `/dlc-hq` logins persist across stateless AWS containers.
   - `site_settings` (optional migration target for `/api/event-banner`, since container filesystems are ephemeral).
2. **Collect Required AWS Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` *(Mark secret / `NoEcho`)*
   - `ADMIN_SESSION_SECRET` *(32–64+ char random hex string; mark secret / `NoEcho`)*
   - `NEXT_PUBLIC_GOOGLE_SHEET_URL` *(Optional)*

---

## Step-by-Step Deployment Paths

### Path A: Deploy via AWS CloudFormation Blueprint Upload (Recommended IaC)
1. Open **AWS App Runner Console → GitHub connections → Create connection**, authorize `suryanmandal/digitallabourchowkv2`, and copy the **Connection ARN**.
2. Open **AWS CloudFormation Console → Create stack → With new resources (standard)**.
3. Select **Upload a template file** and upload `dlc-website-v2/infra/aws-cloudformation-blueprint.yaml`.
4. Fill in `GitHubConnectionArn`, `SupabaseUrl`, `SupabaseAnonKey`, `SupabaseServiceRoleKey`, and `AdminSessionSecret`.
5. Submit stack → once `CREATE_COMPLETE`, open the `ServiceUrl` output and verify `GET /api/health` returns `200 OK`.

### Path B: Deploy via AWS Amplify Hosting (Fastest Console Setup)
1. Open **AWS Amplify Console → Create new app → Host web app → GitHub**.
2. Select `suryanmandal/digitallabourchowkv2` (`main` branch). Amplify auto-detects [`amplify.yml`](../amplify.yml) and `Next.js - SSR` (`WEB_COMPUTE`).
3. Under **App settings → Environment variables**, add all 4 required variables above.
4. Click **Save and deploy**. *(Note: `amplify.yml` writes `.env.production` during `preBuild` so Next.js 15 SSR routes receive `ADMIN_SESSION_SECRET` and `SUPABASE_SERVICE_ROLE_KEY` at runtime.)*

### Path C: Deploy via Docker (`Dockerfile` → Amazon ECR / ECS Fargate)
```bash
cd dlc-website-v2
docker build -t dlc-website-v2:latest .
docker run -p 3001:3001 \
  -e NEXT_PUBLIC_SUPABASE_URL=... \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY=... \
  -e SUPABASE_SERVICE_ROLE_KEY=... \
  -e ADMIN_SESSION_SECRET=... \
  dlc-website-v2:latest
```
Push the built image to Amazon ECR and point an ECS Fargate service or App Runner container service at port `3001` with health check `/api/health`.
