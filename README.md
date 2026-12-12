# GoKokand

Qoqondagi sayyohlar uchun 3 tilli Telegram Mini App va admin panel.

## Ishga tushirish

```powershell
Copy-Item .env.example .env
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
pip install -r backend\requirements.txt
cd frontend
npm install
npm run dev
```

Backendni yangi terminalda ishga tushiring:

```powershell
cd backend
uvicorn app.main:app --reload --port 8000
```

Telegram botning ichki protokolini `/api/telegram/webhook/{BOT_WEBHOOK_SECRET}` manzilida ishlating.

## Bepul deploy

1. Backendni [Render Blueprint](https://dashboard.render.com/select-repo) orqali `render.yaml` fayli bilan deploy qiling.
2. Render URLini GitHub repository > Settings > Secrets and variables > Actions ichiga `VITE_API_URL` siri sifatida qo‘shing.
3. GitHub repository > Settings > Pages bo‘limida Source ni **GitHub Actions** qilib tanlang.
4. `main` branchga push qiling; frontend avtomatik GitHub Pagesga deploy qilinadi.

