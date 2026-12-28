# Portfolio

Silviu Batrinut's site: https://batrinutsilviu.github.io (English) and `/ro/` (Romanian). Astro, static files only.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # checks the types, then writes dist/
```

- **Texts:** `src/i18n/en.ts` and `src/i18n/ro.ts`.
- **Projects:** `src/content/projects/en/` and `ro/`, one file per project, with the same name in both.
  `category` decides its section on the home page (`CATEGORIES` in `src/config.ts`).
  Pictures go in `src/assets/shots/`. Use demo data only: no real members, patients or money.
- **Your photo:** save it as `src/assets/photo.jpg` (`.jpeg`, `.png` and `.webp` work too). It's cropped to 4:5.
- **Hide a project, change the email, links or address:** `src/config.ts` (the address is also in `public/robots.txt`).
- **Publish:** every push to `main` publishes the site (`.github/workflows/deploy.yml`).
