# Deploying Assignment-CoreBTR to AWS EC2

This package is pre-configured for a single-EC2-instance deployment
(Nginx + Gunicorn + Django + Vite/React static build, SQLite database).

## 0. What's in `deploy/`
- `gunicorn.service` — systemd unit for running Django via Gunicorn as a background service
- `nginx.conf` — Nginx site config (serves React build, proxies `/api/` and `/admin/` to Gunicorn)
- `deploy.sh` — one-shot script that installs deps, builds the frontend, and (re)starts Gunicorn

## 1. One-time EC2 setup (Ubuntu 22.04, run once)
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install python3-pip python3-venv nginx git -y
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install nodejs -y
```

## 2. Get the code onto the server
```bash
cd ~
git clone <your-repo-url> Assignment-CoreBTR
cd Assignment-CoreBTR
```
(If you're uploading this zip directly instead of using git, unzip it to
`/home/ubuntu/Assignment-CoreBTR` so the paths in `deploy/gunicorn.service`
and `deploy/nginx.conf` match. If your username or path differs, edit those
two files first.)

## 3. Configure secrets
```bash
cd backend
cp .env.example .env
nano .env
```
Fill in:
- `SECRET_KEY` — any long random string (e.g. `python3 -c "import secrets; print(secrets.token_urlsafe(50))"`)
- `DEBUG=False`
- `ALLOWED_HOSTS` — your EC2 public IP (or domain if you have one)
- `CORS_ALLOWED_ORIGINS` — `http://<same IP or domain>` (not strictly needed once Nginx proxies `/api/`, but kept for safety/local testing)
- `GEMINI_API_KEY` — your real Gemini API key

**Never commit `.env`** — it's already in `.gitignore`.

## 4. Deploy
```bash
cd ~/Assignment-CoreBTR
chmod +x deploy/deploy.sh
./deploy/deploy.sh
```
This installs backend + frontend dependencies, runs migrations, collects
static files, builds the React app into `/var/www/react-app`, and starts
Gunicorn as a systemd service (`gunicorn.service`) listening on a Unix
socket.

## 5. Configure Nginx
```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/default
sudo nano /etc/nginx/sites-available/default   # replace <EC2_PUBLIC_IP> with your real IP
sudo nginx -t
sudo systemctl restart nginx
```

## 6. Verify
Visit `http://<EC2_PUBLIC_IP>` in a browser. The React app should load, and
the chat feature should hit `/api/chat/` → Nginx → Gunicorn → Django → Gemini.

Check logs if something's wrong:
```bash
sudo systemctl status gunicorn      # backend process status
sudo journalctl -u gunicorn -f      # backend logs, live
sudo tail -f /var/log/nginx/error.log
```

## 7. Redeploying after future changes
```bash
cd ~/Assignment-CoreBTR
git pull
./deploy/deploy.sh
```

## Notes
- **Database**: SQLite (`backend/db.sqlite3`), stored on the EC2 instance's
  disk. Fine for a demo/assignment, but it will be lost if you terminate or
  replace the instance without backing up that file. Upgrade to RDS Postgres
  later if this needs to be durable.
- **HTTPS**: not configured, since this deploys to a raw IP. If you later
  point a domain at this instance, run `sudo certbot --nginx -d yourdomain.com`
  after installing certbot (`sudo apt install certbot python3-certbot-nginx`).
- **Costs**: a single t2.micro EC2 instance falls under the AWS Free Tier
  (750 hrs/month). Set up an AWS Budgets alert to be notified before any
  charge occurs.
