# Deploying this monorepo to Vercel

Deploy this repository as two Vercel projects. Both projects use the same Git
repository, but each has its own root directory and environment variables.

## 1. Deploy the backend API

1. In Vercel, select **Add New > Project** and import this repository.
2. Set **Root Directory** to `backend`.
3. Keep the detected Node.js settings; do not set an output directory.
4. Add these environment variables for Production (and Preview if needed):

   | Variable | Value |
   | --- | --- |
   | `SUPABASE_URL` | Your Supabase project URL |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase service-role key — backend only |
   | `FRONTEND_URL` | Your frontend URL, e.g. `https://your-site.vercel.app` |

5. Deploy. Verify `https://<your-api-domain>/api/health` returns JSON.

`backend/api/index.ts` is the Vercel serverless entry point. `backend/vercel.json`
forwards all `/api/*` URLs to that Express application. The backend uses the
service-role key to access Supabase; never expose that key in a `NEXT_PUBLIC_`
variable or frontend file.

## 2. Deploy the frontend

1. Create another Vercel project from the same Git repository.
2. Set **Root Directory** to `frontend`.
3. Set the `API_URL` environment variable to the backend production URL, with no
   trailing slash. Example: `https://your-api.vercel.app`.
4. Deploy.

The frontend keeps making relative `/api/*` requests. Next.js forwards those
requests to `API_URL`, so the browser does not need a public API URL or a
localhost change in the source code.

## After the first frontend deployment

Copy its final URL into the backend's `FRONTEND_URL` setting, then redeploy the
backend. If you use a custom domain, use that custom domain for `FRONTEND_URL`.

For preview deployments, either include the preview frontend URL in
`FRONTEND_URL` (comma-separated) or leave it unset temporarily while testing.
