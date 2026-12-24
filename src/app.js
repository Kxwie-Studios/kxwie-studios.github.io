import { certificates, featuredProjects, focusAreas, profile, repoReleases } from "./data.js?v=7";
import { fetchGitHubState } from "./github.js?v=7";

const LANGUAGE_COLORS = {
  Java: "#e07a5f",
  Rust: "#dea584",
  Python: "#4b8bbe",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  C: "#8a94a6",
  "C++": "#f34b7d",
  PowerShell: "#5391fe",
  Other: "#7b8190"
};

const FOCUS_ICONS = {
  shield: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.75 13 3.7v4.1c0 3.05-2.1 5.45-5 6.45-2.9-1-5-3.4-5-6.45V3.7L8 1.75Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M6.1 8.1 7.4 9.4l2.7-2.8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cpu: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="4.25" y="4.25" width="7.5" height="7.5" rx="1.5" stroke="currentColor" stroke-width="1.3"/><path d="M6.25 1.75v2.5M9.75 1.75v2.5M6.25 11.75v2.5M9.75 11.75v2.5M1.75 6.25h2.5M1.75 9.75h2.5M11.75 6.25h2.5M11.75 9.75h2.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
  nodes: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="3.5" cy="8" r="1.75" stroke="currentColor" stroke-width="1.3"/><circle cx="12.5" cy="3.75" r="1.75" stroke="currentColor" stroke-width="1.3"/><circle cx="12.5" cy="12.25" r="1.75" stroke="currentColor" stroke-width="1.3"/><path d="M5.1 7.2 10.9 4.5M5.1 8.8l5.8 2.7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>'
};

const state = {
  repos: [],
  projectDomain: "All",
  repoQuery: "",
  repoLang: "All",
  certTrack: "All",
  cmdQuery: "",
  cmdIndex: 0,
  lastFocused: null
};

function init() {
  initTheme();
  renderStatic();
  bindEvents();
  initScrollSpy();
  initScrollProgress();
  initReveal();
  loadRepositories(false);
}

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  const preferred = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  applyTheme(saved || preferred);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", theme === "light" ? "#fcfcfd" : "#08090a");
  }
}

function attachSheen(el) {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
}

function renderStatic() {
  document.getElementById("hero-bio").textContent = profile.bio;
  document.getElementById("year").textContent = String(new Date().getFullYear());
  renderProjectFilters();
  renderProjects();
  renderFocus();
  renderCertificateFilters();
  renderCertificates();
}

function renderProjectFilters() {
  const container = document.getElementById("project-filters");
  const domains = ["All", ...new Set(featuredProjects.map((p) => p.domain))];
  container.replaceChildren(...domains.map((domain) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill${state.projectDomain === domain ? " active" : ""}`;
    btn.textContent = domain;
    btn.addEventListener("click", () => {
      state.projectDomain = domain;
      renderProjectFilters();
      renderProjects();
    });
    return btn;
  }));
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  const filtered = state.projectDomain === "All"
    ? featuredProjects
    : featuredProjects.filter((p) => p.domain === state.projectDomain);

  grid.replaceChildren(...filtered.map((project, idx) => {
    const isWide = Boolean(project.wide) && (state.projectDomain === "All" || (filtered.length % 2 === 1 && idx === filtered.length - 1));
    const card = document.createElement("article");
    card.className = `surface-card project-card${isWide ? " project-card--wide" : ""}`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${project.title} — ${project.category}`);

    const top = document.createElement("div");
    top.className = "project-top";

    const role = document.createElement("span");
    role.className = "project-role";
    role.textContent = project.category;

    const version = document.createElement("span");
    version.className = `project-version${project.version === "Active" ? " active" : ""}`;
    version.textContent = project.version;

    top.append(role, version);

    const body = document.createElement("div");
    body.className = "project-body";

    const h3 = document.createElement("h3");
    h3.className = "project-title";
    h3.textContent = project.title;

    const summary = document.createElement("p");
    summary.className = "project-summary";
    summary.textContent = project.summary;

    body.append(top, h3, summary);

    const foot = document.createElement("div");
    foot.className = "project-foot";

    const tags = document.createElement("div");
    tags.className = "tag-row";
    for (const tech of project.stack) {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tech;
      tags.append(span);
    }

    const links = document.createElement("div");
    links.className = "card-links";

    const source = document.createElement("a");
    source.className = "card-source";
    source.href = project.repoUrl;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.textContent = "GitHub ↗";
    source.addEventListener("click", (e) => e.stopPropagation());

    const inspect = document.createElement("span");
    inspect.className = "card-inspect";
    inspect.textContent = "Notes →";

    links.append(source, inspect);
    foot.append(tags, links);
    card.append(body, foot);

    attachSheen(card);
    card.addEventListener("click", () => openProjectDrawer(project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectDrawer(project);
      }
    });

    return card;
  }));
}

function renderFocus() {
  const grid = document.getElementById("focus-grid");
  grid.replaceChildren(...focusAreas.map((area) => {
    const card = document.createElement("article");
    card.className = "surface-card focus-card";

    const body = document.createElement("div");

    const head = document.createElement("div");
    head.className = "focus-card-head";

    const icon = document.createElement("div");
    icon.className = "focus-icon";
    icon.innerHTML = FOCUS_ICONS[area.icon] || FOCUS_ICONS.cpu;

    const idx = document.createElement("span");
    idx.className = "focus-index";
    idx.textContent = area.index;

    head.append(icon, idx);

    const h3 = document.createElement("h3");
    h3.textContent = area.title;

    const summary = document.createElement("p");
    summary.className = "focus-summary";
    summary.textContent = area.summary;

    body.append(head, h3, summary);

    const chips = document.createElement("div");
    chips.className = "focus-chips";
    for (const skill of area.skills) {
      const span = document.createElement("span");
      span.className = "focus-chip";
      span.textContent = skill;
      chips.append(span);
    }

    card.append(body, chips);
    attachSheen(card);
    return card;
  }));
}

function renderCertificateFilters() {
  const container = document.getElementById("cert-filters");
  const tracks = ["All", ...new Set(certificates.map((c) => c.track))];
  container.replaceChildren(...tracks.map((track) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill${state.certTrack === track ? " active" : ""}`;
    btn.textContent = track;
    btn.addEventListener("click", () => {
      state.certTrack = track;
      renderCertificateFilters();
      renderCertificates();
    });
    return btn;
  }));
}

function renderCertificates() {
  const grid = document.getElementById("cert-grid");
  const filtered = state.certTrack === "All"
    ? certificates
    : certificates.filter((c) => c.track === state.certTrack);

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No certificates in this track yet.";
    grid.replaceChildren(empty);
    return;
  }

  grid.replaceChildren(...filtered.map((cert) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `surface-card cert-card cert-card--${cert.status}`;

    const body = document.createElement("div");

    const top = document.createElement("div");
    top.className = "cert-card-top";

    const track = document.createElement("span");
    track.className = "cert-track";
    track.textContent = cert.track;

    const status = document.createElement("span");
    status.className = `cert-status ${cert.status}`;
    const dot = document.createElement("span");
    dot.className = "cert-dot";
    status.append(dot, document.createTextNode(cert.statusLabel));

    top.append(track, status);

    const h3 = document.createElement("h3");
    h3.className = "cert-title";
    h3.textContent = cert.title;

    const scope = document.createElement("p");
    scope.className = "cert-scope";
    scope.textContent = cert.scope;

    body.append(top, h3, scope);

    const foot = document.createElement("div");
    foot.className = "cert-foot";

    const tags = document.createElement("div");
    tags.className = "tag-row";
    for (const topic of cert.topics) {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = topic;
      tags.append(span);
    }

    const metaLine = document.createElement("div");
    metaLine.className = "cert-meta-line";

    const metaLeft = document.createElement("span");
    metaLeft.textContent = cert.issuer ? `${cert.issuer} · ${cert.date}` : cert.date;

    const cta = document.createElement("span");
    cta.className = "cert-cta";
    cta.textContent = cert.credentialUrl ? "Verify ↗" : "Details →";

    metaLine.append(metaLeft, cta);
    foot.append(tags, metaLine);

    card.append(body, foot);
    attachSheen(card);
    card.addEventListener("click", () => openCertificateDrawer(cert));
    return card;
  }));
}

async function loadRepositories(forceRefresh) {
  const statusWrap = document.getElementById("repo-status");
  const statusText = document.getElementById("repo-status-text");
  statusText.textContent = "Syncing…";

  const result = await fetchGitHubState(forceRefresh);
  state.repos = result.repos;

  const statRepos = document.getElementById("stat-repos");
  if (statRepos) {
    statRepos.textContent = String(result.repos.length);
  }

  renderRepoLanguageFilters();
  renderRepositories();

  if (result.source === "fallback") {
    statusWrap.classList.add("offline");
    statusText.textContent = `${result.repos.length} repositories`;
  } else {
    statusWrap.classList.remove("offline");
    statusText.textContent = `Synced · ${result.repos.length} public`;
  }
}

function renderRepoLanguageFilters() {
  const container = document.getElementById("repo-lang-filters");
  const langs = ["All", ...new Set(state.repos.map((r) => r.language).filter(Boolean))];
  if (!langs.includes(state.repoLang)) {
    state.repoLang = "All";
  }

  container.replaceChildren(...langs.map((lang) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill${state.repoLang === lang ? " active" : ""}`;
    btn.textContent = lang;
    btn.addEventListener("click", () => {
      state.repoLang = lang;
      renderRepoLanguageFilters();
      renderRepositories();
    });
    return btn;
  }));
}

function renderRepositories() {
  const list = document.getElementById("repo-list");
  const query = state.repoQuery.trim().toLowerCase();

  const items = state.repos
    .filter((repo) => {
      if (state.repoLang !== "All" && repo.language !== state.repoLang) {
        return false;
      }
      if (!query) return true;
      const haystack = [repo.name, repo.description, repo.language, ...(repo.topics || [])]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => new Date(b.pushed_at || 0).getTime() - new Date(a.pushed_at || 0).getTime());

  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No repositories match your filter.";
    list.replaceChildren(empty);
    return;
  }

  list.replaceChildren(...items.map((repo) => {
    const row = document.createElement("a");
    row.className = "repo-row";
    row.href = repo.html_url;
    row.target = "_blank";
    row.rel = "noopener noreferrer";

    const nameWrap = document.createElement("div");
    nameWrap.className = "repo-name-wrap";

    const name = document.createElement("span");
    name.className = "repo-name";
    name.append(document.createTextNode(repo.name));

    const arrow = document.createElement("span");
    arrow.className = "repo-arrow";
    arrow.textContent = "↗";
    name.append(arrow);

    nameWrap.append(name);

    const relTag = repoReleases[repo.name.toLowerCase()];
    if (relTag) {
      const badge = document.createElement("span");
      badge.className = "repo-ver";
      badge.textContent = relTag;
      nameWrap.append(badge);
    }

    const desc = document.createElement("p");
    desc.className = "repo-desc";
    desc.textContent = repo.description;

    const meta = document.createElement("div");
    meta.className = "repo-meta";

    const lang = document.createElement("span");
    lang.className = "lang-chip";
    const dot = document.createElement("span");
    dot.className = "lang-dot";
    dot.style.background = LANGUAGE_COLORS[repo.language] || LANGUAGE_COLORS.Other;
    lang.append(dot, document.createTextNode(repo.language));
    meta.append(lang);

    if (repo.stargazers_count > 0) {
      const stars = document.createElement("span");
      stars.textContent = `★ ${repo.stargazers_count}`;
      meta.append(stars);
    }

    const updated = document.createElement("span");
    updated.textContent = formatMonthYear(repo.pushed_at);
    meta.append(updated);

    row.append(nameWrap, desc, meta);
    return row;
  }));
}

function formatMonthYear(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(d);
}

function openProjectDrawer(project) {
  const kicker = document.getElementById("drawer-kicker");
  const body = document.getElementById("drawer-body");
  kicker.textContent = project.category;

  const title = document.createElement("h3");
  title.id = "drawer-title";
  title.textContent = project.title;

  const summary = document.createElement("p");
  summary.textContent = project.summary;

  const meta = document.createElement("div");
  meta.className = "sheet-meta";
  for (const [k, v] of [
    ["Role", project.role],
    ["Version", project.version],
    ["Domain", project.domain],
    ["Stack", project.stack.join(", ")]
  ]) {
    const item = document.createElement("div");
    item.className = "sheet-meta-item";
    const ks = document.createElement("span");
    ks.className = "sheet-meta-k";
    ks.textContent = k;
    const vs = document.createElement("span");
    vs.className = "sheet-meta-v";
    vs.textContent = v;
    item.append(ks, vs);
    meta.append(item);
  }

  const children = [title, summary, meta];

  if (project.quickCommand) {
    const cmdBox = document.createElement("div");
    cmdBox.className = "sheet-section";
    const h4 = document.createElement("h4");
    h4.textContent = "Quick Start";
    const row = document.createElement("div");
    row.className = "cmd-snippet";
    const code = document.createElement("code");
    code.textContent = project.quickCommand;
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "cmd-copy";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(project.quickCommand);
        copyBtn.textContent = "Copied";
        setTimeout(() => { copyBtn.textContent = "Copy"; }, 1400);
      } catch {
      }
    });
    row.append(code, copyBtn);
    cmdBox.append(h4, row);
    children.push(cmdBox);
  }

  const notes = document.createElement("div");
  notes.className = "sheet-section";
  const h4 = document.createElement("h4");
  h4.textContent = "Technical Notes";
  const ul = document.createElement("ul");
  ul.className = "sheet-list";
  for (const line of project.details) {
    const li = document.createElement("li");
    li.textContent = line;
    ul.append(li);
  }
  notes.append(h4, ul);
  children.push(notes);

  const actions = document.createElement("div");
  actions.className = "sheet-actions";

  const repoBtn = document.createElement("a");
  repoBtn.className = "btn btn-primary";
  repoBtn.href = project.repoUrl;
  repoBtn.target = "_blank";
  repoBtn.rel = "noopener noreferrer";
  repoBtn.textContent = "View on GitHub ↗";
  actions.append(repoBtn);

  if (project.releaseUrl) {
    const relBtn = document.createElement("a");
    relBtn.className = "btn btn-secondary";
    relBtn.href = project.releaseUrl;
    relBtn.target = "_blank";
    relBtn.rel = "noopener noreferrer";
    relBtn.textContent = `Release ${project.version} ↗`;
    actions.append(relBtn);
  }

  children.push(actions);
  body.replaceChildren(...children);
  showDrawer();
}

function openCertificateDrawer(cert) {
  const kicker = document.getElementById("drawer-kicker");
  const body = document.getElementById("drawer-body");
  kicker.textContent = cert.track;

  const title = document.createElement("h3");
  title.id = "drawer-title";
  title.textContent = cert.title;

  const scope = document.createElement("p");
  scope.textContent = cert.scope;

  const meta = document.createElement("div");
  meta.className = "sheet-meta";
  const rows = [
    ["Track", cert.track],
    ["Status", cert.statusLabel],
    ["Timeline", cert.date]
  ];
  if (cert.issuer) rows.push(["Issuer", cert.issuer]);

  for (const [k, v] of rows) {
    const item = document.createElement("div");
    item.className = "sheet-meta-item";
    const ks = document.createElement("span");
    ks.className = "sheet-meta-k";
    ks.textContent = k;
    const vs = document.createElement("span");
    vs.className = "sheet-meta-v";
    vs.textContent = v;
    item.append(ks, vs);
    meta.append(item);
  }

  const notes = document.createElement("div");
  notes.className = "sheet-section";
  const h4 = document.createElement("h4");
  h4.textContent = "Track Scope";
  const p = document.createElement("p");
  p.style.margin = "0";
  p.style.color = "var(--ink-2)";
  p.style.fontSize = "0.9rem";
  p.textContent = cert.notes;
  notes.append(h4, p);

  const elements = [title, scope, meta, notes];
  if (cert.credentialUrl) {
    const actions = document.createElement("div");
    actions.className = "sheet-actions";
    const link = document.createElement("a");
    link.className = "btn btn-primary";
    link.href = cert.credentialUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Verify Credential ↗";
    actions.append(link);
    elements.push(actions);
  }

  body.replaceChildren(...elements);
  showDrawer();
}

function showDrawer() {
  closeCommandPalette();
  state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const backdrop = document.getElementById("drawer-backdrop");
  const drawer = document.getElementById("detail-drawer");
  backdrop.setAttribute("data-open", "true");
  backdrop.setAttribute("aria-hidden", "false");
  drawer.setAttribute("data-open", "true");
  drawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("drawer-close").focus();
}

function closeDrawer() {
  const drawer = document.getElementById("detail-drawer");
  if (drawer.getAttribute("data-open") !== "true") return;
  const backdrop = document.getElementById("drawer-backdrop");
  backdrop.setAttribute("data-open", "false");
  backdrop.setAttribute("aria-hidden", "true");
  drawer.setAttribute("data-open", "false");
  drawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  state.lastFocused?.focus();
  state.lastFocused = null;
}

function buildCommands() {
  const list = [];
  for (const p of featuredProjects) {
    list.push({
      group: "Projects",
      label: p.title,
      hint: `${p.category} · ${p.version}`,
      keywords: `${p.title} ${p.category} ${p.stack.join(" ")} ${p.version}`,
      run: () => openProjectDrawer(p)
    });
  }
  list.push(
    {
      group: "Navigate",
      label: "Jump to Projects",
      hint: "#projects",
      keywords: "projects work portfolio",
      run: () => scrollToSection("projects")
    },
    {
      group: "Navigate",
      label: "Jump to Open Source",
      hint: "#repositories",
      keywords: "open source repositories github",
      run: () => scrollToSection("repositories")
    },
    {
      group: "Navigate",
      label: "Jump to Focus",
      hint: "#focus",
      keywords: "focus stack skills",
      run: () => scrollToSection("focus")
    },
    {
      group: "Navigate",
      label: "Jump to Certificates",
      hint: "#certificates",
      keywords: "certificates credentials tracks",
      run: () => scrollToSection("certificates")
    },
    {
      group: "Actions",
      label: "Copy email address",
      hint: profile.email,
      keywords: "email contact copy mail",
      run: () => copyEmail()
    },
    {
      group: "Actions",
      label: "Open GitHub profile",
      hint: "github.com/Kxwie-Studios ↗",
      keywords: "github profile kxwie studios",
      run: () => window.open(profile.githubUrl, "_blank", "noopener,noreferrer")
    },
    {
      group: "Actions",
      label: "Toggle Dark / Light theme",
      hint: "Appearance",
      keywords: "theme dark light mode appearance",
      run: () => {
        const cur = document.documentElement.getAttribute("data-theme");
        applyTheme(cur === "light" ? "dark" : "light");
      }
    }
  );
  return list;
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function filteredCommands() {
  const q = state.cmdQuery.trim().toLowerCase();
  const all = buildCommands();
  if (!q) return all;
  return all.filter((c) => `${c.group} ${c.label} ${c.hint} ${c.keywords}`.toLowerCase().includes(q));
}

function renderCommandList() {
  const listEl = document.getElementById("cmd-list");
  const items = filteredCommands();
  if (state.cmdIndex >= items.length) state.cmdIndex = 0;
  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No matching commands.";
    listEl.replaceChildren(empty);
    return;
  }

  let lastGroup = "";
  const nodes = [];
  items.forEach((item, idx) => {
    if (item.group !== lastGroup) {
      lastGroup = item.group;
      const heading = document.createElement("div");
      heading.className = "cmd-group";
      heading.textContent = item.group;
      nodes.push(heading);
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cmd-item${idx === state.cmdIndex ? " active" : ""}`;
    const lbl = document.createElement("span");
    lbl.className = "cmd-item-label";
    lbl.textContent = item.label;
    const hint = document.createElement("span");
    hint.className = "cmd-item-hint";
    hint.textContent = item.hint;
    btn.append(lbl, hint);
    btn.addEventListener("mouseenter", () => {
      state.cmdIndex = idx;
      listEl.querySelectorAll(".cmd-item").forEach((el, i) => el.classList.toggle("active", i === idx));
    });
    btn.addEventListener("click", () => {
      closeCommandPalette();
      item.run();
    });
    nodes.push(btn);
  });
  listEl.replaceChildren(...nodes);
}

function openCommandPalette() {
  closeDrawer();
  state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  state.cmdQuery = "";
  state.cmdIndex = 0;
  const modal = document.getElementById("cmd-modal");
  const input = document.getElementById("cmd-input");
  input.value = "";
  renderCommandList();
  modal.setAttribute("data-open", "true");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  input.focus();
}

function closeCommandPalette() {
  const modal = document.getElementById("cmd-modal");
  if (!modal || modal.getAttribute("data-open") !== "true") return;
  modal.setAttribute("data-open", "false");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  state.lastFocused?.focus();
  state.lastFocused = null;
}

async function copyEmail() {
  const btn = document.getElementById("copy-email-btn");
  const label = document.getElementById("copy-email-label");
  try {
    await navigator.clipboard.writeText(profile.email);
    btn.classList.add("copied");
    label.textContent = "Copied to clipboard";
    setTimeout(() => {
      btn.classList.remove("copied");
      label.textContent = profile.email;
    }, 1800);
  } catch {
    window.location.href = `mailto:${profile.email}`;
  }
}

function initScrollSpy() {
  if (!("IntersectionObserver" in window)) return;
  const sectionIds = ["projects", "repositories", "focus", "certificates"];
  const links = document.querySelectorAll(".nav a, .mobile-nav a");
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = `#${entry.target.id}`;
        for (const a of links) {
          a.classList.toggle("active", a.getAttribute("href") === target);
        }
      }
    },
    { rootMargin: "-15% 0px -65% 0px" }
  );
  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  }
}

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    bar.style.width = `${pct.toFixed(2)}%`;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initReveal() {
  const nodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    nodes.forEach((n) => n.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.06 }
  );
  nodes.forEach((n) => io.observe(n));
}

function bindEvents() {
  document.getElementById("theme-toggle").addEventListener("click", (e) => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "light" ? "dark" : "light");
    e.currentTarget.blur();
  });

  document.getElementById("cmd-trigger").addEventListener("click", openCommandPalette);
  document.getElementById("cmd-modal").addEventListener("click", (e) => {
    if (e.target.id === "cmd-modal") closeCommandPalette();
  });

  const cmdInput = document.getElementById("cmd-input");
  cmdInput.addEventListener("input", (e) => {
    state.cmdQuery = e.target.value;
    state.cmdIndex = 0;
    renderCommandList();
  });
  cmdInput.addEventListener("keydown", (e) => {
    const items = filteredCommands();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      state.cmdIndex = items.length ? (state.cmdIndex + 1) % items.length : 0;
      renderCommandList();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      state.cmdIndex = items.length ? (state.cmdIndex - 1 + items.length) % items.length : 0;
      renderCommandList();
    } else if (e.key === "Enter" && items[state.cmdIndex]) {
      e.preventDefault();
      const chosen = items[state.cmdIndex];
      closeCommandPalette();
      chosen.run();
    }
  });

  document.getElementById("copy-email-btn").addEventListener("click", copyEmail);

  document.getElementById("repo-search").addEventListener("input", (e) => {
    state.repoQuery = e.target.value;
    renderRepositories();
  });

  document.getElementById("refresh-repos").addEventListener("click", () => {
    loadRepositories(true);
  });

  document.getElementById("drawer-close").addEventListener("click", closeDrawer);
  document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const modal = document.getElementById("cmd-modal");
      if (modal.getAttribute("data-open") === "true") {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
      return;
    }
    if (e.key === "Escape") {
      closeCommandPalette();
      closeDrawer();
      return;
    }
    const activeTag = document.activeElement?.tagName;
    if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;
    if (e.key === "/") {
      e.preventDefault();
      const input = document.getElementById("repo-search");
      input.scrollIntoView({ behavior: "smooth", block: "center" });
      input.focus();
    }
  });
}

init();
