# Legal, privacy and accessibility checklist — ICS Lab website

Reviewed: 29 December 2026. Context: a non-commercial academic lab website of a Korean university,
hosted as static files on GitHub Pages. This is a practical checklist, not legal advice; for a
formal opinion ask Dongguk University's legal or information-security office.

Legend: ✅ done in the delivered files · ⚠️ applies — action needed by you · ➖ not applicable

| # | Item requested | Applies? | Status / what was done | What you still need to do |
|---|---|---|---|---|
| 1 | Privacy policy | Minimal — the site collects nothing, so a one-line notice is proportionate | ✅ One-line privacy note at the end of `contact.html`: no cookies, no personal data collected, email enquiries used only to reply and not shared. No separate page (by the PI's choice) | If you ever add a form, analytics or embeds, a full privacy page becomes necessary under PIPA; restore one then |
| 2 | Terms and conditions | Not needed for an academic lab site — universities typically require only a copyright line and an accessibility link in the footer | ✅ Two-line footer notice on every page: copyright, academic-quotation permission, not-medical-advice, no cookies/no data. Separate terms page removed by the PI's choice | None, unless the site starts offering downloads, software or services |
| 3 | Cookie policy | Minimal | ✅ Footer states on every page that the site sets no cookies and collects no personal data; separate page removed | None while no cookies are used |
| 4 | Cookie consent banner needed? | **No** | ✅ Checked: the site sets no cookies, no local storage, no analytics, no embeds. Korean law has no stand-alone cookie-consent rule, and EU/UK ePrivacy consent only applies to non-essential cookies/trackers — there are none | If you ever add Google Analytics, YouTube embeds, Google Maps, Google Fonts or social buttons, a consent banner **becomes** required for EU/UK visitors and a privacy-policy update is required under PIPA |
| 5 | Only necessary data | Yes | ✅ Site collects nothing. Contact page states there are no openings, so no application data is solicited. PI's personal phone number was deliberately **not** published | Delete applicant emails/CVs once decisions are made |
| 6 | Analytics tracking | Considered | ✅ None installed, by design. Footer states "no cookies, no analytics" | If you want visitor counts later, prefer a cookieless, privacy-friendly tool and update items 1, 3, 4 |
| 7 | Third-party embeds | Considered | ✅ None. No Google Maps (text address + link to university site instead), no videos, no external fonts (system fonts only), no social widgets. Every request goes to your own site only | Keep it that way, or revisit items 1, 3, 4 |
| 8 | Site accessible | Yes — Korean Disability Discrimination Act expects web accessibility (KWCAG); WCAG 2.1 AA targeted | ✅ Semantic landmarks, skip link, keyboard-operable menu and filters with visible focus, reduced-motion support, works without JavaScript, responsive to 390 px. axe-core audit: 0 violations on all 8 pages. `accessibility.html` published and linked from every footer | When you add photos, write real `alt` text (see README) |
| 9 | Alt text | Yes | ✅ Every `<img>` has `alt`; decorative logo mark in header is `alt=""`; every inline SVG diagram has `<title>` describing it; decorative hero graphic is `aria-hidden` | Same as above for new images |
| 10 | Colour contrast | Yes | ✅ All 14 text/background combinations measured: minimum 4.67:1, most above 7:1 (WCAG AA needs 4.5:1) | If you change colours, re-check |
| 11 | Keyboard-friendly forms | ➖ No forms exist (contact is by email link) | ✅ The only interactive controls — menu button and filter buttons — are native `<button>` elements with `aria-expanded` / `aria-pressed` states and Escape-to-close | If you add a contact form, use labelled inputs and a visible error message; see item 4 for the privacy consequences |
| 12 | Clear button labels | Yes | ✅ Buttons read "Menu", "All", "Journal articles", "Conference papers", "Patents", "Explore our research", "Contact us" etc. Links say where they go, no "click here" | None |
| 13 | Remove fake reviews | ➖ | ✅ No testimonials, reviews or endorsements anywhere; none should be added unless written and approved by the named person | None |
| 14 | Remove unsupported claims | Yes | ✅ Wording audited: no "world-leading", "best", "state-of-the-art", no funding or ranking claims, no journal impact factors (they change yearly). Project outcomes are described as published work. Medical-research disclaimer added on Research and Terms pages. Patent statuses reproduce your CV ("Registered", "Accepted", "Application pending") | ⚠️ Confirm the current legal status of the four non-registered patent filings with KIPO/your TTO and update `publications.html` if any has since registered or lapsed; confirm "under review" article status periodically |
| 15 | Business details | Partly | ✅ Lab name, department, university, full postal address and email appear on Contact and in every footer. The Korean e-commerce "mandatory business information" (business registration number, representative, etc.) applies to **commercial** sites only — not to a university lab site that sells nothing | ➖ Nothing further unless the site ever sells goods/services |
| 16 | Image copyrights | Yes | ✅ Zero third-party images. All graphics (logo, favicon, diagrams, placeholder avatar, icons) were drawn from scratch for this site and belong to the lab. Dongguk University's official logo was intentionally **not** used — university marks usually require permission | ⚠️ Before adding any photo: use only photos you took or have written permission for; get consent from every identifiable person; do not copy figures from your published papers without checking the publisher's licence (CC-BY articles are fine with attribution; Elsevier/Springer figures generally need permission) |
| 17 | Applicable local law | Yes | ✅ Reviewed against: Korean Personal Information Protection Act (PIPA) — covered by the footer and the privacy line on `contact.html`; Korean Copyright Act — original assets only, publisher rights acknowledged; Act on Prohibition of Discrimination against Persons with Disabilities — accessibility measures taken. For foreign visitors, GDPR/UK-GDPR exposure is minimal because nothing is collected; the one-line note still states that nothing is collected | ⚠️ Check whether Dongguk University has its own rules on departmental/lab websites (naming, mandatory university privacy policy link, use of the `dgu.ac.kr` domain). If the university requires a link to its official privacy policy, add it next to the privacy line on `contact.html` |
| 18 | Other legal risks flagged | — | See list below | — |

## Other risks flagged (item 18)

1. **Lab members' personal data (PIPA).** Publishing a member's name, photo, email or research topic is
   processing their personal information. Obtain each member's agreement before listing them (an email
   saying "yes, list me" is enough; keep it).
2. **Co-authors' names in the publication list.** Bibliographic data about published works is factual and
   routinely published; this is low risk and standard practice. No action needed.
3. **Public email address.** `sohail@dgu.ac.kr` is published as a `mailto:` link, which is normal for a lab
   but attracts spam. Acceptable; a form would not reduce spam and would add privacy obligations.
4. **GitHub as host.** GitHub, Inc. (USA) receives visitor IP addresses when pages are loaded. This is not
   disclosed on the site now that the privacy page is gone; it is standard for any hosted website and low risk. If the university objects to US hosting, host the same files on a
   university server — nothing in the site depends on GitHub.
5. **Custom domain `ics.dgu.ac.kr`.** Only the university's IT office can point it to GitHub Pages. Do not
   claim the domain in `robots.txt`/`sitemap.xml` if it will not be used (README explains the change).
6. **Health-related research wording.** Thermography age estimation and arthroplasty work could be read by
   the public as medical services. Disclaimers were added (Research page notice and footer line). Keep future
   wording descriptive ("we study…", "published in…"), never "we diagnose…" or "our tool detects…".
7. **Patent statuses and "under review" paper.** These change; stale statuses are the most likely
   inaccuracy on the site. Review every six months.
8. **Awards and memberships.** Listed exactly as in your CV, with the awarding bodies named; keep
   evidence (certificates) in case of a query.
9. **Trademarks.** Names of societies, journals and publishers appear only to identify sources
   (nominative use); no logos of third parties are used. Keep it that way.
10. **Accessibility of linked PDFs.** External publisher pages and DBpia PDFs may not be accessible;
    this is disclosed in `accessibility.html` as a known limitation.
11. **Fonts.** The site uses the visitor's system fonts, so no font licence is needed and no font
    service receives visitor data. If you want a custom font, self-host one with an open licence
    (e.g. SIL OFL) rather than linking to Google Fonts.
12. **Licence file.** `LICENSE` releases only the code under MIT; the logo, text and lab name stay
    all-rights-reserved so others cannot reuse your branding.

## Maintenance habits that keep the site "legit"

- Change the "Last updated" date on the accessibility page whenever you edit it.
- Re-run an accessibility check (e.g. the free axe DevTools browser extension) after larger edits.
- Verify external links once a year; publisher URLs change.
- Never paste text, images or figures from other websites without checking the licence.
