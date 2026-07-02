// In development (npm run dev), Vite proxies /api to Django on :8000 (see vite.config.js).
// In production, this stays relative so Nginx proxies /api/ to Gunicorn on the same host.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

export const API_ENDPOINTS = {
  CHAT: `${API_BASE_URL}/api/chat/`,
}
