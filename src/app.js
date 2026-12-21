import { certificates, featuredProjects, focusAreas, profile } from "./data.js?v=2";
import { fetchGitHubState } from "./github.js?v=2";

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

const state = {
  repos: [],
  repoQuery: "",
  repoLang: "All",
  certTrack: "All",
  lastFocused: null
};

function init() {
  initTheme();
  renderStatic();
  bindEvents();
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

function renderStatic() {
  document.getElementById("hero-bio").textContent = profile.bio;
  document.getElementById("year").textContent = String(new Date().getFullYear());
  renderProjects();
  renderFocus();
  renderCertificateFilters();
  renderCertificates();
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  grid.replaceChildren(...featuredProjects.map((project) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${project.title} — ${project.category}`);

    const top = document.createElement("div");
    top.className = "project-top";

    const role = document.createElement("span");
    role.className = "project-role";
    role.textContent = project.category;

    const version = document.createElement("span");
    version.className = "project-version";
    version.textContent = project.version;

    top.append(role, version);

    const body = document.createElement("div");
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

    links.append(source);
    foot.append(tags, links);
    card.append(body, foot);

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });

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
    const col = document.createElement("div");
    col.className = "focus-col";

    const h3 = document.createElement("h3");
    h3.textContent = area.title;

    const ul = document.createElement("ul");
    ul.className = "focus-list";
    for (const item of area.items) {
      const li = document.createElement("li");
      li.textContent = item;
      ul.append(li);
    }

    col.append(h3, ul);
    return col;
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
  const list = document.getElementById("cert-list");
  const filtered = state.certTrack === "All"
    ? certificates
    : certificates.filter((c) => c.track === state.certTrack);

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No credentials in this track yet.";
    list.replaceChildren(empty);
    return;
  }

  list.replaceChildren(...filtered.map((cert) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "cert-row";

    const track = document.createElement("span");
    track.className = "cert-track";
    track.textContent = cert.track;

    const titleWrap = document.createElement("span");
    titleWrap.className = "cert-title";
    titleWrap.textContent = cert.title;

    if (cert.issuer) {
      const issuer = document.createElement("span");
      issuer.className = "cert-issuer-inline";
      issuer.textContent = `· ${cert.issuer}`;
      titleWrap.append(issuer);
    }

    const status = document.createElement("span");
    status.className = `cert-status ${cert.status}`;
    status.textContent = cert.statusLabel;

    row.append(track, titleWrap, status);
    row.addEventListener("click", () => openCertificateDrawer(cert));
    return row;
  }));
}

async function loadRepositories(forceRefresh) {
  const statusWrap = document.getElementById("repo-status");
  const statusText = document.getElementById("repo-status-text");
  statusText.textContent = "Syncing…";

  const result = await fetchGitHubState(forceRefresh);
  state.repos = result.repos;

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

    const name = document.createElement("span");
    name.className = "repo-name";
    name.append(document.createTextNode(repo.name));

    const arrow = document.createElement("span");
    arrow.className = "repo-arrow";
    arrow.textContent = "↗";
    name.append(arrow);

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

    row.append(name, desc, meta);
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

  body.replaceChildren(title, summary, meta, notes, actions);
  showDrawer();
}

function openCertificateDrawer(cert) {
  const kicker = document.getElementById("drawer-kicker");
  const body = document.getElementById("drawer-body");
  kicker.textContent = cert.track;

  const title = document.createElement("h3");
  title.id = "drawer-title";
  title.textContent = cert.title;

  const meta = document.createElement("div");
  meta.className = "sheet-meta";
  const rows = [
    ["Track", cert.track],
    ["Status", cert.statusLabel]
  ];
  if (cert.issuer) rows.push(["Issuer", cert.issuer]);
  if (cert.date && cert.date !== cert.statusLabel) rows.push(["Date", cert.date]);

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
  h4.textContent = "Overview";
  const p = document.createElement("p");
  p.style.margin = "0";
  p.style.color = "var(--ink-2)";
  p.style.fontSize = "0.9rem";
  p.textContent = cert.notes;
  notes.append(h4, p);

  const elements = [title, meta, notes];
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
  state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  document.getElementById("drawer-backdrop").hidden = false;
  document.getElementById("detail-drawer").hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("drawer-close").focus();
}

function closeDrawer() {
  const drawer = document.getElementById("detail-drawer");
  if (drawer.hidden) return;
  document.getElementById("drawer-backdrop").hidden = true;
  drawer.hidden = true;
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

function bindEvents() {
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "light" ? "dark" : "light");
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
    if (e.key === "Escape") {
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
