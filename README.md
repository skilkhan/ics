# ICS Lab website — Intelligent Condition-monitoring & Simulation Lab

Static, multi-page website for the ICS Lab, Department of Mechanical, Robotics and Energy
Engineering, Dongguk University-Seoul. No build step, no frameworks, no cookies, no analytics,
no third-party embeds. Upload the files as they are.

## Files

| Path | Purpose |
|---|---|
| `index.html` | Home |
| `research.html` | Research directions (digital twins, PHM & anomaly detection, biomarkers & medical devices) |
| `projects.html` | Ongoing and completed projects |
| `people.html` | Principal investigator and members |
| `publications.html` | Journal articles, conference papers, patents (with type filter) |
| `contact.html` | Address, email, information for applicants |
| `accessibility.html` | Accessibility statement (linked from every footer). Copyright, cookie and privacy notices are two lines in the footer plus one line at the end of `contact.html` — no separate legal pages, as is usual for academic lab sites |
| `404.html` | Custom not-found page (GitHub Pages serves it automatically) |
| `assets/css/style.css` | Single stylesheet |
| `assets/js/main.js` | Mobile menu, publication filter, footer year (site works without it) |
| `assets/img/logo.svg`, `logo-white.svg`, `logo-mark.svg`, `favicon.svg` | Logo files (vector) |
| `assets/img/logo-2480.png`, `logo-mark-1024.png` | Logo exports for slides, posters, profiles |
| `assets/img/sohail.jpg` | PI portrait (480×480) |
| `assets/img/avatar-placeholder.svg` | Placeholder portrait for members without a photo yet |
| `robots.txt`, `sitemap.xml` | Search-engine files (see "Domain" below) |
| `.nojekyll` | Tells GitHub Pages to serve the files exactly as they are |
| `LEGAL-CHECKLIST.md` | What was checked legally and what remains for you to do |
| `LICENSE` | Licence for the code; content and logo are reserved |

## Deploy on GitHub Pages

1. Create a repository (for example `ics-lab-site`) and upload **all** files and folders, keeping the structure.
   Make sure the hidden file `.nojekyll` is uploaded too.
2. In the repository: **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**,
   branch `main`, folder `/ (root)`. Save.
3. After a minute the site is live at `https://<your-github-username>.github.io/ics-lab-site/`.

All links inside the site are relative, so it works at any address.

## Domain

`robots.txt` and `sitemap.xml` are set to `https://skilkhan.github.io/ics/`.

- If the university IT office points `ics.dgu.ac.kr` to GitHub Pages: add a file named `CNAME`
  containing exactly `ics.dgu.ac.kr`, and enable "Enforce HTTPS" in Settings → Pages.
  The DNS change must be made by Dongguk University's IT department, not by you.
- If the site later moves to `ics.dgu.ac.kr`, replace `https://skilkhan.github.io/ics/` in `robots.txt` and
  `sitemap.xml` with `https://ics.dgu.ac.kr/` (a plain find-and-replace).

## Editing

- **Publications:** each entry in `publications.html` is one `<li data-type="journal|conference|patent">`
  inside the `<ol class="pubs">` under the right year heading. Copy an existing entry and edit it.
  Keep author names in the same style and link only to the publisher/conference page.
  Update the four numbers in the "Lab output at a glance" boxes on `index.html` when counts change.
- **Members:** copy the `<article class="person">` block in `people.html`. Add a member only with their
  consent (see `LEGAL-CHECKLIST.md`). Use a photo you own the rights to, add a real `alt` text
  (e.g. `alt="Portrait of Jane Kim"`), and keep it around 400×400 px.
- **PI photo:** `assets/img/sohail.jpg` (480×480). To change it, replace the file with another square JPG of the same name.
- **News:** there is intentionally no News page. If you want one, add `news.html` to the `NAV` list in
  every header and footer, and only post items that actually happened.
- **Phone number:** deliberately not published (spam/privacy). Add it on `contact.html` if you wish.
- **Openings:** `contact.html` and `index.html` currently say there are no open positions. Edit those two
  sentences when you start recruiting.
- **Legal notices:** the footer text lives in every HTML file (search for `footer-notice`). If you ever add
  analytics, a contact form, embedded maps/videos or external fonts, read `LEGAL-CHECKLIST.md` first — those
  would make a real privacy/cookie page necessary.

## Quality checks already performed

- HTML structure: valid nesting, one `<h1>` per page, no duplicate ids, no broken internal links.
- Accessibility: axe-core audit (WCAG 2.1 A/AA + best practices) — 0 violations on all 8 pages;
  keyboard navigation and skip link tested; all text/background pairs ≥ 4.5:1 contrast.
- Responsive layout tested at 1280 px and 390 px widths.
- JavaScript disabled: all content still visible; filter buttons simply do nothing.

External links (publishers, DBpia, conference sites) were taken from the PI's CV and were not
re-crawled from the build environment; open each once after deploying to confirm it still resolves.
