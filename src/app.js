import { capabilities, certificates, featuredProjects, profile } from "./data.js";
import { fetchGitHubState } from "./github.js";

const LANGUAGE_COLORS = {
  Java: "#d96b43",
  JavaScript: "#d4b24c",
  TypeScript: "#4d8fd6",
  Python: "#5a9bd4",
  C: "#8a8f98",
  "C++": "#c25d7c",
  Rust: "#c9744a",
  PowerShell: "#4d8fd6",
  Other: "#7d7a72"
};

const state = {
  repos: [],
  githubUser: null,
  repoQuery: "",
  repoLang: "All",
  repoSort: "updated",
  certTrack: "All",
  lastFocused: null
};

function init() {
  initTheme();
  initClock();
  renderStaticSections();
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
  const label = document.getElementById("theme-label");
  if (label) {
    label.textContent = theme === "light" ? "Light" : "Dark";
  }
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", theme === "light" ? "#f6f4ef" : "#0e0f11");
  }
}

function initClock() {
  const el = document.getElementById("salzburg-clock");
  const update = () => {
    if (!el) return;
    const now = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZoneName: "short"
    }).format(new Date());
    el.textContent = `SBG ${now}`;
  };
  update();
  setInterval(update, 30000);
}

function renderStaticSections() {
  document.getElementById("hero-bio").textContent = profile.bio;
  document.getElementById("year").textContent = String(new Date().getFullYear());

  renderDossier();
  renderFeaturedWork();
  renderCapabilities();
  renderCertificateFilters();
  renderCertificates();
}

function renderDossier(repoCount = null) {
  const list = document.getElementById("dossier-list");
  const rows = [
    ["Location", `${profile.location} (${profile.coordinates})`],
    ["Maintainer", profile.organizations.join(" · ")],
    ["Focus", "Reverse Engineering · JVM · AI"],
    ["GitHub", `@${profile.githubUsername}${repoCount !== null ? ` (${repoCount} public)` : ""}`],
    ["Contact", profile.email]
  ];

  list.replaceChildren(...rows.map(([k, v]) => {
    const row = document.createElement("div");
    row.className = "dossier-row";
    const dt = document.createElement("dt");
    dt.textContent = k;
    const dd = document.createElement("dd");
    dd.textContent = v;
    row.append(dt, dd);
    return row;
  }));
}

function renderFeaturedWork() {
  const grid = document.getElementById("work-grid");
  grid.replaceChildren(...featuredProjects.map((project) => {
    const card = document.createElement("article");
    card.className = "work-card";

    const top = document.createElement("div");
    top.className = "work-card-top";
    const cat = document.createElement("span");
    cat.textContent = `${project.category} · ${project.role}`;
    const ver = document.createElement("span");
    ver.className = "work-version";
    ver.textContent = project.version;
    top.append(cat, ver);

    const body = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = project.title;
    const summary = document.createElement("p");
    summary.textContent = project.summary;

    const ul = document.createElement("ul");
    ul.className = "work-highlights";
    for (const item of project.highlights) {
      const li = document.createElement("li");
      li.textContent = item;
      ul.append(li);
    }
    body.append(top, h3, summary, ul);

    const foot = document.createElement("div");
    foot.className = "work-card-foot";

    const tags = document.createElement("div");
    tags.className = "tag-row";
    for (const tech of project.stack) {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tech;
      tags.append(span);
    }

    const actions = document.createElement("div");
    actions.className = "work-actions";

    const notesBtn = document.createElement("button");
    notesBtn.type = "button";
    notesBtn.className = "text-link";
    notesBtn.textContent = "Architecture →";
    notesBtn.addEventListener("click", () => openProjectDrawer(project));

    const repoLink = document.createElement("a");
    repoLink.className = "muted";
    repoLink.href = project.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.textContent = "Source ↗";

    actions.append(notesBtn, repoLink);
    foot.append(tags, actions);

    card.append(body, foot);
    return card;
  }));
}

function renderCapabilities() {
  const grid = document.getElementById("capabilities-grid");
  grid.replaceChildren(...capabilities.map((cap) => {
    const col = document.createElement("div");
    col.className = "cap-col";

    const idx = document.createElement("span");
    idx.className = "cap-col-index";
    idx.textContent = cap.index;

    const h3 = document.createElement("h3");
    h3.textContent = cap.title;

    const ul = document.createElement("ul");
    ul.className = "cap-list";
    for (const item of cap.items) {
      const li = document.createElement("li");
      li.textContent = item;
      ul.append(li);
    }

    col.append(idx, h3, ul);
    return col;
  }));
}

function renderCertificateFilters() {
  const container = document.getElementById("cert-filters");
  const tracks = ["All", ...new Set(certificates.map((c) => c.track))];
  container.replaceChildren(...tracks.map((track) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill${state.certTrack === track ? " active" : ""}`;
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
    empty.textContent = "No certificates listed in this track yet.";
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

    const title = document.createElement("span");
    title.className = "cert-title";
    title.textContent = cert.title;

    const issuer = document.createElement("span");
    issuer.className = "cert-issuer";
    issuer.textContent = cert.issuer;

    const badge = document.createElement("span");
    badge.className = `cert-badge ${cert.status}`;
    badge.textContent = cert.statusLabel;

    row.append(track, title, issuer, badge);
    row.addEventListener("click", () => openCertificateDrawer(cert));
    return row;
  }));
}

async function loadRepositories(forceRefresh) {
  const statusEl = document.getElementById("repo-status");
  const badgeEl = document.getElementById("github-sync-badge");
  statusEl.textContent = "Syncing with github.com/Kxwie-Studios…";

  const result = await fetchGitHubState(forceRefresh);
  state.repos = result.repos;
  state.githubUser = result.user;

  renderDossier(result.user.publicRepos);
  renderRepoLanguageFilters();
  renderRepositories();

  if (result.source === "fallback") {
    statusEl.textContent = `Showing cached baseline (${result.repos.length} repo)`;
    badgeEl.textContent = "OFFLINE";
  } else {
    statusEl.textContent = `Synced with github.com/${result.user.login} (${result.repos.length} public)`;
    badgeEl.textContent = "LIVE";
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
    btn.className = `pill${state.repoLang === lang ? " active" : ""}`;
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

  let items = state.repos.filter((repo) => {
    if (state.repoLang !== "All" && repo.language !== state.repoLang) {
      return false;
    }
    if (!query) return true;
    const haystack = [repo.name, repo.description, repo.language, ...(repo.topics || [])]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  items = [...items].sort((a, b) => {
    if (state.repoSort === "stars") return (b.stargazers_count || 0) - (a.stargazers_count || 0);
    if (state.repoSort === "name") return a.name.localeCompare(b.name);
    return new Date(b.pushed_at || 0).getTime() - new Date(a.pushed_at || 0).getTime();
  });

  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No repositories match the current filter.";
    list.replaceChildren(empty);
    return;
  }

  list.replaceChildren(...items.map((repo) => {
    const row = document.createElement("div");
    row.className = "repo-row";

    const nameLink = document.createElement("a");
    nameLink.className = "repo-name";
    nameLink.href = repo.html_url;
    nameLink.target = "_blank";
    nameLink.rel = "noopener noreferrer";
    nameLink.textContent = `${repo.name} ↗`;

    const desc = document.createElement("p");
    desc.className = "repo-desc";
    desc.textContent = repo.description;

    const meta = document.createElement("div");
    meta.className = "repo-meta";

    const langSpan = document.createElement("span");
    const dot = document.createElement("span");
    dot.className = "lang-dot";
    dot.style.background = LANGUAGE_COLORS[repo.language] || LANGUAGE_COLORS.Other;
    langSpan.append(dot, document.createTextNode(repo.language));

    const starsSpan = document.createElement("span");
    starsSpan.textContent = `★ ${repo.stargazers_count}`;

    const updatedSpan = document.createElement("span");
    updatedSpan.textContent = formatRelativeDate(repo.pushed_at);

    meta.append(langSpan, starsSpan, updatedSpan);
    row.append(nameLink, desc, meta);
    return row;
  }));
}

function formatRelativeDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", { year: "numeric", month: "short" }).format(d);
}

function openProjectDrawer(project) {
  const kicker = document.getElementById("drawer-kicker");
  const body = document.getElementById("drawer-body");
  kicker.textContent = `PROJECT // ${project.id.toUpperCase()}`;

  const title = document.createElement("h3");
  title.id = "drawer-title";
  title.textContent = project.title;

  const summary = document.createElement("p");
  summary.textContent = project.summary;

  const kv = document.createElement("div");
  kv.className = "drawer-kv";
  for (const [k, v] of [
    ["Role", project.role],
    ["Version", project.version],
    ["Domain", project.category],
    ["Stack", project.stack.join(", ")]
  ]) {
    const cell = document.createElement("div");
    const ks = document.createElement("span");
    ks.className = "k";
    ks.textContent = k;
    const vs = document.createElement("span");
    vs.className = "v";
    vs.textContent = v;
    cell.append(ks, vs);
    kv.append(cell);
  }

  const archWrap = document.createElement("div");
  const archHead = document.createElement("h4");
  archHead.textContent = "Architecture & Engineering Notes";
  const archList = document.createElement("ul");
  archList.className = "drawer-list";
  for (const note of project.architecture) {
    const li = document.createElement("li");
    li.textContent = note;
    archList.append(li);
  }
  archWrap.append(archHead, archList);

  const linkWrap = document.createElement("div");
  const link = document.createElement("a");
  link.className = "btn btn-primary";
  link.href = project.repoUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open on GitHub ↗";
  linkWrap.append(link);

  body.replaceChildren(title, summary, kv, archWrap, linkWrap);
  showDrawer();
}

function openCertificateDrawer(cert) {
  const kicker = document.getElementById("drawer-kicker");
  const body = document.getElementById("drawer-body");
  kicker.textContent = `CREDENTIAL // ${cert.track.toUpperCase()}`;

  const title = document.createElement("h3");
  title.id = "drawer-title";
  title.textContent = cert.title;

  const kv = document.createElement("div");
  kv.className = "drawer-kv";
  for (const [k, v] of [
    ["Track", cert.track],
    ["Status", cert.statusLabel],
    ["Issuer", cert.issuer],
    ["Date", cert.date]
  ]) {
    const cell = document.createElement("div");
    const ks = document.createElement("span");
    ks.className = "k";
    ks.textContent = k;
    const vs = document.createElement("span");
    vs.className = "v";
    vs.textContent = v;
    cell.append(ks, vs);
    kv.append(cell);
  }

  const notesWrap = document.createElement("div");
  const notesHead = document.createElement("h4");
  notesHead.textContent = "Details";
  const notes = document.createElement("p");
  notes.textContent = cert.notes;
  notesWrap.append(notesHead, notes);

  const elements = [title, kv, notesWrap];
  if (cert.credentialUrl) {
    const wrap = document.createElement("div");
    const link = document.createElement("a");
    link.className = "btn btn-primary";
    link.href = cert.credentialUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Verify Credential ↗";
    wrap.append(link);
    elements.push(wrap);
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

async function copyEmail(feedbackEl, defaultLabel) {
  try {
    await navigator.clipboard.writeText(profile.email);
    feedbackEl.textContent = "Copied";
    setTimeout(() => {
      feedbackEl.textContent = defaultLabel;
    }, 1600);
  } catch {
    window.location.href = `mailto:${profile.email}`;
  }
}

function bindEvents() {
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "light" ? "dark" : "light");
  });

  document.getElementById("hero-copy-email").addEventListener("click", () => {
    copyEmail(document.getElementById("hero-copy-hint"), "Copy");
  });

  document.getElementById("footer-copy-email").addEventListener("click", (e) => {
    copyEmail(e.currentTarget, "Copy email");
  });

  document.getElementById("open-featured-release").addEventListener("click", () => {
    openProjectDrawer(featuredProjects[0]);
  });

  document.getElementById("repo-search").addEventListener("input", (e) => {
    state.repoQuery = e.target.value;
    renderRepositories();
  });

  document.getElementById("repo-sort").addEventListener("change", (e) => {
    state.repoSort = e.target.value;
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
    if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT") {
      return;
    }
    if (e.key === "/") {
      e.preventDefault();
      const input = document.getElementById("repo-search");
      input.scrollIntoView({ behavior: "smooth", block: "center" });
      input.focus();
    } else if (e.key.toLowerCase() === "t") {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "light" ? "dark" : "light");
    }
  });
}

init();
