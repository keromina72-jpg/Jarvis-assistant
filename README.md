# JARVIS V1

Starter project for a mobile-first JARVIS web app (PWA).

## Structure
- `apps/web`: Next.js frontend, Arabic RTL, installable PWA foundation
- `apps/api`: FastAPI backend starter
- `apps/windows-agent`: optional Windows companion skeleton
- `supabase/schema.sql`: database schema

## Important
This is a starter, not a deployed or production-secure service. Configure secrets only in your hosting provider. Never commit `.env` files or API keys.

## Web app
```bash
cd apps/web
npm install
npm run dev
```

## API
```bash
cd apps/api
python -m venv .venv
# activate the environment, then:
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The web app includes PWA metadata and a service worker foundation. To install on iPhone, deploy over HTTPS, open in Safari, tap Share > Add to Home Screen, then enable Open as Web App if shown.
