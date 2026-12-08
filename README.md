# Restorant N'Koder

Website for Restaurant N'Koder — home, menu, gallery, and contact pages served with Node.js and Express.

## Run locally

```bash
npm install
npm start
```

Then open [http://localhost:3847](http://localhost:3847) (redirects to the home page).

## Pages

- `/index.html/HOME.html` — Ballina
- `/index.html/MENU.html` — Menu
- `/index.html/GALERY.HTML` — Galeria
- `/index.html/CONTACT.html` — Kontakti

## Instagram feed (optional)

Copy `.env.example` to `.env` and set:

- `INSTAGRAM_USER_ID`
- `INSTAGRAM_ACCESS_TOKEN`

Without these, the gallery still works with sample content; `/api/instagram-feed` returns an empty feed with `configured: false`.
