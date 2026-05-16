# Deploying eBay Nexus for Free

This guide walks you through deploying the app at no cost using:
- **Vercel Hobby** (free) — hosts the Next.js app with automatic HTTPS
- **Supabase Free** (free) — stores your eBay token in a PostgreSQL database

No VPS, no nginx, no PM2, no Redis.

---

## Step 1 — Set up Supabase (the database)

1. Go to [supabase.com](https://supabase.com) and create a free account.
2. Click **New project**. Give it a name (e.g. `ebay-nexus`). Set a strong database password and save it.
3. Wait about 30 seconds for the project to start.
4. In the left sidebar, click **SQL Editor**.
5. Paste and run the following SQL to create the token table:

```sql
create table ebay_tokens (
  id text primary key,
  refresh_token text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

6. In the left sidebar, go to **Settings → API**.
7. Copy two values — you'll need them later:
   - **Project URL** (e.g. `https://abcdefg.supabase.co`) → this is `SUPABASE_URL`
   - **service_role** key (under "Project API keys", click "Reveal") → this is `SUPABASE_SERVICE_ROLE_KEY`

   > Keep the service_role key secret. It has full database access.

---

## Step 2 — Set up the eBay Developer App

1. Go to [developer.ebay.com](https://developer.ebay.com) and sign in with your eBay account.
2. Click **My Account → Application Keysets**.
3. Click **Create a Keyset** and choose **Production** (not Sandbox).
4. Fill in a name and agree to the terms.
5. On your new keyset page, copy two values:
   - **App ID (Client ID)** → this is `EBAY_APP_ID`
   - **Cert ID (Client Secret)** → this is `EBAY_CERT_ID`
6. Scroll to **User Tokens** and click **Get a Token from eBay via Your Application**.
7. Under **Your auth accepted redirect\_uri**, enter your Vercel app URL:
   ```
   https://your-app-name.vercel.app/api/auth/ebay/callback
   ```
   Replace `your-app-name` with whatever Vercel assigns your project.
8. Click **Save**. eBay will display a **RuName** (looks like `YourName-AppName-PRD-abc123-12ab`).
   Copy it → this is `EBAY_REDIRECT_URI`.

   > The RuName is not a URL — it's a code eBay uses to identify your registered redirect.

---

## Step 3 — Deploy to Vercel

1. Push this repo to GitHub (or fork it).
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **Add New → Project** and import your GitHub repository.
4. Vercel automatically detects Next.js — you don't need to change any build settings.
5. Before clicking **Deploy**, open **Environment Variables** and add all six:

| Name | Value |
|---|---|
| `EBAY_APP_ID` | From eBay Developer Portal |
| `EBAY_CERT_ID` | From eBay Developer Portal |
| `EBAY_REDIRECT_URI` | Your RuName from eBay |
| `EBAY_SANDBOX` | `false` |
| `SUPABASE_URL` | From Supabase → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | From Supabase → Settings → API |

6. Click **Deploy**. Vercel builds and deploys in about 60 seconds.
7. Note your app URL (e.g. `https://your-app-name.vercel.app`).

   > If you forgot to add env vars before deploying, go to your project → **Settings → Environment Variables**, add them, then go to **Deployments** and **Redeploy**.

---

## Step 4 — Connect your eBay account

1. Open your deployed app (e.g. `https://your-app-name.vercel.app`).
2. Click **Settings** in the sidebar.
3. Click **Connect to eBay**. You'll be redirected to eBay's login page.
4. Log in and click **Agree** to grant access.
5. eBay redirects you back to `/settings`. You'll see **"Successfully connected"**.

Your token is now saved in the Supabase database. You won't need to re-authorize unless you click "Reconnect" or revoke access from your eBay account settings.

---

## Step 5 — Test it

Click **Test Connection** on the Settings page. You should see **"Connection test passed"**.

If you see an error, double-check:
- All 6 environment variables are set correctly in Vercel
- The callback URL in eBay matches your Vercel URL exactly (no trailing slash)
- The RuName in `EBAY_REDIRECT_URI` is the code from eBay, not the URL itself

---

## Local Development

Create a `.env.local` file (never commit this):

```bash
cp .env.example .env.local
```

Fill in all values, then:

```bash
npm install
npm run dev
```

For local OAuth to work, eBay requires an HTTPS redirect URL. During development:
- Register a second RuName in eBay pointing to `https://localhost:3000/api/auth/ebay/callback`
- Or test OAuth only against your deployed Vercel URL

---

## Troubleshooting

| Problem | Fix |
|---|---|
| "Missing environment variables" on Settings | Add all 6 env vars to Vercel and redeploy |
| eBay shows "redirect_uri mismatch" | Check your RuName matches `EBAY_REDIRECT_URI` exactly |
| "Connection test failed" | Try reconnecting — your token may have expired |
| Build fails on Vercel | Check the build logs; usually a missing env var |
| Supabase "relation does not exist" | Run the `CREATE TABLE` SQL from Step 1 |
