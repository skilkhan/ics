/* Renders shared header/footer and page content from data.js. You normally never need to edit this file. */
(function () {
  const page = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const initials = (n) => n.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const ext = (href, text, cls = "") => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${text}</a>`;

  /* ---------- Data helpers ---------- */
  const published = (p) => !p.status || !/review|progress/i.test(p.status);
  const journals = PUBLICATIONS.filter((p) => p.type === "journal");
  const conferences = PUBLICATIONS.filter((p) => p.type === "conference");
  const patents = PUBLICATIONS.filter((p) => p.type === "patent");
  const awardCount = PI.awards.filter((a) => /award/i.test(a.text)).length;

  /* ---------- Header ---------- */
  const NAV = [
    ["./", "Home", "home"],
    ["news", "News", "news"],
    ["muhammad-sohail", "Professor", "professor"],
    ["people", "People", "people"],
    ["research", "Research", "research"],
    ["publications", "Publications", "publications"],
    ["contact", "Contact", "contact"],
  ];
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap header-inner">
      <a class="brand" href="./" aria-label="${esc(LAB.shortName)} home">
        <span class="brand-mark" aria-hidden="true">${esc(LAB.shortName.charAt(0))}</span>
        <span class="brand-text"><strong>${esc(LAB.shortName)}</strong><small>${esc(LAB.university)}</small></span>
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span></span><span></span><span></span></button>
      <nav id="site-nav" class="site-nav">
        ${NAV.map(([h, l, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ""}>${l}</a>`).join("")}
      </nav>
    </div>`;
  document.body.prepend(header);
  const toggle = $(".nav-toggle", header);
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  /* ---------- Footer ---------- */
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap footer-inner">
      <div>
        <strong>${esc(LAB.name)}</strong>
        <div class="muted">${esc(LAB.nameKo)}</div>
        <div class="muted">${esc(LAB.department)}, ${esc(LAB.university)}</div>
      </div>
      <div class="footer-contact">
        <div>${esc(LAB.address)}</div>
        <a href="mailto:${esc(LAB.email)}">${esc(LAB.email)}</a>
        <div class="footer-links">
          ${PI.links.scholar ? ext(PI.links.scholar, "Google Scholar") : ""}
          ${PI.links.orcid ? ext(PI.links.orcid, "ORCID") : ""}
          ${PI.links.linkedin ? ext(PI.links.linkedin, "LinkedIn") : ""}
        </div>
      </div>
    </div>
    <div class="wrap copyright">© ${new Date().getFullYear()} ${esc(LAB.shortName)}, ${esc(LAB.university)}. All rights reserved.</div>`;
  document.body.append(footer);

  /* ---------- Building blocks ---------- */
  const avatar = (src, name, cls = "") =>
    `<div class="avatar ${cls}" data-initials="${initials(name)}"><img src="${esc(src)}" alt="Photo of ${esc(name)}" loading="lazy" onerror="this.parentNode.classList.add('noimg');this.remove()"></div>`;

  const highlight = (authors) =>
    esc(authors)
      .split(", ")
      .map((a) => (a === PI.name ? `<strong class="me">${a}</strong>` : LAB_MEMBERS.includes(a) ? `<span class="member">${a}</span>` : a))
      .join(", ");

  const pubLink = (p) => (p.doi ? `https://doi.org/${p.doi}` : p.url || "");

  const pubItem = (p, opts = {}) => {
    const href = pubLink(p);
    const statusCls = p.status ? (/registered/i.test(p.status) ? "ok" : /accepted/i.test(p.status) ? "ok2" : "wait") : "";
    return `
    <li class="pub" data-type="${p.type}">
      ${opts.noId ? "" : `<span class="pub-id">${esc(p.id || "")}</span>`}
      <div class="pub-body">
        <div class="pub-title">${href ? ext(href, esc(p.title)) : esc(p.title)}</div>
        <div class="pub-authors">${highlight(p.authors)}</div>
        <div class="pub-venue"><em>${esc(p.venue)}</em>${p.detail ? `, ${esc(p.detail)}` : ""}, ${p.year}</div>
        <div class="badges">
          ${p.award ? `<span class="badge award">★ ${esc(p.award)}</span>` : ""}
          ${p.status ? `<span class="badge ${statusCls}">${esc(p.status)}</span>` : ""}
          ${p.metrics ? `<span class="badge metric">${esc(p.metrics)}</span>` : ""}
          ${p.doi ? ext(href, "DOI", "badge link") : href ? ext(href, "Link", "badge link") : ""}
        </div>
      </div>
    </li>`;
  };

  const newsList = (items) =>
    `<ul class="news-list">${items
      .map((n) => `<li><time>${esc(n.date)}</time><div>${n.tag ? `<span class="tag tag-${n.tag.toLowerCase()}">${esc(n.tag)}</span>` : ""}<span>${n.text}</span></div></li>`)
      .join("")}</ul>`;

  const ICONS = {
    thermo: '<path d="M10 14.5V5a2 2 0 1 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 9v7"/><path d="M17 6h3M17 10h2"/>',
    knee: '<path d="M9 3v6l-2 4 2 8M15 3v6l2 4-2 8"/><circle cx="12" cy="12" r="2.2"/>',
    scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="12" cy="12" r="3.5"/>',
    pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    robot: '<path d="M5 20h14"/><path d="M7 20l3-8M17 20l-3-8M12 20v-8"/><rect x="7" y="8" width="10" height="4" rx="1"/><path d="M12 8V4"/>',
    twin: '<rect x="3" y="7" width="7" height="10" rx="1.5"/><rect x="14" y="7" width="7" height="10" rx="1.5" stroke-dasharray="2 2"/><path d="M10 10h4M12.5 8.5L14 10l-1.5 1.5M14 14h-4M11.5 12.5L10 14l1.5 1.5"/>',
    cobot: '<path d="M4 21h7"/><path d="M7.5 21v-4l3-6 5 2"/><circle cx="7.5" cy="17" r="1.2"/><circle cx="10.5" cy="11" r="1.2"/><path d="M15.5 13l1.5-2.5"/><circle cx="19" cy="6" r="2"/><path d="M19 8v5M17 21l2-8 2 8"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.shield}</svg>`;

  const recruiting = () =>
    RECRUITING.open
      ? `<aside class="recruit"><div><strong>Join us.</strong> ${esc(RECRUITING.text)} <a href="mailto:${esc(LAB.email)}">${esc(LAB.email)}</a>.</div><a class="btn primary" href="mailto:${esc(LAB.email)}?subject=Application%20to%20${encodeURIComponent(LAB.shortName)}">Apply by email</a></aside>`
      : "";

  const pageHead = (title, sub = "") =>
    `<section class="page-head"><div class="wrap"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div></section>`;

  const profileSources = () => `
    <p class="link-row">
      ${PI.links.university ? ext(PI.links.university, "Dongguk profile", "btn ghost sm") : ""}
      ${PI.links.orcid ? ext(PI.links.orcid, "ORCID", "btn ghost sm") : ""}
    </p>`;

  const main = $("main");

  /* ---------- Pages ---------- */
  const pages = {
    home() {
      const awards = PI.awards.filter((a) => /award/i.test(a.text)).slice(0, 3);
      main.innerHTML = `
        <section class="hero">
          <svg class="hero-art" viewBox="0 0 400 400" aria-hidden="true">
            <defs><radialGradient id="g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb070" stop-opacity=".55"/><stop offset=".45" stop-color="#e8792b" stop-opacity=".25"/><stop offset="1" stop-color="#173a66" stop-opacity="0"/></radialGradient></defs>
            <circle cx="200" cy="200" r="190" fill="url(#g)"/>
            ${[40, 80, 120, 160].map((r) => `<circle cx="200" cy="200" r="${r}" fill="none" stroke="#fff" stroke-opacity=".12"/>`).join("")}
            <path d="M20 230h90l25-60 40 120 30-90 20 30h155" fill="none" stroke="#ffc89e" stroke-width="2.5" stroke-opacity=".8"/>
          </svg>
          <div class="wrap hero-inner">
            <p class="eyebrow">${esc(LAB.department)} · ${esc(LAB.university)}</p>
            <h1>${esc(LAB.name)}</h1>
            <p class="hero-ko">${esc(LAB.nameKo)}</p>
            <p class="hero-tag">${esc(LAB.tagline)}</p>
            <div class="hero-actions">
              <a class="btn primary" href="research">Explore our research</a>
              <a class="btn ghost" href="contact">Join the lab</a>
            </div>
            <dl class="stats">
              <div><dt>${journals.filter(published).length}</dt><dd>Journal articles</dd></div>
              <div><dt>${conferences.length}</dt><dd>Conference papers</dd></div>
              <div><dt>${patents.length}</dt><dd>Korean patents</dd></div>
              <div><dt>${awardCount}</dt><dd>Paper &amp; research awards</dd></div>
            </dl>
          </div>
        </section>

        <section class="wrap section">
          <div class="two-col">
            <div>
              <p class="kicker">About the lab</p>
              <h2>Robotics and digital twins</h2>
              <p class="lead">${esc(LAB.welcome)}</p>
              <p class="ko" lang="ko">${esc(LAB.welcomeKo)}</p>
            </div>
            <aside>
              <a class="pi-card" href="muhammad-sohail">
                ${avatar(PI.photo, PI.name, "lg")}
                <div>
                  <div class="pi-name">Prof. ${esc(PI.name)}</div>
                  <div class="muted">${esc(PI.title)} · ${esc(PI.role)}</div>
                  <span class="mail">${esc(LAB.email)}</span>
                  <span class="more">View profile →</span>
                </div>
              </a>
              ${profileSources()}
              <div class="highlights">
                <p class="kicker">Recent honours</p>
                ${awards.map((a) => `<div class="hl"><span class="hl-year">${esc(a.year.slice(0, 4))}</span><span>${esc(a.text.split(" — ")[0])}<small>${esc((a.text.split(" — ")[1] || "").replace(/^“[^”]*”,\s*/, ""))}</small></span></div>`).join("")}
              </div>
            </aside>
          </div>
        </section>

        <section class="band">
          <div class="wrap section">
            <p class="kicker">What we do</p>
            <h2>Research Focus</h2>
            <div class="cards">${RESEARCH.map((r) => `
              <a class="card${r.current ? " featured" : ""}" href="research#${r.id}">
                <span class="card-icon">${icon(r.icon)}</span>
                ${r.current ? `<span class="badge award">Current focus</span>` : ""}
                <h3>${esc(r.title)}</h3>
                <p>${esc(r.summary)}</p>
              </a>`).join("")}
            </div>
          </div>
        </section>

        <section class="wrap section two-col">
          <div>
            <div class="section-head"><h2>News</h2><a class="more" href="news">All news →</a></div>
            ${newsList(NEWS.slice(0, 5))}
          </div>
          <div>
            <div class="section-head"><h2>Recent Publications</h2><a class="more" href="publications">All →</a></div>
            <ol class="pubs compact">${journals.filter(published).slice(0, 4).map((p) => pubItem(p, { noId: true })).join("")}</ol>
          </div>
        </section>
        <section class="wrap section pt0">${recruiting()}</section>`;
    },

    news() {
      main.innerHTML = pageHead("News", "Publications, awards and talks from the lab.") + `<section class="wrap section narrow">${newsList(NEWS)}</section>`;
    },

    professor() {
      const tl = (items, fn) => (items.length ? `<ul class="timeline">${items.map(fn).join("")}</ul>` : "");
      const block = (title, html, cls = "") => (html ? `<section class="cv-block ${cls}"><h2>${title}</h2>${html}</section>` : "");
      const L = PI.links;
      const emailLinks = (PI.emails || [LAB.email])
        .map((email) => `<a href="mailto:${esc(email)}">${esc(email)}</a>`)
        .join("<br>");
      const links = [
        L.university && ext(L.university, "Dongguk profile", "btn ghost sm"),
        L.scholar && ext(L.scholar, "Google Scholar", "btn ghost sm"),
        L.orcid && ext(L.orcid, "ORCID", "btn ghost sm"),
        L.linkedin && ext(L.linkedin, "LinkedIn", "btn ghost sm"),
        `<a class="btn ghost sm" href="publications">Publications</a>`,
      ].filter(Boolean).join("");
      main.innerHTML = pageHead("Professor") + `
        <section class="wrap section">
          <div class="pi-profile">
            ${avatar(PI.photo, PI.name, "xl")}
            <div>
              <h2 class="pi-big">Prof. ${esc(PI.name)}</h2>
              <p class="pi-title">${esc(PI.title)} · ${esc(PI.role)}</p>
              <p class="muted">${esc(PI.degree)}<br>${esc(LAB.department)}<br>${esc(LAB.university)}, ${esc(LAB.address)}</p>
              <p style="overflow-wrap: anywhere"><strong>Email</strong><br>${emailLinks}</p>
              ${LAB.office ? `<p>Office: ${esc(LAB.office)}</p>` : ""}
              <div class="link-row">${links}</div>
            </div>
          </div>
          <p class="bio">${esc(PI.bio)}</p>
          <dl class="mini-stats">
            <div><dt>${journals.filter(published).length}</dt><dd>Journal articles</dd></div>
            <div><dt>${conferences.length}</dt><dd>Conference papers</dd></div>
            <div><dt>${patents.length}</dt><dd>Patent filings</dd></div>
            <div><dt>${awardCount}</dt><dd>Awards</dd></div>
          </dl>
          ${block("Research Interests", `<ul class="chips">${PI.interests.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`, "full")}
          <div class="cv-grid">
            ${block("Education", tl(PI.education, (e) => `<li><time>${esc(e.year)}</time><div><strong>${esc(e.degree)}</strong><span>${esc(e.school)}</span>${e.note ? `<small>${esc(e.note)}</small>` : ""}</div></li>`))}
            ${block("Experience", tl(PI.experience, (e) => `<li><time>${esc(e.year)}</time><div><strong>${esc(e.position)}</strong><span>${esc(e.place)}</span></div></li>`))}
            ${block("Awards & Honours", tl(PI.awards, (e) => `<li><time>${esc(e.year)}</time><div>${esc(e.text)}${e.link ? ` ${ext(e.link, "Certificate", "inline-link")}` : ""}</div></li>`))}
            ${block("Professional Memberships", tl(PI.memberships, (e) => `<li><time>${esc(e.year)}</time><div>${esc(e.text)}</div></li>`))}
          </div>
          ${block("Patents", `<ol class="pubs">${patents.map((p) => pubItem(p)).join("")}</ol>`, "full")}
        </section>`;
    },

    people() {
      const order = ["postdoc", "phd", "ms", "postgraduate", "undergrad"];
      const LABEL = { postdoc: "Postdoctoral Researcher", phd: "Ph.D. Student", ms: "M.S. Student", postgraduate: "Postgraduate Student", undergrad: "Undergraduate Researcher" };
      const GROUP = { postdoc: "Postdoctoral Researchers", phd: "Ph.D. Students", ms: "M.S. Students", postgraduate: "Postgraduate Students", undergrad: "Undergraduate Researchers" };
      const ALUM = { postdoc: "Postdoctoral Alumni", phd: "Ph.D. Alumni", ms: "M.S. Alumni", postgraduate: "Postgraduate Alumni", undergrad: "Undergraduate Alumni" };
      const papers = (name) => PUBLICATIONS.filter((p) => p.authors.split(", ").includes(name) && p.type !== "patent").length;
      const person = (p) => {
        const n = papers(p.name);
        return `
        <article class="person">
          ${avatar(p.photo, p.name, p.photoHasCaption ? "captioned" : "")}
          <h3>${esc(p.name)}</h3>
          <div class="degree">${(p.status === "current" ? "" : "Former ") + LABEL[p.group]}</div>
          ${p.topic ? `<p>${esc(p.topic)}</p>` : ""}
          ${n ? `<a class="pcount" href="publications?q=${encodeURIComponent(p.name)}">View publications →</a>` : ""}
          ${p.now ? `<p class="muted">Now: ${esc(p.now)}</p>` : ""}
          ${p.email ? `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>` : ""}
        </article>`;
      };
      const groups = (status, labels) =>
        order.map((g) => {
          const ps = PEOPLE.filter((p) => p.status === status && p.group === g);
          return ps.length ? `<section class="people-group"><h3 class="group-title">${labels[g]}</h3><div class="people-grid">${ps.map(person).join("")}</div></section>` : "";
        }).join("");
      const current = groups("current", GROUP);
      const alumni = groups("alumni", ALUM);
      main.innerHTML = pageHead("People", esc(LAB.name)) + `
        <section class="wrap section">
          <h2>Principal Investigator</h2>
          <a class="pi-card wide" href="muhammad-sohail">
            ${avatar(PI.photo, PI.name, "lg")}
            <div>
              <div class="pi-name">Prof. ${esc(PI.name)}</div>
              <div class="muted">${esc(LAB.department)}<br>${esc(LAB.university)}</div>
              <span class="mail">${esc(LAB.email)}</span>
              <span class="more">View profile →</span>
            </div>
          </a>
          ${profileSources()}
          ${current ? '<h2 class="mt">Current Members</h2>' + current : ""}
          ${alumni ? '<h2 class="mt">Alumni</h2>' + alumni : ""}
        </section>
        <section class="wrap section pt0">${recruiting()}</section>`;
    },

    research() {
      main.innerHTML = pageHead("Research", esc(LAB.tagline)) + `
        <section class="wrap section">
          <nav class="topic-nav">${RESEARCH.map((r) => `<a href="#${r.id}">${esc(r.title)}</a>`).join("")}</nav>
          ${RESEARCH.map((r) => {
            const rel = PUBLICATIONS.filter((p) => (p.tags || []).includes(r.id));
            const sel = [...rel.filter((p) => p.type === "journal" && published(p)), ...rel.filter((p) => p.type !== "journal" || !published(p))].slice(0, 4);
            const counts = ["journal", "conference", "patent"].map((t) => [t, rel.filter((p) => p.type === t).length]).filter(([, n]) => n);
            return `<article class="topic" id="${r.id}">
              <span class="card-icon">${icon(r.icon)}</span>
              <div>
                ${r.current ? `<span class="badge award">Current focus</span>` : ""}
                <h2>${esc(r.title)}</h2>
                <p class="lead">${esc(r.summary)}</p>
                <ul class="chips">${r.keywords.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>
                <p class="muted small">${counts.map(([t, n]) => `${n} ${t === "journal" ? "journal article" : t === "conference" ? "conference paper" : "patent"}${n > 1 ? "s" : ""}`).join(" · ")}</p>
                ${sel.length ? `<h4>Selected outputs</h4><ol class="pubs compact">${sel.map((p) => pubItem(p, { noId: true })).join("")}</ol>` : ""}
              </div></article>`;
          }).join("")}
        </section>`;
    },

    publications() {
      const types = [["all", "All", PUBLICATIONS.length], ["journal", "Journals", journals.length], ["conference", "Conferences", conferences.length], ["patent", "Patents", patents.length]].filter(([, , n]) => n);
      const years = [...new Set(PUBLICATIONS.map((p) => p.year))].sort((a, b) => b - a);
      const order = { journal: 0, conference: 1, patent: 2 };
      const memberKey = LAB_MEMBERS.length ? ' · <span class="member">underlined</span> = lab members' : "";
      main.innerHTML = pageHead("Publications", `<strong class="me">Bold</strong> = Prof. Sohail${memberKey} · J = journal, C = conference, P = patent`) + `
        <section class="wrap section">
          <div class="filters">
            <div class="seg" role="tablist">${types.map(([t, l, n], i) => `<button data-type="${t}" ${i === 0 ? 'class="on"' : ""}>${l} <span>${n}</span></button>`).join("")}</div>
            <input type="search" id="pub-q" placeholder="Search title, author, venue…" aria-label="Search publications">
          </div>
          <div id="pub-list">${years.map((y) => `<section class="year"><h2>${y}</h2><ol class="pubs">${PUBLICATIONS.filter((p) => p.year === y).sort((a, b) => order[a.type] - order[b.type]).map((p) => pubItem(p)).join("")}</ol></section>`).join("")}</div>
          <p id="pub-empty" class="muted" hidden>No matching publications.</p>
          <p class="muted small">For citation metrics see ${ext(PI.links.scholar, "Google Scholar")}.</p>
        </section>`;
      let type = "all";
      const q = $("#pub-q");
      const apply = () => {
        const s = q.value.trim().toLowerCase();
        let any = false;
        main.querySelectorAll(".year").forEach((sec) => {
          let shown = 0;
          sec.querySelectorAll(".pub").forEach((li) => {
            const ok = (type === "all" || li.dataset.type === type) && (!s || li.textContent.toLowerCase().includes(s));
            li.hidden = !ok;
            shown += ok;
          });
          sec.hidden = !shown;
          any ||= shown > 0;
        });
        $("#pub-empty").hidden = any;
      };
      main.querySelectorAll(".seg button").forEach((b) =>
        b.addEventListener("click", () => {
          main.querySelectorAll(".seg button").forEach((x) => x.classList.toggle("on", x === b));
          type = b.dataset.type;
          apply();
        })
      );
      q.addEventListener("input", apply);
      const pre = new URLSearchParams(location.search).get("q");
      if (pre) { q.value = pre; apply(); }
    },

    contact() {
      main.innerHTML = pageHead("Contact") + `
        <section class="wrap section two-col">
          <div class="contact-card">
            <h2>${esc(LAB.name)}</h2>
            <p class="muted">${esc(LAB.nameKo)}</p>
            <dl class="kv">
              <dt>Professor</dt><dd>Prof. ${esc(PI.name)}</dd>
              <dt>Email</dt><dd><a href="mailto:${esc(LAB.email)}">${esc(LAB.email)}</a></dd>
              ${LAB.office ? `<dt>Office</dt><dd>${esc(LAB.office)}</dd>` : ""}
              <dt>Address</dt><dd>${esc(LAB.department)}<br>${esc(LAB.university)}<br>${esc(LAB.address)}</dd>
              <dt>주소</dt><dd>${esc(LAB.addressKo)}</dd>
            </dl>
          </div>
          <iframe class="map" title="Map of Dongguk University" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent("Dongguk University Seoul")}&z=15&output=embed"></iframe>
        </section>
        <section class="wrap section pt0">${recruiting()}</section>`;
    },
  };

  (pages[page] || (() => {}))();
})();
