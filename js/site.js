/* ==========================================================================
   site.js — Shared navbar + footer, and renderers for content in data.js.

   Any element with data-render="<name>" is filled by RENDER[name] below.
   Loaded on every page after data.js and theo/*.js.
   ========================================================================== */

(function () {
  const D = window.SITE_DATA;

  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  const ext = 'target="_blank" rel="noopener"';

  /* ========== NAVBAR ========== */

  const page =
    (location.pathname.split("/").pop() || "index.html").replace(".html", "") ||
    "index";
  const current = (name) => (page === name ? ' aria-current="page"' : "");

  const nav = document.getElementById("navbar-placeholder");
  if (nav) {
    nav.outerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="navbar">
        <nav class="wrap navbar__inner" aria-label="Main">
          <a href="index.html" class="navbar__logo"${current("index")}>
            <theo-dog size="2" head decorative></theo-dog>
            <span>${esc(D.name)}</span>
          </a>
          <button class="navbar__toggle" type="button" aria-expanded="false" aria-controls="nav-menu">
            <span class="visually-hidden">Menu</span>
            <span class="bar"></span><span class="bar"></span><span class="bar"></span>
          </button>
          <ul class="navbar__menu" id="nav-menu">
            <li><a href="about.html" class="navbar__link"${current("about")}>About</a></li>
            <li><a href="projects.html" class="navbar__link"${current("projects")}>Projects</a></li>
            <li><a href="contact.html" class="btn btn--small"${current("contact")}>Contact me</a></li>
          </ul>
        </nav>
      </header>`;

    const toggle = document.querySelector(".navbar__toggle");
    const menu = document.getElementById("nav-menu");
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      menu.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        menu.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  /* ========== FOOTER ========== */

  const footer = document.getElementById("footer-placeholder");
  if (footer) {
    const socials = D.socials
      .map(
        (s) =>
          `<li><a href="${s.url}" ${ext}><i class="${s.icon}" aria-hidden="true"></i>${esc(s.label)}</a></li>`,
      )
      .join("");

    footer.outerHTML = `
      <span class="pixel-edge pixel-edge--espresso" aria-hidden="true"></span>
      <footer class="footer">
        <div class="wrap footer__inner">
          <div class="footer__about">
            <p class="footer__title">${esc(D.name)}</p>
            <p class="footer__blurb">Computer science at Trinity College Dublin. Previously at IBM and Microsoft. Usually building something, sometimes shooting hoops.</p>
          </div>
          <div>
            <p class="footer__title">Elsewhere</p>
            <ul class="footer__list">${socials}</ul>
          </div>
          <div>
            <p class="footer__title">On this site</p>
            <ul class="footer__list">
              <li><a href="about.html">About</a></li>
              <li><a href="projects.html">Projects</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="${D.cv}" ${ext}>CV (PDF)</a></li>
            </ul>
          </div>
          <div class="footer__theo">
            <p class="theo-note">bye for now!</p>
            <theo-dog size="3" wag-on-view lines="Come back soon!|Woof woof.|Bye bye!|Thanks for visiting."></theo-dog>
          </div>
        </div>
        <div class="wrap footer__base">
          <p>© ${new Date().getFullYear()} ${esc(D.name)}. Built by hand, deployed with GitHub Actions.</p>
          <p>Theo drawn pixel by pixel.</p>
        </div>
      </footer>`;
  }

  /* ========== RENDERERS ========== */

  const range = (a, b) => `${esc(a)} – ${esc(b)}`;
  const chips = (items) =>
    `<ul class="chips" role="list">${items.map((t) => `<li class="chip">${esc(t)}</li>`).join("")}</ul>`;
  const status = (p) =>
    p.status
      ? `<p class="status"><span class="status__dot" aria-hidden="true"></span>${esc(p.status)}</p>`
      : "";
  const myPart = (p) =>
    p.myPart ? `<p class="my-part"><strong>My part:</strong> ${esc(p.myPart)}</p>` : "";
  const links = (arr, cls = "btn btn--small") =>
    arr
      .map(
        (l) => `<a class="${cls}" href="${l.url}" ${ext}>${esc(l.label)}</a>`,
      )
      .join("");

  const RENDER = {
    // Home: compact experience timeline
    "experience-summary": () => `
      <ol class="timeline" role="list">
        ${D.experience
          .map(
            (x) => `
          <li class="timeline__item">
            <p class="timeline__date">${range(x.start, x.end)}</p>
            <div>
              <h3 class="timeline__title">${esc(x.company)}</h3>
              <p class="timeline__meta">${esc(x.role)}, ${esc(x.team)}</p>
              <div class="timeline__body">
                <p>${esc(x.summary)}</p>
                <a class="text-link" href="about.html#${x.id}">What I did at ${esc(x.company)}</a>
              </div>
            </div>
          </li>`,
          )
          .join("")}
      </ol>`,

    // About: full experience with every CV bullet
    "experience-full": () =>
      D.experience
        .map(
          (x) => `
        <article class="role" id="${x.id}">
          <div class="role__head">
            <p class="role__date">${range(x.start, x.end)}, ${esc(x.place)}</p>
            <h3 class="role__company">${esc(x.company)}</h3>
            <p class="role__title">${esc(x.role)}</p>
            <p class="role__team">${esc(x.team)}</p>
          </div>
          <div class="role__body">
            <ul class="role__points">${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
            ${chips(x.stack)}
          </div>
          ${x.image ? `<div class="frame role__img"><img src="${x.image}" alt="" loading="lazy"></div>` : ""}
        </article>`,
        )
        .join(""),

    education: () => `
      <ol class="timeline" role="list">
        ${D.education
          .map(
            (e) => `
          <li class="timeline__item${e.note === "In progress" ? " timeline__item--now" : ""}">
            <p class="timeline__date">${range(e.start, e.end)}</p>
            <div>
              <h3 class="timeline__title">${esc(e.degree)}</h3>
              <p class="timeline__meta">${esc(e.school)}, ${esc(e.place)}</p>
              <p class="timeline__body"><strong>${esc(e.note)}</strong></p>
            </div>
          </li>`,
          )
          .join("")}
      </ol>`,

    awards: () => `
      <ul class="awards" role="list">
        ${D.awards
          .map(
            (a) => `
          <li class="award">
            <p class="award__year">${esc(a.year)}</p>
            <div>
              <h3 class="award__title">${esc(a.title)}</h3>
              <p>${esc(a.detail)}</p>
            </div>
          </li>`,
          )
          .join("")}
      </ul>`,

    skills: () => `
      <dl class="skills">
        ${D.skills.map((s) => `<div class="skills__group"><dt>${esc(s.group)}</dt><dd>${chips(s.items)}</dd></div>`).join("")}
      </dl>`,

    // Home: the featured project
    "project-featured": () => {
      const p = D.projects.find((x) => x.featured);
      return `
        <article class="feature">
          <div class="frame feature__img"><img src="${p.image}" alt="" loading="lazy"></div>
          <div class="feature__text">
            <p class="feature__when">${esc(p.when)}</p>
            <h3 class="feature__title">${esc(p.title)}</h3>
            <p class="feature__blurb">${esc(p.blurb)}</p>
            <p>${esc(p.description)}</p>
            ${myPart(p)}
            ${status(p)}
            <div class="btn-row">${links(p.links, "btn")}<a class="btn btn--ghost" href="projects.html">See all projects</a></div>
          </div>
        </article>`;
    },

    projects: () => {
      const kinds = ["All", ...new Set(D.projects.map((p) => p.kind))];
      return `
        <div class="filter" role="group" aria-label="Filter projects">
          ${kinds.map((k, i) => `<button type="button" class="filter__btn" aria-pressed="${i === 0}" data-kind="${esc(k)}">${esc(k)}</button>`).join("")}
        </div>
        <p class="visually-hidden" aria-live="polite" id="filter-status"></p>
        <div class="projects">
          ${D.projects
            .map(
              (p) => `
            <article class="project${p.featured ? " project--featured" : ""}" data-kind="${esc(p.kind)}" id="${p.id}">
              ${
                p.image
                  ? `<div class="frame project__img"><img src="${p.image}" alt="" loading="lazy"></div>`
                  : `<div class="frame project__img project__img--theo"><theo-dog size="4" decorative></theo-dog></div>`
              }
              <div class="project__text">
                <p class="project__when">${esc(p.kind)}, ${esc(p.when)}</p>
                <h3 class="project__title">${esc(p.title)}</h3>
                <p class="project__blurb">${esc(p.blurb)}</p>
                <p>${esc(p.description)}</p>
                ${myPart(p)}
                ${status(p)}
                ${chips(p.tags)}
                ${p.links.length ? `<div class="btn-row project__links">${links(p.links)}</div>` : ""}
              </div>
            </article>`,
            )
            .join("")}
        </div>`;
    },

    "contact-list": () => `
      <ul class="contact-list" role="list">
        <li class="contact-item">
          <i class="fa-solid fa-envelope" aria-hidden="true"></i>
          <div>
            <h3>Email</h3>
            <a class="text-link" href="mailto:${D.email}">${esc(D.email)}</a>
          </div>
          <button type="button" class="btn btn--small btn--ghost" data-copy="${esc(D.email)}">Copy email</button>
        </li>
        ${D.socials
          .map(
            (s) => `
          <li class="contact-item">
            <i class="${s.icon}" aria-hidden="true"></i>
            <div>
              <h3>${esc(s.label)}</h3>
              <a class="text-link" href="${s.url}" ${ext}>${esc(s.handle)}</a>
            </div>
          </li>`,
          )
          .join("")}
      </ul>`,
  };

  document.querySelectorAll("[data-render]").forEach((el) => {
    const fn = RENDER[el.dataset.render];
    if (fn) el.innerHTML = fn();
  });

  /* ========== PROJECT FILTER ========== */

  const filter = document.querySelector(".filter");
  if (filter) {
    const status = document.getElementById("filter-status");
    filter.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter__btn");
      if (!btn) return;
      const kind = btn.dataset.kind;
      filter
        .querySelectorAll(".filter__btn")
        .forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      let shown = 0;
      document.querySelectorAll(".project").forEach((p) => {
        const show = kind === "All" || p.dataset.kind === kind;
        p.hidden = !show;
        if (show) shown++;
      });
      status.textContent = `Showing ${shown} project${shown === 1 ? "" : "s"}`;
    });
  }

  /* ========== COPY EMAIL ========== */

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Copied";
    } catch (err) {
      btn.textContent = "Copy failed. Select the address instead.";
    }
    setTimeout(() => (btn.textContent = "Copy email"), 2200);
  });
})();
