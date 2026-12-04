# Cleaning Soluciones LLC — Website

Bilingual (EN/ES) landing page for Cleaning Soluciones LLC, a home cleaning company in Orlando, FL.

Plain HTML, CSS and JavaScript — no build step, no dependencies.

```
site/
├── index.html          # Page markup (English text lives here)
└── assets/
    ├── styles.css      # Design, animations, responsive layout
    ├── main.js         # Spanish translations, before/after slider, form, effects
    ├── img/            # Logo, favicon and HD background images
    └── gallery/        # Before & after photos of real jobs
```

## Edit content
- **English text:** edit `site/index.html`.
- **Spanish text:** edit the `ES` dictionary at the top of `site/assets/main.js` (keys match the `data-i18n` attributes in the HTML).
- **Before/after pairs:** add the two photos to `site/assets/gallery/` and copy one of the `.ba__item` buttons in `index.html`, updating `data-before` / `data-after`.

## Run locally
```
python3 -m http.server 5173 -d site
```
Then open http://localhost:5173.

## Deploy
Netlify deploys `main` automatically using `netlify.toml` (publishes the `site/` folder). The quote form uses Netlify Forms and also opens WhatsApp with the request pre-filled.
