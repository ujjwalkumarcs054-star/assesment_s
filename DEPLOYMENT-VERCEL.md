# Deploying Assignment-CoreBTR to Vercel

This uses Vercel's **Services** feature to host the Vite frontend and Django
backend from one project, one domain. `vercel.json` at the repo root is
already configured for this.

## 1. Get a free Postgres database (required — SQLite won't work on Vercel)
Vercel backends run as serverless functions with no persistent disk, so
SQLite can't store data reliably in production.

1. Go to [neon.tech](https://neon.tech) (or [supabase.com](https://supabase.com)) and create a free account
2. Create a new project/database
3. Copy the connection string — it looks like:
   `postgresql://user:password@host/dbname?sslmode=require`
4. Keep this handy for step 3 below

## 2. Push this code to GitHub
If you haven't already, unzip this package, replace the contents of your
existing `Assignment-CoreBTR` GitHub repo with these files (they include your
original code plus the Vercel-specific fixes below), and push:
```bash
git add .
git commit -m "Vercel deployment config"
git push
```

**What changed from your original repo, and why:**
- `vercel.json` (new) — tells Vercel how to build/route the frontend and backend as separate services
- `backend/requirements.txt` (new) — pinned dependencies, now includes `whitenoise`, `dj-database-url`, `psycopg2-binary`
- `backend/config/settings.py`:
  - `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS` read from environment variables
  - `DATABASES` now uses `DATABASE_URL` (Postgres) when set, falls back to SQLite only for local dev
  - Added `whitenoise` middleware + storage so Django can serve its own static/admin files without Nginx
- `frontend/src/api/apiendpoint.js` — already uses a relative path, which works perfectly with Vercel's `/api` rewrite (no change needed)

## 3. Import the project in Vercel
1. Go to [vercel.com/new](https://vercel.com/new), import your GitHub repo
2. Vercel should detect the `vercel.json` and show both services (frontend + backend) — same screen you saw before
3. Leave **Root Directory** as `./`
4. Expand **Environment Variables** and add:

| Key | Value |
|---|---|
| `SECRET_KEY` | generate with `python3 -c "import secrets; print(secrets.token_urlsafe(50))"` |
| `DEBUG` | `False` |
| `ALLOWED_HOSTS` | `.vercel.app` |
| `CORS_ALLOWED_ORIGINS` | leave blank for now, fill in after first deploy (see step 5) |
| `GEMINI_API_KEY` | your real Gemini API key |
| `DATABASE_URL` | the Postgres connection string from step 1 |

5. Click **Deploy**

## 4. Run migrations against your new Postgres database
Vercel doesn't run `migrate` automatically. Easiest way: run it from your own
machine, pointed at the same database.

```bash
cd backend
python3 -m venv venv
source venv/bin/activate      # on Windows: venv\Scripts\activate
pip install -r requirements.txt
export DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"   # same value as in Vercel
python manage.py migrate
```
(On Windows PowerShell, use `$env:DATABASE_URL="..."` instead of `export`.)

## 5. Fix CORS with your real deployed URL
After the first deploy, Vercel gives you a URL like
`https://assignment-core-btr.vercel.app`. Go back to your Vercel project →
Settings → Environment Variables → update `CORS_ALLOWED_ORIGINS` to that URL,
then redeploy (Deployments tab → Redeploy).

## 6. Verify
Visit your `*.vercel.app` URL. The React app should load, and the chat
feature should work end-to-end (React → Vercel rewrite → Django → Gemini →
Postgres).

## Troubleshooting
- **500 error on chat** → check `GEMINI_API_KEY` and `DATABASE_URL` are set correctly in Vercel's Environment Variables, and that you ran migrations (step 4)
- **CORS error in browser console** → `CORS_ALLOWED_ORIGINS` doesn't match your actual Vercel URL yet — see step 5
- **Static/admin page unstyled** → check `whitenoise` is in `requirements.txt` and `MIDDLEWARE` in settings.py
- View logs: Vercel dashboard → your project → Deployments → click the deployment → Functions/Logs tab
