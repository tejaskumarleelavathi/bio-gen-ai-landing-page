# Product Requirement Document
## BioGenAI Solutions — Biotech Landing Page + Local Content Studio

**Doc version:** 1.0
**Project type:** Marketing website (multi-section) + private local-only content management tool
**Stack:** Static HTML/CSS/JS public site + Flask-based local "Content Studio" (never deployed)
**Owner:** [Your Name / Agency Name]
**Status:** Ready for development — a few assumptions flagged below, confirm before/while building

---

## 0. Assumptions Made (please confirm or correct)

Since some details were marked TBD or were slightly ambiguous, these defaults were assumed so development isn't blocked:

| Area | Assumption made |
|---|---|
| Color palette | Top bar and CTA buttons are white per your note; the rest of the palette (accent colors) is proposed in Section 6 as a biotech-styled placeholder, pending your approval |
| "Solutions" / "Services" content | Marked TBD as you indicated — sections are structurally built and ready, but copy must be supplied (via the Content Studio, see Section 9) before launch |
| "News" content | Same as above — structurally ready, no items required for launch |
| Language list | Assumed "Frances" is a typo for **French** |
| Multi-language content | v1 ships fully in **English only**. The language switcher UI is present and the content data model supports multiple locales, but translated copy for Spanish/Arabic/French/German is **out of scope for this build** — you can add translations later directly through the Content Studio |
| Arabic layout | Since Arabic is in the language list, basic **RTL (right-to-left) layout support** is included as a technical requirement, even though Arabic copy itself is TBD |
| Contact form email delivery | A static site can't send email on its own. Recommended approach: a lightweight serverless form handler (e.g., Formspree, EmailJS) configured to deliver to `ernest.bonat@biogenaisolutions.com` — avoids needing to host/maintain a backend just for one form. (Alternative: a small Flask endpoint, if you'd rather self-host this — flagged as a decision point in Section 8) |
| reCAPTCHA | Requires you to register the site with Google reCAPTCHA and provide a site key/secret key — this is a client-supplied credential, noted as a dependency |
| Footer "Company → More…" | Treated as a placeholder link/page, destination TBD |
| Legal pages (Privacy Policy / Terms of Service) | Page templates included; actual legal text is TBD and should ideally be reviewed by a lawyer rather than drafted generically |

---

## 1. Project Overview

**Project name:** BioGenAI Solutions
**One-line description:** A biotech AI consulting firm's marketing site, with full sections for solutions, services, research, news, company info, and a contact funnel — and a private tool that lets the site owner manage all of this content without ever touching code.

**The two parts of this project:**

1. **The Public Site** — what visitors see. Static, fast, SEO-friendly, deployed to git/hosting as normal.
2. **The Content Studio** — a private, local-only tool that lets *you* add/edit/delete sections and content (menu items, research papers, about text, dropdown options, footer links, etc.) through a simple UI instead of editing HTML. This tool **never gets committed to git and never gets deployed** — it only runs on your own machine. This is the centerpiece requirement of this project and is detailed fully in Section 9.

---

## 2. Site Map

```
/ (Home)
/solutions
/services
/research
/news
/contact
/about
/privacy-policy
/terms-of-service
```

**Top navigation (left to right):** Home · Solutions · Services · Research · News · Contact · About · [Language switcher icon] → (English, Spanish, Arabic, French, German)

**Footer navigation:**
- **Legal:** Privacy Policy · Terms of Service
- **Company:** More… *(destination TBD)*

---

## 3. Page-by-Page Content Specification

### 3.1 Home

**Status:** Structure ready; specific hero copy/imagery TBD (depends on finalized positioning — "specialized in [TBD]").
**Required elements regardless of final copy:**
- Hero section: headline, subheadline, primary CTA (likely → Contact or Solutions)
- Brief intro to BioGenAI Solutions (can pull a shortened version of the About copy in Section 3.7 until final hero copy is supplied)
- Visual entry points into Solutions, Services, and Research sections

### 3.2 Solutions

**Status:** Content TBD. Page template should support a flexible list of "solution" entries (title + description + optional icon), manageable via the Content Studio so new solutions can be added without code once defined.

### 3.3 Services

**Status:** Content TBD. Same structural pattern as Solutions — a manageable list of service entries (title + description).

### 3.4 Research

**Heading:** Research

**Content:** A list of published papers/articles, each with title, author, and link. Initial entry (real content, to ship as-is):

| Title | Author | Link |
|---|---|---|
| Artificial Intelligence Applications in Biostatistics, Bioinformatics and Computational Biology | Ernest Bonat, Ph.D. | https://ernest-bonat.medium.com/machine-learning-applications-in-genomics-life-sciences-by-ernest-bonat-ph-d-83598e67ccbc |

**Requirement:** This must be a **repeatable list**, not a hardcoded one-off block — new research papers will be added over time through the Content Studio (title, author name, and URL fields).

### 3.5 News

**Status:** Content TBD. Structurally a repeatable list (title, date, summary, optional link) — same pattern as Research, manageable via the Content Studio. No items required for initial launch.

### 3.6 Contact

**Heading:** Send Us a Message
**Subtext:** "Fill out the form below and our team will get back to you within 24 hours."

**Form fields (all required):**

| # | Field | Type |
|---|---|---|
| 1 | First Name | Text |
| 2 | Last Name | Text |
| 3 | Email | Email (format validated) |
| 4 | Job Title | Text |
| 5 | Company | Text |
| 6 | Interested in | Dropdown *(options managed via Content Studio — see Section 9.4; example starter options: AI/ML Consulting, Bioinformatics, Precision Medicine, Healthcare Integration, Other)* |
| 7 | Comments | Textarea |

**Privacy notice (display below form, exact text to ship as-is):**

> "At BioGenAI Solutions, we value your trust and are committed to maintaining the confidentiality and security of your information. Any information submitted through our website is used exclusively to respond to your requests, provide professional consulting services, and keep you informed about relevant developments in Artificial Intelligence, Biostatistics, Bioinformatics, Precision Medicine, Healthcare Technology, and Life Sciences. You may unsubscribe from communications at any time. Please review our Privacy Policy to learn more about our data protection and privacy practices."

**Additional elements:**
- "Protected by reCAPTCHA" badge (Google reCAPTCHA v2 or v3 — requires client-supplied site/secret keys)
- **Submit button** → on success, sends form contents to **ernest.bonat@biogenaisolutions.com** (see Section 0 for delivery-mechanism recommendation)
- Inline validation errors for required fields and email format
- Success/confirmation message shown after submission (no redirect)

### 3.7 About

**Heading:** About

**Vision**
> "To revolutionize healthcare and life science by delivering intelligent, personalized GenAI solutions that empower life-changing decisions."

**Mission**
> "Bridging precision medicine and responsible GenAI solutions to deliver personalized healthcare and advance life sciences."

**Philosophy**
> "We build human-first, ethically grounded GenAI that personalizes care, empowers decisions, and fosters collaboration to transform healthcare and life sciences together."

**Company description (full text, to ship as-is):**

> "BioGenAI Solutions is a specialized Artificial Intelligence, Bioinformatics, and Healthcare Technology consulting firm dedicated to transforming healthcare and life sciences through responsible, human-centered innovation.
>
> Led by Ernest Bonat, Ph.D., a Data Science Professor, Senior AI Engineer, Bioinformatics Scientist, Data Engineer, and Healthcare Integration Specialist with over 25 years of software engineering experience and more than 8 years developing advanced Machine Learning, Generative AI, Agentic AI, Biostatistics, Bioinformatics, and Computational Biology solutions. BioGenAI delivers cutting-edge technologies that solve complex scientific and business challenges. We help healthcare providers, biotechnology companies, pharmaceutical organizations, research institutions, and enterprises harness the power of Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Agentic AI systems, Machine Learning, Deep Learning, Data Engineering, Bioinformatics, Genomics, and HL7 healthcare interoperability to accelerate discovery, improve patient outcomes, optimize operations, and unlock actionable insights from complex data.
>
> Our mission is to bridge precision medicine and responsible AI by delivering intelligent, scalable, and personalized solutions that empower life-changing decisions and advance the future of healthcare and life sciences."

**Layout suggestion:** Vision / Mission / Philosophy as three short callout cards near the top, followed by the full company description and founder bio below.

### 3.8 Footer

**Legal column:** Privacy Policy · Terms of Service (both link to dedicated pages; legal text TBD, see Section 0)
**Company column:** "More…" (placeholder, destination TBD)
**Language switcher:** Icon-triggered dropdown — English, Spanish, Arabic, French, German (see Section 0 for v1 scope — English content only at launch)

---

## 4. Top Navigation Behavior

- Sticky on scroll
- Top bar / button row background: **white**, per your spec
- Language switcher rendered as a globe/translate icon in the nav, opening a small dropdown list of the 5 languages
- Selecting a non-English language in v1 can either (a) be disabled/"coming soon" or (b) simply switch the UI strings only where translated keys exist, falling back to English for everything else — **recommend option (a)** for v1 to avoid showing half-translated pages; revisit once translated copy exists

---

## 5. Design Notes

- **Theme:** Biotech / healthtech — clean, clinical, trustworthy, with a sense of advanced technology (not playful or "startup quirky")
- **Top bar & button row:** white (per spec)
- **Suggested supporting palette** *(placeholder pending your approval — see Section 0)*:
  - Primary: deep teal or navy (e.g., `#0B3D59`) — conveys trust/science
  - Accent: a biotech green (e.g., `#2EAD7D`) — used sparingly for CTAs/highlights
  - Backgrounds: white and light neutral gray
- **Typography:** clean sans-serif for body copy; a slightly more technical/structured display font for headings is appropriate given the scientific positioning
- **Imagery:** biotech/healthcare-themed (lab, molecular/DNA motifs, abstract data visuals) rather than generic stock business photos

---

## 6. Non-Functional Requirements

- Fully responsive (desktop / tablet / mobile)
- Semantic HTML, proper heading hierarchy
- Accessible: alt text, visible focus states, sufficient contrast, keyboard-navigable nav and form
- **RTL layout support** for Arabic (even though Arabic copy is deferred — the CSS/layout should not break if RTL is enabled later)
- SEO basics: meta titles/descriptions per page, Open Graph tags, descriptive alt text, clean semantic URLs matching the sitemap in Section 2
- Fast load — no unnecessary JS libraries on the public site
- Cross-browser: latest 2 versions of Chrome, Firefox, Safari, Edge

---

## 7. Why a Separate Content Studio (and not just a normal CMS)

You specified that:
1. You want to add/edit/delete sections and content **without writing code**, and
2. The tool that lets you do this must be **visible only to you, only from your local machine** — never committed to git, never published to any hosting platform.

This is a different requirement from "use WordPress" or "use a hosted headless CMS" — both of those involve a publicly reachable admin panel (even if password-protected) and/or third-party hosting of your content. Instead, this calls for a **local-only editing tool that never leaves your machine**, with the public website itself remaining a plain static site with no admin surface at all — meaning there is nothing for an outside party to even attempt to log into, because the editing tool simply isn't part of what gets deployed.

---

## 8. Architecture Overview

| Component | What it is | Where it lives |
|---|---|---|
| **Public Site** | Static HTML/CSS/JS pages, content already "baked in" at build time | Committed to git, deployed to hosting |
| **Content Source** | A single JSON file holding all editable text/lists (`content/content.json`) | Lives in the project locally; **not deployed** — its data gets baked into the static pages by the build step, so the live site doesn't need to fetch or expose this file at runtime |
| **Content Studio** | A small local-only Flask app + simple web UI for adding/editing/deleting content | Lives in the project locally only; **excluded from git via `.gitignore` and excluded from any deploy step** |
| **Build Script** | Reads `content/content.json` + HTML templates, generates the final static pages | Run locally before each deploy; only its *output* (the generated static site) gets pushed/deployed |

**Workflow in practice:**
1. You run the Content Studio locally (`python admin/server.py`) — it opens a simple page in your browser at `http://127.0.0.1:5050` (or similar), reachable only from your own machine.
2. You add/edit/delete content through that UI — it writes directly to `content/content.json`. No HTML/code editing involved.
3. When ready to publish, you run the build script, which regenerates the static public pages from the current `content.json`.
4. You preview the regenerated static site locally, then push **only the generated static site** (not the Content Studio, not raw `content.json` if you prefer to keep even that private) to git and your hosting platform.

This guarantees the Content Studio — and, if you choose, the raw content data file itself — never appears in your git history or on any public host, while the public site visitors see is just plain static files with no admin functionality baked in at all.

---

## 9. Content Studio — Detailed Specification

### 9.1 Goals

- Let the site owner manage **every editable piece of content** listed in Section 3 without writing or editing code
- Run entirely on `localhost` — no remote access, no login wall needed (because it's simply never reachable from outside your machine), though binding explicitly to `127.0.0.1` (not `0.0.0.0`) is required as a safeguard
- Be simple enough to use without training — list views with Add / Edit / Delete actions for repeatable content, plain forms for one-off text blocks

### 9.2 Tech Stack

- **Backend:** Flask (Python) — small local server, no external dependencies beyond Flask itself
- **Frontend:** Plain HTML/CSS/JS admin UI (no build step, consistent with the rest of this project's "no unnecessary tooling" philosophy)
- **Storage:** `content/content.json` — single JSON file, read and rewritten by the Flask app on every save

### 9.3 Content Data Model (`content/content.json` — example shape)

```json
{
  "navigation": {
    "menu_items": [
      { "label": "Home", "url": "/" },
      { "label": "Solutions", "url": "/solutions" }
    ]
  },
  "solutions": [
    { "id": "sol-1", "title": "", "description": "" }
  ],
  "services": [
    { "id": "svc-1", "title": "", "description": "" }
  ],
  "research_papers": [
    {
      "id": "res-1",
      "title": "Artificial Intelligence Applications in Biostatistics, Bioinformatics and Computational Biology",
      "author": "Ernest Bonat, Ph.D.",
      "url": "https://ernest-bonat.medium.com/machine-learning-applications-in-genomics-life-sciences-by-ernest-bonat-ph-d-83598e67ccbc"
    }
  ],
  "news": [],
  "about": {
    "vision": "...",
    "mission": "...",
    "philosophy": "...",
    "company_description": "..."
  },
  "contact": {
    "interested_in_options": ["AI/ML Consulting", "Bioinformatics", "Precision Medicine", "Healthcare Integration", "Other"]
  },
  "footer": {
    "legal_links": [{ "label": "Privacy Policy", "url": "/privacy-policy" }],
    "company_links": [{ "label": "More…", "url": "#" }]
  }
}
```

### 9.4 Content Studio Screens

| Screen | Manages | Actions available |
|---|---|---|
| Navigation Editor | Top menu items | Add / edit label & link / delete / reorder |
| Solutions Editor | List of solution entries | Add / edit / delete |
| Services Editor | List of service entries | Add / edit / delete |
| Research Papers Editor | List of papers (title, author, URL) | Add / edit / delete |
| News Editor | List of news items (title, date, summary, link) | Add / edit / delete |
| About Editor | Vision / Mission / Philosophy / Company description text blocks | Edit (singleton fields, no add/delete needed) |
| Contact Settings Editor | "Interested in" dropdown options | Add / edit / delete option |
| Footer Editor | Legal links, Company links | Add / edit / delete |

All "list" screens follow the same generic pattern: a table of existing entries with Edit/Delete buttons per row, and an "Add new" button that opens a simple form.

### 9.5 Safeguards (must-have, not optional)

- Flask app **must** bind to `127.0.0.1` only — never `0.0.0.0`
- `admin/` folder (the entire Content Studio) added to `.gitignore`
- `admin/` folder explicitly excluded from any deploy script/CI config
- README includes a clearly marked warning: *"Never deploy or commit the `/admin` folder or `content.json` containing unpublished content."*
- No content from the Content Studio is ever fetched by the public site at runtime — all content is baked into static HTML at build time, so even an accidental deploy of `content.json` would expose nothing the public site doesn't already show

### 9.6 Out of Scope for the Content Studio

- No user accounts/login system (unnecessary — access is already restricted by only running locally)
- No image upload/media library in v1 — image assets are added manually to the `assets/` folder by the developer; can be added as a future enhancement
- No multi-user collaboration (single local user only)
- No version history/undo — relies on your own backups/git history of the `content.json` file if you choose to track it privately (outside the deployed repo)

---

## 10. Public Site Tech & File Structure

```
biogenai-site/
├── admin/                      # Content Studio — NEVER committed, NEVER deployed
│   ├── server.py
│   ├── templates/
│   └── static/
├── content/
│   └── content.json            # source of truth, read by build script (kept local/private)
├── build/
│   └── build.py                # generates static pages from templates + content.json
├── src/
│   ├── templates/              # HTML templates used by the build script
│   ├── css/
│   ├── js/
│   └── assets/
├── dist/                       # generated static output — THIS is what gets deployed/pushed
│   ├── index.html
│   ├── solutions.html
│   ├── services.html
│   ├── research.html
│   ├── news.html
│   ├── contact.html
│   ├── about.html
│   ├── privacy-policy.html
│   ├── terms-of-service.html
│   ├── css/
│   ├── js/
│   └── assets/
├── .gitignore                  # must include: admin/, content/
└── README.md
```

**`.gitignore` must include (at minimum):**
```
admin/
content/
```

> If you'd prefer the public site to fetch live content at runtime instead of baking it in at build time, that's possible too — but it requires `content.json` (or an API serving it) to be deployed alongside the public site, which slightly increases what's exposed. The build-time approach above keeps the public deployment as plain, content-free static HTML, which better matches your "nobody but me can access this" intent.

---

## 11. Acceptance Criteria (Definition of Done)

- [ ] All 9 public pages built per Section 3, responsive across breakpoints
- [ ] Research section renders the provided paper entry correctly with a working external link
- [ ] Contact form validates all 7 required fields, shows the exact privacy text, includes a reCAPTCHA badge, and successfully delivers submissions to `ernest.bonat@biogenaisolutions.com`
- [ ] About page renders Vision/Mission/Philosophy and full company description exactly as provided
- [ ] Language switcher icon present in nav with all 5 languages listed; non-English options behave per the v1 decision in Section 4
- [ ] Content Studio runs locally, and every content type in Section 9.4 can be added/edited/deleted without touching any code
- [ ] Build script correctly regenerates static pages from `content.json`
- [ ] **Critical:** confirm via `git log` and a fresh clone of the deployed branch that the `admin/` folder and `content.json` never appear in git history or on the hosting platform
- [ ] Site passes a basic accessibility and responsiveness check
- [ ] README clearly documents the local content-editing workflow (Section 8) so this remains usable months from now without re-explaining it

---

## 12. Out of Scope

- Actual translated content for Spanish, Arabic, French, German (structure ready, copy deferred — see Section 0)
- Final legal text for Privacy Policy / Terms of Service
- Image/media upload tooling in the Content Studio
- User accounts, login, or any multi-user editing
- Analytics/marketing pixel integration (can be added later if needed)
- Blog-style commenting or interactivity on News/Research beyond a static list

---

*End of document.*