# BioGenAI Solutions — Marketing Website

> ⚠️ **IMPORTANT:** The `admin/` folder and `content/content.json` are **never committed to git and never deployed**. They are listed in `.gitignore`. Only the generated `dist/` folder is deployed.

---

## Project Structure

```
biogenai-site/
├── admin/              # Content Studio — LOCAL ONLY, never deployed
│   ├── server.py       # Flask admin app (binds to 127.0.0.1:5050)
│   ├── templates/      # Admin UI templates
│   └── static/         # Admin styles
├── content/
│   └── content.json    # Content source of truth — LOCAL ONLY
├── build/
│   └── build.py        # Generates dist/ from templates + content.json
├── src/
│   ├── templates/      # Jinja2 page templates
│   ├── css/styles.css  # Main stylesheet
│   ├── js/main.js      # Navigation, form validation
│   └── assets/         # Images and static assets
└── dist/               # Generated static site — THIS gets deployed
```

---

## Prerequisites

```bash
pip install flask jinja2
```

---

## Content Studio (local editing)

Start the admin tool:

```bash
python admin/server.py
```

Open **http://127.0.0.1:5050** in your browser.

Use the sidebar to manage:
- **Navigation** — menu items and URLs
- **Solutions** — solution entries (add/edit/delete)
- **Services** — service entries (add/edit/delete)
- **Research Papers** — published papers with author and link
- **News** — news items with date, summary, and optional link
- **About** — vision, mission, philosophy, company description
- **Contact Form** — "Interested In" dropdown options
- **Footer** — legal and company links

Every save writes directly to `content/content.json`.

---

## Building the Site

After editing content, regenerate the public site:

```bash
python build/build.py
```

This reads `content/content.json` + `src/templates/` and writes all static pages to `dist/`.

---

## Deployment

1. Run `python build/build.py`
2. Preview `dist/index.html` locally
3. Push **only the `dist/` folder** to your hosting platform (Netlify, Vercel, GitHub Pages, etc.)
4. Verify `admin/` and `content/` do not appear in the deployed files or git history

---

## Required Configuration Before Launch

### Contact Form (Formspree)
1. Sign up at [formspree.io](https://formspree.io) and create a form
2. Copy your form endpoint (looks like `https://formspree.io/f/abcdefgh`)
3. Open `src/templates/contact.html` and replace `YOUR_FORMSPREE_ID` with your endpoint
4. Run `python build/build.py` to regenerate

### reCAPTCHA
1. Register your site at [google.com/recaptcha](https://www.google.com/recaptcha)
2. Select reCAPTCHA v2 → "I'm not a robot" checkbox
3. Add your domain and get the **site key**
4. Open `src/templates/contact.html` and replace `YOUR_SITE_KEY` with your key
5. Add the **secret key** to your Formspree or backend configuration
6. Run `python build/build.py`

### Legal Pages
`dist/privacy-policy.html` and `dist/terms-of-service.html` contain placeholder legal text. Have a qualified attorney draft the final versions and update them via the `src/templates/` files.

---

## Language Support

The language switcher UI is present with English, Spanish, Arabic, French, and German. In v1, non-English options are marked "Soon." RTL layout support for Arabic is included in the CSS (`[dir="rtl"]` selectors). Translated content can be added in a future phase via `content.json`.

---

## Security Notes

- The Content Studio binds exclusively to `127.0.0.1` — it is never reachable from outside your machine
- `admin/` and `content/` are in `.gitignore` and must never be committed or deployed
- The deployed `dist/` is pure static HTML with no admin surface or API endpoints
- Verify after every deploy: `git log --all -- admin/` should show no commits
