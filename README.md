# Semester 1 Curriculum Tracker (Vercel + Auto-Sync)

## Deploy on Vercel in 3 Steps
1. Upload this folder (`index.html` + `api/sync.js`) to your GitHub repo or deploy directly with Vercel.
2. In your Vercel project dashboard, open **Storage → Browse Marketplace → Upstash Redis** (free tier) and click **Connect** to add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_URL` / `KV_REST_API_TOKEN`) to your project environment variables.
3. Redeploy once—`index.html` automatically detects `/api/sync` and syncs your progress across your laptop and phone with zero manual setup.
