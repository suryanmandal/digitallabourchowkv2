# Digital Labour Chowk (`dlc-website-v2`) — AWS S3 + CloudFront & GitHub Auto-Deploy Guide

Use this guide when your manager wants to host **strictly on AWS S3 + CloudFront** while pushing updates automatically from GitHub (`main`).

---

## Files Included

1. **[`infra/aws-s3-cloudfront-blueprint.yaml`](../infra/aws-s3-cloudfront-blueprint.yaml)** — **Upload this 1 file to AWS CloudFormation Console**.  
   It automatically creates:
   - Private S3 bucket (`dlc-website-v2-<account>-<region>`)
   - CloudFront CDN (`PriceClass_200` covering India PoPs: Mumbai, Delhi, Chennai, Hyderabad)
   - CloudFront URL-rewrite function (maps `/about-us` → `/about-us.html`, `/cost-estimator` → `/cost-estimator.html`, `/404.html`)
   - Dedicated IAM Deploy User (`dlc-website-v2-github-deployer`) for GitHub Actions
2. **[`scripts/build-s3-export.mjs`](../scripts/build-s3-export.mjs)** — Safely compiles static HTML/CSS/JS/WebP assets into `out/` without breaking your Vercel/Amplify SSR files in git.
3. **[`.github/workflows/deploy-aws-s3.yml`](../.github/workflows/deploy-aws-s3.yml)** — Runs on every push to `main`: builds `out/`, syncs to S3 with immutable caching on `_next/`, and invalidates CloudFront (`/*`).

---

## Step-by-Step Setup (Once)

### Step 1: Upload CloudFormation Template on AWS
1. Open **AWS CloudFormation → Create stack → With new resources**.
2. Choose **Upload a template file** → select `infra/aws-s3-cloudfront-blueprint.yaml`.
3. Click Next/Submit and wait for `CREATE_COMPLETE`.
4. Open the **Outputs** tab and note:
   - `S3BucketName`
   - `CloudFrontDistributionId`
   - `WebsiteHttpsUrl`
   - `DeployIamUserName`
5. In **AWS IAM → Users → `<DeployIamUserName>` → Security credentials → Create access key (CLI / Third-party service)**, copy `Access Key ID` and `Secret Access Key`.

### Step 2: Connect GitHub Auto-Deploy
In your GitHub repo (`digitallabourchowkv2`) → **Settings → Secrets and variables → Actions**:
- **Secrets**:
  - `AWS_ACCESS_KEY_ID`
  - `AWS_SECRET_ACCESS_KEY`
  - `AWS_S3_BUCKET` *(from CloudFormation Output)*
  - `AWS_CLOUDFRONT_ID` *(from CloudFormation Output)*
- **Variables**:
  - `AWS_REGION`: e.g. `ap-south-1`
  - `NEXT_PUBLIC_API_BASE_URL` *(Recommended)*: e.g. `https://digitallabourchowkv2.vercel.app` (so forms & dynamic blogs still talk to your server APIs!)

Now every `git push` to `main` automatically builds `out/` and deploys it live to S3 + CloudFront.

### Manual Upload Option (Without GitHub Actions)
If your manager wants to upload the static bundle folder manually:
```bash
cd dlc-website-v2
node scripts/build-s3-export.mjs
```
Then upload all contents inside **`dlc-website-v2/out/`** directly into the S3 bucket.

---

## Important Functional Caveat for Pure S3 Hosting
- All marketing pages (`/`, `/about-us`, `/worker`, `/business`, `/cost-estimator`, `/awards-recognition`, `/media-coverage`, `/partnerships`, `/contact`, `/blog`, and pre-existing `data/blogs.json` slugs) compile cleanly into static S3 files (`out/`).
- Because S3 cannot run Node.js Route Handlers (`/api/*`) or `middleware.ts`, **`/dlc-hq` and `/api/contact` / `/api/blogs` require either setting `NEXT_PUBLIC_API_BASE_URL`** to your live Vercel/App Runner backend (with CORS headers allowed on that API) or keeping `/dlc-hq` on Vercel/Amplify.
