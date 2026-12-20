(function () {
  const P = window.PORTFOLIO;
  if (!P) {
    console.error("PORTFOLIO data not found. Check data.js for syntax errors.");
    return;
  }

  /* ------------------------------------------------------------------------
     HELPERS
     ------------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Turns **bold** into <strong> and *highlight* into gradient text
  function richText(str) {
    return escapeHtml(str)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, '<span class="gradient-text">$1</span>');
  }

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  const ICONS = {
    github: '<svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20"/></svg>',
    twitter: '<svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 15 12 10 15"/></svg>',
    dribbble: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',
    code: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    zap: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    music: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'
  };

  /* ------------------------------------------------------------------------
     1. THEME, ACCENT & DYNAMIC FAVICON
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("pf_theme") || P.defaultTheme || "dark";
  const savedAccent = localStorage.getItem("pf_accent") || P.defaultAccent || "aurora";

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("pf_theme", theme);
    $("theme-toggle").textContent = theme === "dark" ? "☀" : "☾";
  }

  function setAccent(accent) {
    root.setAttribute("data-accent", accent);
    localStorage.setItem("pf_accent", accent);
    document.querySelectorAll(".accent-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.accent === accent);
    });
  }

  setTheme(savedTheme);
  setAccent(savedAccent);

  $("theme-toggle").addEventListener("click", () => {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  $("accent-picker").addEventListener("click", (e) => {
    const dot = e.target.closest(".accent-dot");
    if (dot) setAccent(dot.dataset.accent);
  });

  $("mobile-toggle").addEventListener("click", () => {
    $("nav-links").classList.toggle("open");
  });
  $("nav-links").addEventListener("click", () => {
    $("nav-links").classList.remove("open");
  });

  // Dynamic page title & SVG favicon
  document.title = `${P.name} — ${P.role}`;
  const favSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#a855f7"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="800" font-size="28">${escapeHtml(P.initials || "P")}</text></svg>`;
  $("dynamic-favicon").href = "data:image/svg+xml," + encodeURIComponent(favSvg);

  /* ------------------------------------------------------------------------
     2. HERO, ROTATING ROLES & LIVE CLOCK
     ------------------------------------------------------------------------ */
  $("nav-initials").textContent = P.initials;
  $("nav-name").textContent = P.name;
  if (P.resumeUrl) {
    const btn = $("nav-resume");
    btn.href = P.resumeUrl;
    btn.classList.remove("hidden");
  }

  $("hero-status").innerHTML = `<span class="status-dot ${P.status.available ? "" : "busy"}"></span>${escapeHtml(P.status.text)}`;
  $("hero-hello").textContent = P.hello;
  $("hero-name").textContent = P.name;
  $("hero-tagline").textContent = P.tagline;
  $("hero-location").textContent = P.location;
  $("badge-text-path").textContent = (P.badgeText || "").repeat(2);

  $("avatar-frame").innerHTML = P.avatar
    ? `<img src="${escapeHtml(P.avatar)}" alt="${escapeHtml(P.name)}" />`
    : escapeHtml(P.initials);

  $("hero-chips").innerHTML = (P.heroChips || [])
    .map((c) => `<span class="chip">${escapeHtml(c)}</span>`)
    .join("");

  const socialsHtml = (P.socials || [])
    .map((s) => `<a class="social-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener" aria-label="${escapeHtml(s.label)}" title="${escapeHtml(s.label)}">${ICONS[s.icon] || ICONS.globe}</a>`)
    .join("");
  $("hero-socials").innerHTML = socialsHtml;
  $("contact-socials").innerHTML = socialsHtml;

  // Typewriter rotating roles
  (function initRoles() {
    const el = $("rotating-role");
    const list = P.roles && P.roles.length ? P.roles : [P.role];
    let idx = 0, chars = 0, deleting = false;
    function tick() {
      const word = list[idx];
      chars += deleting ? -1 : 1;
      el.textContent = word.slice(0, chars);
      let delay = deleting ? 40 : 75;
      if (!deleting && chars === word.length) { deleting = true; delay = 1700; }
      else if (deleting && chars === 0) { deleting = false; idx = (idx + 1) % list.length; delay = 300; }
      setTimeout(tick, delay);
    }
    tick();
  })();

  // Live timezone clock
  function updateClock() {
    try {
      const now = new Intl.DateTimeFormat("en-US", {
        timeZone: P.timezone || "UTC",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      }).format(new Date());
      $("live-clock").textContent = `${now} (${P.timezone || "UTC"})`;
    } catch {
      $("live-clock").textContent = new Date().toLocaleTimeString();
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ------------------------------------------------------------------------
     3. ABOUT & ANIMATED STATS
     ------------------------------------------------------------------------ */
  $("about-heading").innerHTML = richText(P.about.heading);
  $("about-paragraphs").innerHTML = (P.about.paragraphs || [])
    .map((p) => `<p>${richText(p)}</p>`)
    .join("");
  $("about-motto").textContent = `"${P.about.motto}"`;

  $("currently-list").innerHTML = (P.about.currently || [])
    .map((item) => `
      <li class="currently-item">
        <span class="curr-icon">${ICONS[item.icon] || ICONS.code}</span>
        <div>
          <div class="curr-label">${escapeHtml(item.label)}</div>
          <div class="curr-val">
            ${escapeHtml(item.value)}
            ${item.equalizer ? '<span class="equalizer"><span></span><span></span><span></span></span>' : ""}
          </div>
        </div>
      </li>`)
    .join("");

  $("stats-grid").innerHTML = (P.stats || [])
    .map((s) => `
      <div class="card stat-card">
        <div class="stat-num gradient-text" data-target="${Number(s.value) || 0}" data-suffix="${escapeHtml(s.suffix || "")}">0${escapeHtml(s.suffix || "")}</div>
        <div class="stat-label">${escapeHtml(s.label)}</div>
      </div>`)
    .join("");

  const statObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix;
      let start = 0;
      const step = Math.max(1, Math.ceil(target / 35));
      const timer = setInterval(() => {
        start = Math.min(target, start + step);
        el.textContent = start + suffix;
        if (start >= target) clearInterval(timer);
      }, 28);
      statObs.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll(".stat-num").forEach((el) => statObs.observe(el));

  /* ------------------------------------------------------------------------
     4. SKILLS & SERVICES
     ------------------------------------------------------------------------ */
  const marqueeItems = (P.skills.marquee || [])
    .map((w) => `<span class="marquee-word">${escapeHtml(w)}<span>✦</span></span>`)
    .join("");
  $("skills-marquee").innerHTML = marqueeItems + marqueeItems; // duplicated for seamless loop

  $("skills-groups").innerHTML = (P.skills.groups || [])
    .map((g) => `
      <div class="card">
        <h3 class="card-title">${escapeHtml(g.title)}</h3>
        <div class="skill-tags">${g.items.map((i) => `<span class="tag">${escapeHtml(i)}</span>`).join("")}</div>
      </div>`)
    .join("");

  $("services-list").innerHTML = (P.services || [])
    .map((s, idx) => `
      <div class="service-row">
        <span class="service-num">0${idx + 1}</span>
        <div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.description)}</p>
        </div>
        <div class="tag-row">${(s.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>
      </div>`)
    .join("");

  /* ------------------------------------------------------------------------
     5. PROJECTS + GENERATED COVER ART + MODAL
     ------------------------------------------------------------------------ */
  function generateCoverArt(title, index) {
    const palettes = [
      ["#0ea5e9", "#6366f1"], ["#f43f5e", "#f59e0b"], ["#10b981", "#06b6d4"],
      ["#8b5cf6", "#ec4899"], ["#3b82f6", "#14b8a6"], ["#eab308", "#f97316"]
    ];
    const [c1, c2] = palettes[index % palettes.length];
    const cx = 60 + ((index * 73) % 240);
    const cy = 40 + ((index * 47) % 100);
    return `
      <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pg${index}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}" />
            <stop offset="100%" stop-color="${c2}" />
          </linearGradient>
        </defs>
        <rect width="400" height="200" fill="url(#pg${index})" />
        <circle cx="${cx}" cy="${cy}" r="95" fill="rgba(255,255,255,0.14)" />
        <circle cx="${400 - cx}" cy="${200 - cy}" r="65" fill="rgba(0,0,0,0.16)" />
        <text x="24" y="176" fill="rgba(255,255,255,0.9)" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="22">${escapeHtml(title)}</text>
      </svg>`;
  }

  function coverMarkup(proj, idx) {
    return proj.image
      ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)}" loading="lazy" />`
      : generateCoverArt(proj.title, idx);
  }

  const categories = ["All", ...new Set((P.projects || []).map((p) => p.category))];
  let activeCategory = "All";

  function renderProjectFilters() {
    $("project-filters").innerHTML = categories
      .map((cat) => `<button class="filter-btn ${cat === activeCategory ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`)
      .join("");
  }

  function renderProjects() {
    const filtered = (P.projects || [])
      .map((p, i) => ({ ...p, _idx: i }))
      .filter((p) => activeCategory === "All" || p.category === activeCategory);

    $("projects-grid").innerHTML = filtered
      .map((p) => `
        <article class="project-card" data-idx="${p._idx}">
          <div class="project-cover">${coverMarkup(p, p._idx)}</div>
          <div class="project-body">
            <div class="project-top"><span>${escapeHtml(p.category)}</span><span>${escapeHtml(p.year)}</span></div>
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.description)}</p>
            <div class="tag-row">${(p.tags || []).slice(0, 3).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>
          </div>
        </article>`)
      .join("");
  }

  renderProjectFilters();
  renderProjects();

  $("project-filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderProjectFilters();
    renderProjects();
  });

  // Modal
  const modal = $("project-modal");
  function openModal(idx) {
    const p = P.projects[idx];
    if (!p) return;
    $("modal-cover").innerHTML = coverMarkup(p, idx);
    $("modal-meta").textContent = `${p.category} • ${p.year} • ${p.role}`;
    $("modal-title").textContent = p.title;
    $("modal-long").textContent = p.long || p.description;
    $("modal-highlights").innerHTML = (p.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    $("modal-tags").innerHTML = (p.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
    $("modal-actions").innerHTML = [
      p.live ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(p.live)}" target="_blank" rel="noopener">Live Demo ↗</a>` : "",
      p.code ? `<a class="btn btn-outline btn-sm" href="${escapeHtml(p.code)}" target="_blank" rel="noopener">Source Code</a>` : ""
    ].join("");
    modal.classList.remove("hidden");
  }

  $("projects-grid").addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (card) openModal(Number(card.dataset.idx));
  });
  $("modal-close").addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") modal.classList.add("hidden"); });

  /* ------------------------------------------------------------------------
     6. LIVE GITHUB REPOS (OPTIONAL)
     ------------------------------------------------------------------------ */
  if (P.githubUsername) {
    $("github-section").classList.remove("hidden");
    $("github-profile-link").href = `https://github.com/${encodeURIComponent(P.githubUsername)}`;
    fetch(`https://api.github.com/users/${encodeURIComponent(P.githubUsername)}/repos?sort=updated&per_page=30`)
      .then((r) => (r.ok ? r.json() : []))
      .then((repos) => {
        let list = Array.isArray(repos) ? repos.filter((r) => !r.fork) : [];
        if (P.githubRepos && P.githubRepos.length) {
          list = list.filter((r) => P.githubRepos.includes(r.name));
        } else {
          list = list.slice(0, 6);
        }
        $("github-grid").innerHTML = list.map((r) => `
          <a class="card repo-card" href="${escapeHtml(r.html_url)}" target="_blank" rel="noopener">
            <h3>${escapeHtml(r.name)}</h3>
            <p style="color:var(--text-muted);font-size:0.9rem;">${escapeHtml(r.description || "No description provided.")}</p>
            <div class="repo-stats">
              ${r.language ? `<span>● ${escapeHtml(r.language)}</span>` : ""}
              <span>★ ${r.stargazers_count}</span>
              <span>⑂ ${r.forks_count}</span>
            </div>
          </a>`).join("");
      })
      .catch(() => $("github-section").classList.add("hidden"));
  }

  /* ------------------------------------------------------------------------
     7. JOURNEY TIMELINE
     ------------------------------------------------------------------------ */
  function renderJourney(filter) {
    const items = (P.journey || []).filter((j) => filter === "all" || j.type === filter);
    $("journey-timeline").innerHTML = items
      .map((j) => `
        <div class="card timeline-item">
          <span class="timeline-dot"></span>
          <div class="timeline-head">
            <h3>${escapeHtml(j.role)}</h3>
            <span class="mono" style="color:var(--text-muted)">${escapeHtml(j.period)}</span>
          </div>
          <div class="timeline-org">${escapeHtml(j.org)}</div>
          <ul class="timeline-points">${(j.points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>
        </div>`)
      .join("");
  }
  renderJourney("all");
  $("journey-filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    $("journey-filters").querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderJourney(btn.dataset.filter);
  });

  /* ------------------------------------------------------------------------
     8. CONTACT FORM & FOOTER
     ------------------------------------------------------------------------ */
  $("contact-heading").innerHTML = richText(P.contact.heading);
  $("contact-text").textContent = P.contact.text;
  $("contact-email-text").textContent = P.email;
  $("footer-copy").textContent = `© ${new Date().getFullYear()} ${P.name}. Built with HTML, CSS & JS.`;

  $("copy-email-btn").addEventListener("click", () => {
    navigator.clipboard.writeText(P.email).then(() => showToast("Email copied to clipboard!"));
  });

  $("contact-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const status = $("form-status");
    const submitBtn = $("contact-submit");
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    // If Formspree ID is configured, send directly via AJAX
    if (P.contact.formspreeId) {
      submitBtn.disabled = true;
      status.textContent = "Sending...";
      try {
        const res = await fetch(`https://formspree.io/f/${encodeURIComponent(P.contact.formspreeId)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message })
        });
        if (res.ok) {
          form.reset();
          status.textContent = "Thanks! Your message has been sent.";
        } else {
          status.textContent = "Something went wrong. Please email me directly.";
        }
      } catch {
        status.textContent = "Network error. Please email me directly.";
      } finally {
        submitBtn.disabled = false;
      }
      return;
    }

    // Fallback: open visitor's default email app
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${P.email}?subject=${subject}&body=${body}`;
    status.textContent = "Opening your email app...";
  });
})();