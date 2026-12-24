import {
  allProjects,
  kiwiTweaks,
  openSourceProjects,
  outputSamples,
  profile
} from "./data.js?v=12";
import { fetchGitHubState } from "./github.js?v=12";

const LANDMARK_IDS = ["site-header", "top", "site-footer"];

const state = {
  repos: [],
  generatedAt: null,
  activeSample: outputSamples[0].id,
  activeProjectId: null,
  lastFocused: null,
  toastTimer: null
};

function init() {
  document.getElementById("year").textContent = String(new Date().getFullYear());
  renderLedger();
  renderSampleTabs();
  renderSamplePanel();
  bindEvents();
  initScrollSpy();
  loadRepos(false);
  openProjectFromUrl();
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#fafafa" : "#0c0d10");
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.setAttribute("data-visible", "true");
  if (state.toastTimer) clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => el.setAttribute("data-visible", "false"), 2000);
}

function getRepoMeta(repoName) {
  if (!repoName) return null;
  const key = repoName.toLowerCase();
  return state.repos.find((r) => r.name.toLowerCase() === key) || null;
}

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "";
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function formatMonthYear(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(d);
}

function renderKiwiHeaderMeta() {
  const meta = getRepoMeta(kiwiTweaks.repoName);
  const verEl = document.getElementById("kiwi-ver");
  const dlEl = document.getElementById("kiwi-dl-link");
  const rel = meta?.latest_release;
  if (verEl && rel?.tag) verEl.textContent = rel.tag;
  if (dlEl && rel?.asset_url) {
    dlEl.href = rel.asset_url;
    const size = formatBytes(rel.asset_size);
    dlEl.textContent = size ? `Download installer (${size})` : "Download installer";
  }
}

function renderLedger() {
  const host = document.getElementById("oss-ledger");
  host.replaceChildren(...openSourceProjects.map((project) => {
    const meta = getRepoMeta(project.repoName);
    const ver = meta?.latest_release?.tag || project.version;
    const asset = meta?.latest_release?.asset_url ? meta.latest_release : null;

    const row = document.createElement("div");
    row.className = "ledger-row";

    const nameCol = document.createElement("div");
    nameCol.className = "ledger-name-col";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ledger-trigger";
    btn.textContent = project.title;
    btn.addEventListener("click", () => openProjectDrawer(project));

    const verSpan = document.createElement("span");
    verSpan.className = "mono-ver";
    verSpan.textContent = ver;

    nameCol.append(btn, verSpan);

    const summary = document.createElement("p");
    summary.className = "ledger-summary";
    summary.textContent = project.shortSummary;

    const right = document.createElement("div");
    right.className = "ledger-meta";

    const lang = document.createElement("span");
    lang.textContent = project.language;
    right.append(lang);

    if (asset && asset.asset_name) {
      const ext = asset.asset_name.includes(".")
        ? asset.asset_name.slice(asset.asset_name.lastIndexOf("."))
        : "";
      const dl = document.createElement("a");
      dl.className = "ledger-dl";
      dl.href = asset.asset_url;
      dl.target = "_blank";
      dl.rel = "noopener noreferrer";
      dl.title = `Download ${asset.asset_name}`;
      dl.textContent = ext ? `↓ ${ext}` : "↓ release";
      right.append(dl);
    } else {
      const gh = document.createElement("a");
      gh.className = "ledger-dl";
      gh.href = project.repoUrl;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      gh.textContent = "Source ↗";
      right.append(gh);
    }

    row.append(nameCol, summary, right);
    return row;
  }));

  const foot = document.getElementById("ledger-foot");
  const passingCount = openSourceProjects.filter((p) => getRepoMeta(p.repoName)?.ci?.conclusion === "success").length;
  const dateLabel = formatMonthYear(state.generatedAt);
  const parts = [];
  if (passingCount > 0) {
    parts.push(`${passingCount}/${openSourceProjects.length} passing CI on GitHub Actions`);
  }
  if (dateLabel) {
    parts.push(`updated ${dateLabel}`);
  }
  parts.push("click any row for architecture notes and CLI usage");
  foot.textContent = `${parts.join(" · ")}.`;
}

function renderSampleTabs() {
  const host = document.getElementById("sample-tabs");
  host.replaceChildren(...outputSamples.map((sample) => {
    const active = sample.id === state.activeSample;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.id = `tab-${sample.id}`;
    btn.setAttribute("aria-selected", String(active));
    btn.setAttribute("aria-controls", "sample-panel");
    btn.className = `tab-btn${active ? " active" : ""}`;
    btn.textContent = sample.label;
    btn.addEventListener("click", () => {
      state.activeSample = sample.id;
      renderSampleTabs();
      renderSamplePanel();
    });
    return btn;
  }));
}

function renderSamplePanel() {
  const panel = document.getElementById("sample-panel");
  const sample = outputSamples.find((s) => s.id === state.activeSample) || outputSamples[0];
  panel.setAttribute("aria-labelledby", `tab-${sample.id}`);

  const cap = document.createElement("div");
  cap.className = "sample-caption";
  const text = document.createElement("span");
  text.textContent = sample.caption;
  const meta = document.createElement("span");
  meta.className = "sample-meta";
  meta.textContent = sample.meta;
  cap.append(text, meta);

  const nodes = [cap];

  if (sample.type === "code-pair") {
    const pair = document.createElement("div");
    pair.className = "code-pair";
    for (const pane of sample.panes) {
      const col = document.createElement("div");
      col.className = "code-col";
      const lbl = document.createElement("div");
      lbl.className = "code-label";
      lbl.textContent = pane.label;
      const pre = document.createElement("pre");
      pre.className = "code-block";
      const code = document.createElement("code");
      code.textContent = pane.code;
      pre.append(code);
      col.append(lbl, pre);
      pair.append(col);
    }
    nodes.push(pair);
  } else if (sample.type === "diff-table") {
    const table = document.createElement("table");
    table.className = "diff-table";

    const thead = document.createElement("thead");
    const hr = document.createElement("tr");
    for (const h of ["Case", "Base", "Cand", "Delta", "p50"]) {
      const th = document.createElement("th");
      th.textContent = h;
      hr.append(th);
    }
    thead.append(hr);

    const tbody = document.createElement("tbody");
    for (const r of sample.rows) {
      const tr = document.createElement("tr");
      const c1 = document.createElement("td");
      c1.className = "case-col";
      c1.textContent = r.id;
      const c2 = document.createElement("td");
      c2.textContent = r.base;
      const c3 = document.createElement("td");
      c3.textContent = r.cand;
      const c4 = document.createElement("td");
      if (r.kind === "regr") c4.className = "delta-regr";
      if (r.kind === "up") c4.className = "delta-up";
      c4.textContent = r.delta;
      const c5 = document.createElement("td");
      c5.textContent = r.p50;
      tr.append(c1, c2, c3, c4, c5);
      tbody.append(tr);
    }
    table.append(thead, tbody);
    nodes.push(table);
  }

  panel.replaceChildren(...nodes);
}

async function loadRepos(forceRefresh) {
  const statusEl = document.getElementById("repo-status-text");
  if (forceRefresh) statusEl.textContent = "Refreshing…";

  const result = await fetchGitHubState(forceRefresh);
  state.repos = result.repos;
  state.generatedAt = result.generatedAt;
  renderKiwiHeaderMeta();
  renderLedger();

  if (result.rateLimited) {
    statusEl.textContent = "Snapshot (rate limited)";
    showToast("GitHub rate limit reached — showing snapshot");
  } else if (result.source === "live") {
    statusEl.textContent = "Live from GitHub";
    if (forceRefresh) showToast("Updated from GitHub");
  } else {
    statusEl.textContent = "Synced snapshot";
  }
}

function setUrlProjectParam(projectId) {
  try {
    const url = new URL(window.location.href);
    if (projectId) url.searchParams.set("project", projectId);
    else url.searchParams.delete("project");
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  } catch {}
}

function openProjectFromUrl() {
  try {
    const id = new URLSearchParams(window.location.search).get("project");
    if (!id) return;
    const match = allProjects.find((p) => p.id.toLowerCase() === id.toLowerCase());
    if (match) openProjectDrawer(match, false);
  } catch {}
}

function openProjectDrawer(project, updateUrl = true) {
  state.activeProjectId = project.id;
  if (updateUrl) setUrlProjectParam(project.id);

  const meta = getRepoMeta(project.repoName);
  const ver = meta?.latest_release?.tag || project.version;
  const asset = meta?.latest_release?.asset_url ? meta.latest_release : null;

  document.getElementById("drawer-kicker").textContent = project.category;

  const titleLine = document.createElement("div");
  titleLine.className = "sheet-title-line";
  const h3 = document.createElement("h3");
  h3.id = "drawer-title";
  h3.textContent = project.title;
  const verEl = document.createElement("span");
  verEl.className = "mono-ver";
  verEl.textContent = ver;
  titleLine.append(h3, verEl);

  const lead = document.createElement("p");
  lead.className = "sheet-lead";
  lead.textContent = project.summary || project.shortSummary;

  const dl = document.createElement("dl");
  dl.className = "sheet-dl";
  const rows = [
    ["Role", project.role],
    ["Stack", project.stack]
  ];
  if (meta?.ci?.conclusion === "success") rows.push(["CI", "Passing on GitHub Actions"]);
  for (const [k, v] of rows) {
    const r = document.createElement("div");
    r.className = "sheet-dl-row";
    const dt = document.createElement("dt");
    dt.textContent = k;
    const dd = document.createElement("dd");
    dd.textContent = v;
    r.append(dt, dd);
    dl.append(r);
  }

  const children = [titleLine, lead, dl];

  if (project.quickCommand) {
    const sec = document.createElement("div");
    sec.className = "sheet-section";
    const h4 = document.createElement("h4");
    h4.textContent = "Quick start";
    const row = document.createElement("div");
    row.className = "cmd-row";
    const code = document.createElement("code");
    code.textContent = project.quickCommand;
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "cmd-copy";
    copy.textContent = "Copy";
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(project.quickCommand);
        copy.textContent = "Copied";
        showToast("Command copied");
        setTimeout(() => { copy.textContent = "Copy"; }, 1400);
      } catch {}
    });
    row.append(code, copy);
    sec.append(h4, row);
    children.push(sec);
  }

  const notes = document.createElement("div");
  notes.className = "sheet-section";
  const nh4 = document.createElement("h4");
  nh4.textContent = "Notes";
  const ul = document.createElement("ul");
  ul.className = "sheet-list";
  for (const item of project.details) {
    const li = document.createElement("li");
    li.textContent = item;
    ul.append(li);
  }
  notes.append(nh4, ul);
  children.push(notes);

  const actions = document.createElement("div");
  actions.className = "sheet-actions";

  if (project.websiteUrl) {
    const site = document.createElement("a");
    site.className = "btn-solid";
    site.href = project.websiteUrl;
    site.target = "_blank";
    site.rel = "noopener noreferrer";
    site.textContent = "kiwitweaks.net ↗";
    actions.append(site);
  }

  const gh = document.createElement("a");
  gh.className = project.websiteUrl ? "btn-line" : "btn-solid";
  gh.href = project.repoUrl;
  gh.target = "_blank";
  gh.rel = "noopener noreferrer";
  gh.textContent = project.websiteUrl ? "Releases & SHA-256 ↗" : "GitHub ↗";
  actions.append(gh);

  if (asset) {
    const dlBtn = document.createElement("a");
    dlBtn.className = "btn-line";
    dlBtn.href = asset.asset_url;
    dlBtn.target = "_blank";
    dlBtn.rel = "noopener noreferrer";
    const size = formatBytes(asset.asset_size);
    dlBtn.textContent = size ? `Download ${asset.tag} (${size})` : `Download ${asset.tag}`;
    actions.append(dlBtn);
  }

  const copyLink = document.createElement("button");
  copyLink.type = "button";
  copyLink.className = "text-btn small";
  copyLink.textContent = "Copy link";
  copyLink.addEventListener("click", async () => {
    try {
      const share = `${window.location.origin}${window.location.pathname}?project=${encodeURIComponent(project.id)}`;
      await navigator.clipboard.writeText(share);
      showToast(`Link to ${project.title} copied`);
    } catch {}
  });
  actions.append(copyLink);

  children.push(actions);
  const body = document.getElementById("drawer-body");
  body.scrollTop = 0;
  body.replaceChildren(...children);
  showDrawer();
}

function setBackgroundInert(inert) {
  for (const id of LANDMARK_IDS) {
    const el = document.getElementById(id);
    if (el) el.inert = inert;
  }
}

function showDrawer() {
  state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  document.getElementById("drawer-backdrop").setAttribute("data-open", "true");
  document.getElementById("drawer-backdrop").setAttribute("aria-hidden", "false");
  const drawer = document.getElementById("detail-drawer");
  drawer.setAttribute("data-open", "true");
  drawer.setAttribute("aria-hidden", "false");
  setBackgroundInert(true);
  document.body.style.overflow = "hidden";
  document.getElementById("drawer-close").focus();
}

function closeDrawer() {
  const drawer = document.getElementById("detail-drawer");
  if (drawer.getAttribute("data-open") !== "true") return;
  document.getElementById("drawer-backdrop").setAttribute("data-open", "false");
  document.getElementById("drawer-backdrop").setAttribute("aria-hidden", "true");
  drawer.setAttribute("data-open", "false");
  drawer.setAttribute("aria-hidden", "true");
  if (state.activeProjectId) {
    state.activeProjectId = null;
    setUrlProjectParam(null);
  }
  setBackgroundInert(false);
  document.body.style.overflow = "";
  state.lastFocused?.focus();
  state.lastFocused = null;
}

function openLightbox() {
  state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const lb = document.getElementById("lightbox");
  lb.setAttribute("data-open", "true");
  lb.setAttribute("aria-hidden", "false");
  setBackgroundInert(true);
  document.body.style.overflow = "hidden";
  document.getElementById("lightbox-close").focus();
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (lb.getAttribute("data-open") !== "true") return;
  lb.setAttribute("data-open", "false");
  lb.setAttribute("aria-hidden", "true");
  setBackgroundInert(false);
  document.body.style.overflow = "";
  state.lastFocused?.focus();
  state.lastFocused = null;
}

function trapFocus(container, e) {
  if (e.key !== "Tab") return;
  const items = [...container.querySelectorAll('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null);
  if (items.length === 0) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

async function copyEmail() {
  const label = document.getElementById("copy-email-label");
  try {
    await navigator.clipboard.writeText(profile.email);
    label.textContent = "Copied email";
    showToast("Email copied to clipboard");
    setTimeout(() => { label.textContent = profile.email; }, 1600);
  } catch {
    window.location.href = `mailto:${profile.email}`;
  }
}

function initScrollSpy() {
  const ids = ["work", "samples", "about"];
  const links = [...document.querySelectorAll(".nav a")];
  let ticking = false;
  const update = () => {
    ticking = false;
    const pos = window.scrollY + 120;
    let active = "";
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= pos) active = `#${id}`;
    }
    for (const a of links) a.classList.toggle("active", a.getAttribute("href") === active);
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

function bindEvents() {
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "light" ? "dark" : "light");
  });
  document.getElementById("copy-email-btn").addEventListener("click", copyEmail);
  document.getElementById("kiwi-notes-btn").addEventListener("click", () => openProjectDrawer(kiwiTweaks));
  document.getElementById("refresh-repos").addEventListener("click", () => loadRepos(true));
  document.getElementById("print-cv-btn").addEventListener("click", () => window.print());

  document.getElementById("drawer-close").addEventListener("click", closeDrawer);
  document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);
  document.getElementById("detail-drawer").addEventListener("keydown", (e) => trapFocus(e.currentTarget, e));

  document.getElementById("shot-zoom-btn").addEventListener("click", openLightbox);
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.getElementById("lightbox").addEventListener("keydown", (e) => trapFocus(e.currentTarget, e));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeLightbox();
    }
  });
}

init();
