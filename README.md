# GoKokand Mini App

Static, three-language travel guide for visitors to Kokand. The frontend is hosted on GitHub Pages and does not require an API server.

## Run locally

```powershell
cd frontend
npm install
npm run dev
```

## Publish

Enable GitHub Pages in the repository settings and select **GitHub Actions** as the source. Pushes to `main` build and publish `frontend` automatically.

## Open from Telegram

In @BotFather, use `/setmenubutton` to add a menu button that opens:

`https://fazliddinovumarxon.github.io/GoKokand/`

Without a backend, the app cannot send a custom reply to `/start`, provide shared reviews, or collect secure admin analytics. Trip details, ratings, and comments are stored only in each visitor's browser.
