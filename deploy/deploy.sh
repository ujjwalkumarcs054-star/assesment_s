#!/usr/bin/env bash
# Run this on the EC2 instance after cloning/pulling the repo to
# /home/ubuntu/Assignment-CoreBTR. Assumes Ubuntu 22.04, Nginx, Python3,
# Node20 are already installed (see README for the one-time OS setup).
set -euo pipefail

PROJECT_DIR="/home/ubuntu/Assignment-CoreBTR"
BACKEND_DIR="$PROJECT_DIR/backend"
FRONTEND_DIR="$PROJECT_DIR/frontend"

echo "== Backend =="
cd "$BACKEND_DIR"
python3 -m venv venv --clear --upgrade-deps 2>/dev/null || python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

if [ ! -f .env ]; then
  echo "!! backend/.env not found. Copy .env.example to .env and fill in real values, then re-run this script."
  exit 1
fi

python manage.py migrate
python manage.py collectstatic --noinput
deactivate

echo "== Frontend =="
cd "$FRONTEND_DIR"
npm install
npm run build
sudo mkdir -p /var/www/react-app
sudo rm -rf /var/www/react-app/*
sudo cp -r dist/* /var/www/react-app/

echo "== Services =="
sudo cp "$PROJECT_DIR/deploy/gunicorn.service" /etc/systemd/system/gunicorn.service
sudo systemctl daemon-reload
sudo systemctl enable gunicorn
sudo systemctl restart gunicorn

echo "!! Reminder: make sure /etc/nginx/sites-available/default matches deploy/nginx.conf,"
echo "   then run: sudo nginx -t && sudo systemctl restart nginx"
echo "Done."
