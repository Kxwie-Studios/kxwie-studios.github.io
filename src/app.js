import {
  certificates,
  featuredProjects,
  focusAreas,
  profile,
  rigorPractices,
  workbenchTabs
} from "./data.js?v=11";
import { fetchGitHubState } from "./github.js?v=11";

const LANGUAGE_COLORS = {
  Java: "#e07a5f",
  Rust: "#dea584",
  Python: "#4b8bbe",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  C: "#8a94a6",
  "C++": "#f34b7d",
  PowerShell: "#5391fe",
  Other: "#8e95a6"
};

const FOCUS_ICONS = {
  shield: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.75 13 3.7v4.1c0 3.05-2.1 5.45-5 6.45-2.9-1-5-3.4-5-6.45V3.7L8 1.75Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M6.1 8.1 7.4 9.4l2.7-2.8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cpu: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="4.25" y="4.25" width="7.5" height="7.5" rx="1.5" stroke="currentColor" stroke-width="1.3"/><path d="M6.25 1.75v2.5M9.75 1.75v2.5M6.25 11.75v2.5M9.75 11.75v2.5M1.75 6.25h2.5M1.75 9.75h2.5M11.75 6.25h2.5M11.75 9.75h2.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
  nodes: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="3.5" cy="8" r="1.75" stroke="currentColor" stroke-width="1.3"/><circle cx="12.5" cy="3.75" r="1.75" stroke="currentColor" stroke-width="1.3"/><circle cx="12.5" cy="12.25" r="1.75" stroke="currentColor" stroke-width="1.3"/><path d="M5.1 7.2 10.9 4.5M5.1 8.8l5.8 2.7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>'
};

const CODE_TOKEN_RE = /("(?:[^"\\]|\\.)*"|\/\*[\s\S]*?\*\/|;[^\n]*$|\b0x[0-9a-fA-F]+U?\b|\b(?:import|rule|meta|strings|condition|and|of|sub|call|add|jmp|mov|for|switch|case|break|jclass|LDC|INVOKEDYNAMIC|TABLESWITCH|ILOAD|BIPUSH|IXOR|IAND|ICONST_1|ISHL|IADD|BB_[0-9]+|CALL|JMP|JNE|RET|FALL)\b)/gm;

const state = {
  repos: [],
  projectDomain: "All",
  workbenchTab: "kiwitweaks",
  peSubView: "disasm",
  tamperActive: false,
  evalTraceOpen: true,
  repoQuery: "",
  repoLang: "All",
  certTrack: "All",
  cmdQuery: "",
  cmdIndex: 0,
  activeProjectId: null,
  lastFocused: null,
  toastTimer: null
};

const LANDMARK_IDS = ["site-header", "top", "site-footer"];

function init() {
  initShortcutLabels();
  renderStatic();
  bindEvents();
  initScrollSpy();
  initScrollProgress();
  initReveal();
  loadRepositories(false);
  openProjectFromUrl();
}

function initShortcutLabels() {
  const isMac = /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent || "");
  const text = isMac ? "⌘ K" : "Ctrl K";
  const a = document.getElementById("cmd-shortcut");
  const b = document.getElementById("footer-shortcut");
  if (a) a.textContent = text;
  if (b) b.textContent = text;
}

function applyTheme(theme, persist) {
  document.documentElement.setAttribute("data-theme", theme);
  if (persist) {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {}
  }
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", theme === "light" ? "#fbfcfd" : "#090b0f");
  }
}

function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.setAttribute("data-visible", "true");
  if (state.toastTimer) clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    el.setAttribute("data-visible", "false");
  }, 2100);
}

function attachSheen(el) {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
}

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "";
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function getRepoMeta(repoName) {
  if (!repoName) return null;
  const key = repoName.toLowerCase();
  return state.repos.find((r) => r.name.toLowerCase() === key) || null;
}

function renderHighlightedCode(lines) {
  const pre = document.createElement("pre");
  pre.className = "wb-code";
  const code = document.createElement("code");

  lines.forEach((line, idx) => {
    if (idx > 0) code.append(document.createTextNode("\n"));
    let last = 0;
    CODE_TOKEN_RE.lastIndex = 0;
    let m;
    while ((m = CODE_TOKEN_RE.exec(line)) !== null) {
      if (m.index > last) {
        code.append(document.createTextNode(line.slice(last, m.index)));
      }
      const tok = m[0];
      const span = document.createElement("span");
      if (tok.startsWith(";") || tok.startsWith("/*")) {
        span.className = "syn-comment";
      } else if (tok.startsWith('"')) {
        span.className = "syn-str";
      } else if (tok.startsWith("0x")) {
        span.className = m.index === 0 ? "syn-addr" : "syn-num";
      } else {
        span.className = "syn-kw";
      }
      span.textContent = tok;
      code.append(span);
      last = m.index + tok.length;
    }
    if (last < line.length) {
      code.append(document.createTextNode(line.slice(last)));
    }
  });

  pre.append(code);
  return pre;
}

function renderStatic() {
  document.getElementById("hero-bio").textContent = profile.bio;
  document.getElementById("year").textContent = String(new Date().getFullYear());
  renderProjectFilters();
  renderProjects();
  renderWorkbenchTabs();
  renderWorkbenchStage();
  renderEcosystemDiagram();
  renderFocus();
  renderRigorPractices();
  renderCertificateFilters();
  renderCertificates();
}

function renderProjectFilters() {
  const container = document.getElementById("project-filters");
  const domains = ["All", ...new Set(featuredProjects.map((p) => p.domain))];
  container.replaceChildren(...domains.map((domain) => {
    const active = state.projectDomain === domain;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill${active ? " active" : ""}`;
    btn.setAttribute("aria-pressed", String(active));
    btn.textContent = domain;
    btn.addEventListener("click", () => {
      state.projectDomain = domain;
      renderProjectFilters();
      renderProjects();
    });
    return btn;
  }));
}

function buildFlagshipCard(project, repoMeta) {
  const liveVer = repoMeta?.latest_release?.tag || project.version;
  const asset = repoMeta?.latest_release?.asset_url ? repoMeta.latest_release : null;

  const card = document.createElement("article");
  card.className = "surface-card flagship-card";

  const copy = document.createElement("div");
  copy.className = "flagship-copy";

  const brandRow = document.createElement("div");
  brandRow.className = "flagship-brand-row";

  const kicker = document.createElement("span");
  kicker.className = "flagship-kicker";
  if (project.logoSrc) {
    const logo = document.createElement("img");
    logo.src = project.logoSrc;
    logo.alt = "";
    logo.width = 18;
    logo.height = 18;
    kicker.append(logo);
  }
  kicker.append(document.createTextNode(project.category));

  const version = document.createElement("span");
  version.className = "project-version active";
  version.textContent = liveVer;
  brandRow.append(kicker, version);

  const h3 = document.createElement("h3");
  h3.className = "flagship-title";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "card-trigger";
  trigger.textContent = project.title;
  trigger.setAttribute("aria-label", `${project.title} — open architecture notes`);
  trigger.addEventListener("click", () => openProjectDrawer(project));
  h3.append(trigger);

  const summary = document.createElement("p");
  summary.className = "flagship-summary";
  summary.textContent = project.summary;

  const specs = document.createElement("div");
  specs.className = "flagship-specs";
  for (const s of project.specs || []) {
    const cell = document.createElement("div");
    cell.className = "flagship-spec";
    const v = document.createElement("span");
    v.className = "flagship-spec-v";
    v.textContent = s.v;
    const k = document.createElement("span");
    k.className = "flagship-spec-k";
    k.textContent = s.k;
    cell.append(v, k);
    specs.append(cell);
  }

  const tags = document.createElement("div");
  tags.className = "tag-row";
  for (const tech of project.stack) {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tech;
    tags.append(span);
  }

  const actions = document.createElement("div");
  actions.className = "flagship-actions";

  const siteBtn = document.createElement("a");
  siteBtn.className = "btn btn-emerald";
  siteBtn.href = project.websiteUrl;
  siteBtn.target = "_blank";
  siteBtn.rel = "noopener noreferrer";
  siteBtn.textContent = "Visit kiwitweaks.net ↗";
  actions.append(siteBtn);

  const dlBtn = document.createElement("a");
  dlBtn.className = "btn btn-secondary";
  dlBtn.href = asset ? asset.asset_url : project.releaseUrl;
  dlBtn.target = "_blank";
  dlBtn.rel = "noopener noreferrer";
  dlBtn.textContent = asset ? `Installer ${liveVer} ↗` : `Releases ${liveVer} ↗`;
  actions.append(dlBtn);

  const inspect = document.createElement("span");
  inspect.className = "card-inspect";
  inspect.setAttribute("aria-hidden", "true");
  inspect.textContent = "Architecture →";
  actions.append(inspect);

  copy.append(brandRow, h3, summary, specs, tags, actions);

  const media = document.createElement("div");
  media.className = "flagship-media";

  const frame = document.createElement("div");
  frame.className = "flagship-frame";
  const img = document.createElement("img");
  img.src = project.previewSrc;
  img.alt = "KiwiTweaks desktop interface preview";
  img.loading = "lazy";
  img.decoding = "async";
  frame.append(img);

  const cap = document.createElement("div");
  cap.className = "flagship-caption";
  const capLeft = document.createElement("span");
  capLeft.textContent = project.previewCaption || "Windows 10 & 11 (x64)";
  const capRight = document.createElement("span");
  capRight.textContent = "Vanguard & FACEIT safe";
  cap.append(capLeft, capRight);

  media.append(frame, cap);
  card.append(copy, media);
  attachSheen(card);
  return card;
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  const filtered = state.projectDomain === "All"
    ? featuredProjects
    : featuredProjects.filter((p) => p.domain === state.projectDomain);

  const nonFlagship = filtered.filter((p) => !p.flagship);

  grid.replaceChildren(...filtered.map((project) => {
    const repoMeta = getRepoMeta(project.repoName);
    if (project.flagship) {
      return buildFlagshipCard(project, repoMeta);
    }

    const nonFlagshipIdx = nonFlagship.indexOf(project);
    const isWide = nonFlagship.length % 2 === 1 && nonFlagshipIdx === nonFlagship.length - 1;
    const liveVer = repoMeta?.latest_release?.tag || project.version;

    const card = document.createElement("article");
    card.className = `surface-card project-card${isWide ? " project-card--wide" : ""}`;

    const top = document.createElement("div");
    top.className = "project-top";

    const role = document.createElement("span");
    role.className = "project-role";
    role.textContent = project.category;

    const topRight = document.createElement("div");
    topRight.className = "project-top-right";

    if (repoMeta?.ci?.conclusion === "success") {
      const ci = document.createElement("span");
      ci.className = "ci-pill ci-pass";
      ci.title = "Latest CI workflow passing";
      ci.textContent = "CI ✓";
      topRight.append(ci);
    }

    const version = document.createElement("span");
    version.className = "project-version";
    version.textContent = liveVer;
    topRight.append(version);

    top.append(role, topRight);

    const body = document.createElement("div");
    body.className = "project-body";

    const h3 = document.createElement("h3");
    h3.className = "project-title";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "card-trigger";
    trigger.textContent = project.title;
    trigger.setAttribute("aria-label", `${project.title} — open technical notes`);
    trigger.addEventListener("click", () => openProjectDrawer(project));
    h3.append(trigger);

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

    const inspect = document.createElement("span");
    inspect.className = "card-inspect";
    inspect.setAttribute("aria-hidden", "true");
    inspect.textContent = "Notes →";

    links.append(source, inspect);
    foot.append(tags, links);
    card.append(body, foot);

    attachSheen(card);
    return card;
  }));
}

function renderWorkbenchTabs() {
  const container = document.getElementById("workbench-tabs");
  container.replaceChildren(...workbenchTabs.map((tab) => {
    const active = state.workbenchTab === tab.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.id = `wb-tab-${tab.id}`;
    btn.setAttribute("aria-selected", String(active));
    btn.setAttribute("aria-controls", "workbench-stage");
    btn.className = `filter-pill${active ? " active" : ""}`;
    btn.textContent = tab.label;
    btn.addEventListener("click", () => {
      state.workbenchTab = tab.id;
      renderWorkbenchTabs();
      renderWorkbenchStage();
    });
    return btn;
  }));
}

function renderWorkbenchStage() {
  const stage = document.getElementById("workbench-stage");
  const tab = workbenchTabs.find((t) => t.id === state.workbenchTab) || workbenchTabs[0];
  stage.setAttribute("aria-labelledby", `wb-tab-${tab.id}`);

  const head = document.createElement("div");
  head.className = "wb-head";

  const titleWrap = document.createElement("div");
  const h3 = document.createElement("h3");
  h3.className = "wb-title";
  h3.textContent = tab.title;
  const sub = document.createElement("p");
  sub.className = "wb-sub";
  sub.textContent = tab.subtitle;
  titleWrap.append(h3, sub);

  const controls = document.createElement("div");
  controls.className = "wb-controls";

  if (tab.id === "pe-lens") {
    for (const [key, label] of [["disasm", "Disasm"], ["cfg", "CFG Blocks"], ["yara", "YARA"]]) {
      const active = state.peSubView === key;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `wb-pill${active ? " active" : ""}`;
      btn.setAttribute("aria-pressed", String(active));
      btn.textContent = label;
      btn.addEventListener("click", () => {
        state.peSubView = key;
        renderWorkbenchStage();
      });
      controls.append(btn);
    }
  } else if (tab.id === "rust-shield") {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = `wb-tamper-btn${state.tamperActive ? " active" : ""}`;
    toggle.setAttribute("aria-pressed", String(state.tamperActive));
    toggle.textContent = state.tamperActive ? "Tamper Active (Reset)" : "Simulate Inline Hook";
    toggle.addEventListener("click", () => {
      state.tamperActive = !state.tamperActive;
      renderWorkbenchStage();
    });
    controls.append(toggle);
  } else if (tab.id === "kiwitweaks") {
    const link = document.createElement("a");
    link.className = "wb-pill";
    link.href = profile.kiwiTweaksUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "kiwitweaks.net ↗";
    controls.append(link);
  }

  head.append(titleWrap, controls);

  const metrics = document.createElement("div");
  metrics.className = "wb-metrics";
  for (const m of tab.metrics) {
    const cell = document.createElement("div");
    cell.className = "wb-metric";
    const k = document.createElement("span");
    k.className = "wb-metric-k";
    k.textContent = m.k;
    const v = document.createElement("span");
    v.className = "wb-metric-v";
    v.textContent = m.v;
    cell.append(k, v);
    metrics.append(cell);
  }

  const body = document.createElement("div");
  body.className = "wb-body";

  if (tab.id === "kiwitweaks") {
    const flow = document.createElement("div");
    flow.className = "wb-pipeline";
    for (const layer of tab.layers) {
      const item = document.createElement("div");
      item.className = `wb-step wb-step--${layer.state}`;
      const top = document.createElement("div");
      top.className = "wb-step-head";
      const name = document.createElement("span");
      name.className = "wb-step-name";
      name.textContent = layer.stage;
      const badge = document.createElement("span");
      badge.className = "wb-step-badge wb-step-badge--ok";
      badge.textContent = layer.badge;
      top.append(name, badge);
      const detail = document.createElement("p");
      detail.className = "wb-step-detail";
      detail.textContent = layer.detail;
      item.append(top, detail);
      flow.append(item);
    }
    body.append(flow);
  } else if (tab.id === "pe-lens") {
    const pre = renderHighlightedCode(tab.subViews[state.peSubView] || tab.subViews.disasm);

    const bars = document.createElement("div");
    bars.className = "wb-entropy";
    for (const sec of tab.entropy) {
      const row = document.createElement("div");
      row.className = "wb-ent-row";
      const name = document.createElement("span");
      name.className = "wb-ent-name";
      name.textContent = `${sec.name} (${sec.flag})`;
      const track = document.createElement("div");
      track.className = "wb-ent-track";
      const fill = document.createElement("div");
      fill.className = `wb-ent-fill${sec.val >= 7.0 ? " high" : ""}`;
      fill.style.width = `${Math.min(100, (sec.val / 8) * 100).toFixed(1)}%`;
      track.append(fill);
      const val = document.createElement("span");
      val.className = "wb-ent-val";
      val.textContent = `${sec.val.toFixed(2)} b/B`;
      row.append(name, track, val);
      bars.append(row);
    }

    body.append(pre, bars);
  } else if (tab.id === "java-chain") {
    const split = document.createElement("div");
    split.className = "wb-split";
    for (const st of tab.stages) {
      const pane = document.createElement("div");
      pane.className = "wb-pane";
      const lbl = document.createElement("div");
      lbl.className = "wb-pane-label";
      lbl.textContent = st.label;
      pane.append(lbl, renderHighlightedCode(st.code));
      split.append(pane);
    }
    body.append(split);
  } else if (tab.id === "rust-shield") {
    const steps = state.tamperActive ? tab.tamperedSteps : tab.cleanSteps;
    const flow = document.createElement("div");
    flow.className = "wb-pipeline";
    for (const step of steps) {
      const item = document.createElement("div");
      item.className = `wb-step wb-step--${step.state}`;
      const top = document.createElement("div");
      top.className = "wb-step-head";
      const name = document.createElement("span");
      name.className = "wb-step-name";
      name.textContent = step.stage;
      const badge = document.createElement("span");
      badge.className = `wb-step-badge wb-step-badge--${step.state}`;
      badge.textContent = step.state === "ok" ? "CLEAN" : step.state === "warn" ? "POISONED" : "FAIL-CLOSED";
      top.append(name, badge);
      const detail = document.createElement("p");
      detail.className = "wb-step-detail";
      detail.textContent = step.detail;
      item.append(top, detail);
      flow.append(item);
    }
    body.append(flow);
  } else if (tab.id === "evalspec") {
    const table = document.createElement("div");
    table.className = "wb-table";

    const header = document.createElement("div");
    header.className = "wb-trow wb-thead";
    for (const h of ["Case", "Base", "Cand", "Delta", "p50"]) {
      const s = document.createElement("span");
      s.textContent = h;
      header.append(s);
    }
    table.append(header);

    for (const c of tab.cases) {
      const rowWrap = document.createElement("div");
      rowWrap.className = "wb-case-wrap";

      const row = document.createElement(c.trace ? "button" : "div");
      if (c.trace) {
        row.type = "button";
        row.setAttribute("aria-expanded", String(state.evalTraceOpen));
        row.addEventListener("click", () => {
          state.evalTraceOpen = !state.evalTraceOpen;
          renderWorkbenchStage();
        });
      }
      row.className = `wb-trow wb-trow--${c.status}${c.trace ? " wb-trow--clickable" : ""}`;

      const idEl = document.createElement("span");
      idEl.className = "wb-case-id";
      idEl.textContent = c.trace ? `${state.evalTraceOpen ? "▾ " : "▸ "}${c.id}` : c.id;
      const baseEl = document.createElement("span");
      baseEl.textContent = c.base;
      const candEl = document.createElement("span");
      candEl.textContent = c.cand;
      const deltaEl = document.createElement("span");
      deltaEl.className = `wb-delta wb-delta--${c.status}`;
      deltaEl.textContent = c.delta;
      const p50El = document.createElement("span");
      p50El.textContent = c.p50;

      row.append(idEl, baseEl, candEl, deltaEl, p50El);
      rowWrap.append(row);

      if (c.trace && state.evalTraceOpen) {
        const trace = document.createElement("div");
        trace.className = "wb-trace";
        trace.textContent = c.trace;
        rowWrap.append(trace);
      }

      table.append(rowWrap);
    }
    body.append(table);
  }

  const foot = document.createElement("div");
  foot.className = "wb-foot";
  const targetProject = featuredProjects.find((p) => p.id === tab.projectId);
  if (targetProject) {
    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "wb-action";
    openBtn.textContent = `Inspect ${targetProject.title} architecture →`;
    openBtn.addEventListener("click", () => openProjectDrawer(targetProject));
    foot.append(openBtn);

    const extLink = document.createElement("a");
    extLink.className = "wb-action";
    extLink.href = targetProject.websiteUrl || targetProject.releaseUrl || targetProject.repoUrl;
    extLink.target = "_blank";
    extLink.rel = "noopener noreferrer";
    extLink.textContent = targetProject.websiteUrl ? "Visit kiwitweaks.net ↗" : `Release ${targetProject.version} ↗`;
    foot.append(extLink);
  }

  stage.replaceChildren(head, metrics, body, foot);
}

function renderEcosystemDiagram() {
  const host = document.getElementById("ecosystem-diagram");
  const lanes = [
    {
      title: "Rust & Windows Suite",
      nodes: [
        { id: "kiwi-vm", name: "kiwi-vm", ver: "v1.3.0", role: "Polymorphic bytecode VM" },
        { arrow: "↔", label: "attests" },
        { id: "kiwi-shield", name: "kiwi-shield", ver: "v1.3.0", role: "PE/IAT & TPM 2.0" },
        { arrow: "→", label: "hardens" },
        { id: "kiwi-tweaks", name: "KiwiTweaks", ver: "v2.5.0", role: "kiwitweaks.net", flagship: true }
      ]
    },
    {
      title: "Java / JNI Protection",
      nodes: [
        { id: "kiwi-guard", name: "Kiwi Guard", ver: "v2.4.0", role: "22-pass ASM 9 bytecode" },
        { arrow: "→", label: "chains into" },
        { id: "kiwi-native", name: "Kiwi Native", ver: "v1.3.0", role: "C11 JNI multi-TU" }
      ]
    },
    {
      title: "Binary Analysis & AI",
      nodes: [
        { id: "pe-lens", name: "pe-lens", ver: "v2.3.0", role: "PE32+ disasm & CFG" },
        { arrow: "→", label: "JSON feeds" },
        { id: "evalspec", name: "evalspec", ver: "v2.0.0", role: "LLM & agent evals" }
      ]
    }
  ];

  host.replaceChildren(...lanes.map((lane) => {
    const row = document.createElement("div");
    row.className = "arch-lane";

    const label = document.createElement("span");
    label.className = "arch-lane-title";
    label.textContent = lane.title;

    const flow = document.createElement("div");
    flow.className = "arch-flow";

    for (const item of lane.nodes) {
      if (item.arrow) {
        const edge = document.createElement("span");
        edge.className = "arch-edge";
        edge.setAttribute("aria-hidden", "true");
        const sym = document.createElement("span");
        sym.className = "arch-edge-sym";
        sym.textContent = item.arrow;
        const cap = document.createElement("span");
        cap.className = "arch-edge-cap";
        cap.textContent = item.label;
        edge.append(sym, cap);
        flow.append(edge);
      } else {
        const project = featuredProjects.find((p) => p.id === item.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `arch-node${item.flagship ? " arch-node--flagship" : ""}`;
        btn.setAttribute("aria-label", `Inspect ${item.name} ${item.ver}`);
        const top = document.createElement("span");
        top.className = "arch-node-top";
        const name = document.createElement("span");
        name.className = "arch-node-name";
        name.textContent = item.name;
        const ver = document.createElement("span");
        ver.className = "arch-node-ver";
        ver.textContent = item.ver;
        top.append(name, ver);
        const role = document.createElement("span");
        role.className = "arch-node-role";
        role.textContent = item.role;
        btn.append(top, role);
        if (project) {
          btn.addEventListener("click", () => openProjectDrawer(project));
        }
        flow.append(btn);
      }
    }

    row.append(label, flow);
    return row;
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

function renderRigorPractices() {
  const grid = document.getElementById("rigor-grid");
  grid.replaceChildren(...rigorPractices.map((item) => {
    const tile = document.createElement("div");
    tile.className = "rigor-tile";

    const k = document.createElement("span");
    k.className = "rigor-k";
    k.textContent = item.label;

    const v = document.createElement("span");
    v.className = "rigor-v";
    v.textContent = item.value;

    const d = document.createElement("p");
    d.className = "rigor-d";
    d.textContent = item.detail;

    tile.append(k, v, d);
    return tile;
  }));
}

function renderCertificateFilters() {
  const container = document.getElementById("cert-filters");
  const tracks = ["All", ...new Set(certificates.map((c) => c.track))];
  container.replaceChildren(...tracks.map((track) => {
    const active = state.certTrack === track;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill${active ? " active" : ""}`;
    btn.setAttribute("aria-pressed", String(active));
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
    empty.textContent = "No study tracks match this filter.";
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
  if (forceRefresh) {
    statusText.textContent = "Refreshing…";
  }

  const result = await fetchGitHubState(forceRefresh);
  state.repos = result.repos;

  const statRepos = document.getElementById("stat-repos");
  if (statRepos) {
    statRepos.textContent = String(result.repos.length);
  }
  const statCi = document.getElementById("stat-ci");
  if (statCi) {
    const passing = result.repos.filter((r) => r.ci?.conclusion === "success").length;
    statCi.textContent = String(passing);
  }

  renderProjects();
  renderRepoLanguageFilters();
  renderRepositories();

  if (result.rateLimited) {
    statusWrap.classList.add("offline");
    statusText.textContent = `Snapshot · ${result.repos.length} public`;
    showToast("GitHub API rate limit hit — showing verified snapshot");
  } else if (result.source === "live") {
    statusWrap.classList.remove("offline");
    statusText.textContent = `Live · ${result.repos.length} public`;
    if (forceRefresh) showToast("Repository data refreshed from GitHub");
  } else if (result.source === "snapshot" || result.source === "cache") {
    statusWrap.classList.remove("offline");
    statusText.textContent = `Synced · ${result.repos.length} public`;
  } else {
    statusWrap.classList.add("offline");
    statusText.textContent = `${result.repos.length} repositories`;
  }
}

function renderRepoLanguageFilters() {
  const container = document.getElementById("repo-lang-filters");
  const langs = ["All", ...new Set(state.repos.map((r) => r.language).filter(Boolean))];
  if (!langs.includes(state.repoLang)) {
    state.repoLang = "All";
  }

  container.replaceChildren(...langs.map((lang) => {
    const active = state.repoLang === lang;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill${active ? " active" : ""}`;
    btn.setAttribute("aria-pressed", String(active));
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
    const row = document.createElement("div");
    row.className = "repo-row";

    const nameWrap = document.createElement("div");
    nameWrap.className = "repo-name-wrap";

    const nameLink = document.createElement("a");
    nameLink.className = "repo-name";
    nameLink.href = repo.html_url;
    nameLink.target = "_blank";
    nameLink.rel = "noopener noreferrer";
    nameLink.append(document.createTextNode(repo.name));

    const arrow = document.createElement("span");
    arrow.className = "repo-arrow";
    arrow.textContent = "↗";
    nameLink.append(arrow);

    nameWrap.append(nameLink);

    const rel = repo.latest_release;
    if (rel?.tag) {
      const badge = document.createElement("a");
      badge.className = "repo-ver";
      badge.href = rel.url || `${repo.html_url}/releases/latest`;
      badge.target = "_blank";
      badge.rel = "noopener noreferrer";
      badge.textContent = rel.tag;
      nameWrap.append(badge);
    }

    if (repo.ci?.conclusion === "success") {
      const ciLink = document.createElement("a");
      ciLink.className = "ci-pill ci-pass";
      ciLink.href = repo.ci.url || `${repo.html_url}/actions`;
      ciLink.target = "_blank";
      ciLink.rel = "noopener noreferrer";
      ciLink.title = "Latest CI run passed";
      ciLink.textContent = "CI ✓";
      nameWrap.append(ciLink);
    }

    const descCol = document.createElement("div");
    descCol.className = "repo-desc-col";

    const desc = document.createElement("p");
    desc.className = "repo-desc";
    desc.textContent = repo.description;
    descCol.append(desc);

    const isKiwiReleases = repo.name.toLowerCase() === "kiwitweaks-releases";
    if ((rel?.asset_url && rel?.asset_name) || isKiwiReleases) {
      const assetRow = document.createElement("div");
      assetRow.className = "repo-asset-row";

      if (rel?.asset_url && rel?.asset_name) {
        const dl = document.createElement("a");
        dl.className = "repo-asset-link";
        dl.href = rel.asset_url;
        dl.target = "_blank";
        dl.rel = "noopener noreferrer";
        const sizeStr = formatBytes(rel.asset_size);
        dl.textContent = sizeStr ? `↓ ${rel.asset_name} (${sizeStr})` : `↓ ${rel.asset_name}`;
        assetRow.append(dl);
      }

      if (isKiwiReleases) {
        const webLink = document.createElement("a");
        webLink.className = "repo-asset-link";
        webLink.href = profile.kiwiTweaksUrl;
        webLink.target = "_blank";
        webLink.rel = "noopener noreferrer";
        webLink.textContent = "kiwitweaks.net ↗";
        assetRow.append(webLink);
      }

      descCol.append(assetRow);
    }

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

    row.append(nameWrap, descCol, meta);
    return row;
  }));
}

function formatMonthYear(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(d);
}

function setUrlProjectParam(projectId) {
  try {
    const url = new URL(window.location.href);
    if (projectId) {
      url.searchParams.set("project", projectId);
    } else {
      url.searchParams.delete("project");
    }
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  } catch {}
}

function openProjectFromUrl() {
  try {
    const id = new URLSearchParams(window.location.search).get("project");
    if (!id) return;
    const match = featuredProjects.find((p) => p.id.toLowerCase() === id.toLowerCase());
    if (match) openProjectDrawer(match, false);
  } catch {}
}

function openProjectDrawer(project, updateUrl = true) {
  state.activeProjectId = project.id;
  if (updateUrl) setUrlProjectParam(project.id);

  const repoMeta = getRepoMeta(project.repoName);
  const liveVer = repoMeta?.latest_release?.tag || project.version;
  const asset = repoMeta?.latest_release?.asset_url ? repoMeta.latest_release : null;

  const kicker = document.getElementById("drawer-kicker");
  const badges = document.getElementById("drawer-badges");
  const body = document.getElementById("drawer-body");

  kicker.textContent = project.category;

  const headBadges = [];
  const verPill = document.createElement("span");
  verPill.className = `project-version${project.flagship ? " active" : ""}`;
  verPill.textContent = liveVer;
  headBadges.push(verPill);

  if (repoMeta?.ci?.conclusion === "success") {
    const ci = document.createElement("span");
    ci.className = "ci-pill ci-pass";
    ci.textContent = "CI ✓";
    headBadges.push(ci);
  }
  badges.replaceChildren(...headBadges);

  const titleWrap = document.createElement("div");
  titleWrap.className = "sheet-title-row";
  if (project.logoSrc) {
    const logo = document.createElement("img");
    logo.src = project.logoSrc;
    logo.alt = "";
    logo.width = 24;
    logo.height = 24;
    titleWrap.append(logo);
  }
  const title = document.createElement("h3");
  title.id = "drawer-title";
  title.textContent = project.title;
  titleWrap.append(title);

  const summary = document.createElement("p");
  summary.className = "sheet-lead";
  summary.textContent = project.summary;

  const children = [titleWrap, summary];

  if (project.previewSrc) {
    const preview = document.createElement("div");
    preview.className = "sheet-preview";
    const img = document.createElement("img");
    img.src = project.previewSrc;
    img.alt = `${project.title} preview`;
    preview.append(img);
    children.push(preview);
  }

  const meta = document.createElement("div");
  meta.className = "sheet-meta";
  for (const [k, v] of [
    ["Role", project.role],
    ["Release", liveVer],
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
  children.push(meta);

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
        showToast("Quick-start command copied");
        setTimeout(() => { copyBtn.textContent = "Copy"; }, 1400);
      } catch {}
    });
    row.append(code, copyBtn);
    cmdBox.append(h4, row);
    children.push(cmdBox);
  }

  const notes = document.createElement("div");
  notes.className = "sheet-section";
  const h4 = document.createElement("h4");
  h4.textContent = "Architecture & Highlights";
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

  if (project.websiteUrl) {
    const siteBtn = document.createElement("a");
    siteBtn.className = "btn btn-emerald";
    siteBtn.href = project.websiteUrl;
    siteBtn.target = "_blank";
    siteBtn.rel = "noopener noreferrer";
    siteBtn.textContent = "Visit kiwitweaks.net ↗";
    actions.append(siteBtn);
  }

  const repoBtn = document.createElement("a");
  repoBtn.className = project.websiteUrl ? "btn btn-secondary" : "btn btn-primary";
  repoBtn.href = project.repoUrl;
  repoBtn.target = "_blank";
  repoBtn.rel = "noopener noreferrer";
  repoBtn.textContent = project.websiteUrl ? "Installers & SHA-256 ↗" : "View on GitHub ↗";
  actions.append(repoBtn);

  if (asset) {
    const dlBtn = document.createElement("a");
    dlBtn.className = "btn btn-secondary";
    dlBtn.href = asset.asset_url;
    dlBtn.target = "_blank";
    dlBtn.rel = "noopener noreferrer";
    const sizeStr = formatBytes(asset.asset_size);
    dlBtn.textContent = sizeStr ? `Download ${asset.tag} (${sizeStr})` : `Download ${asset.tag}`;
    actions.append(dlBtn);
  } else if (project.releaseUrl) {
    const relBtn = document.createElement("a");
    relBtn.className = "btn btn-secondary";
    relBtn.href = project.releaseUrl;
    relBtn.target = "_blank";
    relBtn.rel = "noopener noreferrer";
    relBtn.textContent = `Release ${liveVer} ↗`;
    actions.append(relBtn);
  }

  const shareBtn = document.createElement("button");
  shareBtn.type = "button";
  shareBtn.className = "btn btn-ghost";
  shareBtn.textContent = "Copy link";
  shareBtn.addEventListener("click", async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}?project=${encodeURIComponent(project.id)}`;
      await navigator.clipboard.writeText(shareUrl);
      showToast(`Direct link to ${project.title} copied`);
    } catch {}
  });
  actions.append(shareBtn);

  children.push(actions);
  body.scrollTop = 0;
  body.replaceChildren(...children);
  showDrawer();
}

function openCertificateDrawer(cert) {
  state.activeProjectId = null;
  const kicker = document.getElementById("drawer-kicker");
  const badges = document.getElementById("drawer-badges");
  const body = document.getElementById("drawer-body");

  kicker.textContent = cert.track;
  const stPill = document.createElement("span");
  stPill.className = "project-version";
  stPill.textContent = cert.statusLabel;
  badges.replaceChildren(stPill);

  const title = document.createElement("h3");
  title.id = "drawer-title";
  title.textContent = cert.title;

  const scope = document.createElement("p");
  scope.className = "sheet-lead";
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
  p.className = "sheet-note-copy";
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

  body.scrollTop = 0;
  body.replaceChildren(...elements);
  showDrawer();
}

function setBackgroundInert(inert) {
  for (const id of LANDMARK_IDS) {
    const el = document.getElementById(id);
    if (el) el.inert = inert;
  }
}

function getFocusable(container) {
  return [...container.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter((el) => el.offsetParent !== null);
}

function trapDialogFocus(container, e) {
  if (e.key !== "Tab") return;
  const items = getFocusable(container);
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

function isAnyModalOpen() {
  const drawer = document.getElementById("detail-drawer");
  const modal = document.getElementById("cmd-modal");
  return drawer.getAttribute("data-open") === "true" || modal.getAttribute("data-open") === "true";
}

function showDrawer() {
  closeCommandPalette(false);
  state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const backdrop = document.getElementById("drawer-backdrop");
  const drawer = document.getElementById("detail-drawer");
  backdrop.setAttribute("data-open", "true");
  backdrop.setAttribute("aria-hidden", "false");
  drawer.setAttribute("data-open", "true");
  drawer.setAttribute("aria-hidden", "false");
  setBackgroundInert(true);
  document.body.style.overflow = "hidden";
  document.getElementById("drawer-close").focus();
}

function closeDrawer(restoreFocus = true) {
  const drawer = document.getElementById("detail-drawer");
  if (drawer.getAttribute("data-open") !== "true") return;
  const backdrop = document.getElementById("drawer-backdrop");
  backdrop.setAttribute("data-open", "false");
  backdrop.setAttribute("aria-hidden", "true");
  drawer.setAttribute("data-open", "false");
  drawer.setAttribute("aria-hidden", "true");
  if (state.activeProjectId) {
    state.activeProjectId = null;
    setUrlProjectParam(null);
  }
  setBackgroundInert(false);
  document.body.style.overflow = "";
  if (restoreFocus) {
    state.lastFocused?.focus();
    state.lastFocused = null;
  }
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
      label: "Jump to Selected Work",
      hint: "#projects",
      keywords: "projects work portfolio kiwitweaks",
      run: () => scrollToSection("projects")
    },
    {
      group: "Navigate",
      label: "Jump to Systems Workbench",
      hint: "#workbench",
      keywords: "workbench interactive demo disasm tamper diff",
      run: () => scrollToSection("workbench")
    },
    {
      group: "Navigate",
      label: "Jump to Open Source & Releases",
      hint: "#repositories",
      keywords: "open source repositories github releases",
      run: () => scrollToSection("repositories")
    },
    {
      group: "Navigate",
      label: "Jump to Architecture & Focus",
      hint: "#focus",
      keywords: "architecture ecosystem focus stack skills",
      run: () => scrollToSection("focus")
    },
    {
      group: "Navigate",
      label: "Jump to Engineering Rigor",
      hint: "#rigor",
      keywords: "rigor verification certificates credentials tracks",
      run: () => scrollToSection("rigor")
    },
    {
      group: "Actions",
      label: "Open KiwiTweaks website",
      hint: "kiwitweaks.net ↗",
      keywords: "kiwi tweaks website windows optimization product",
      run: () => window.open(profile.kiwiTweaksUrl, "_blank", "noopener,noreferrer")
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
      label: "Print / Save 1-page CV",
      hint: "PDF / Print",
      keywords: "print cv resume pdf export",
      run: () => window.print()
    },
    {
      group: "Actions",
      label: "Toggle Dark / Light theme",
      hint: "Appearance",
      keywords: "theme dark light mode appearance",
      run: () => {
        const cur = document.documentElement.getAttribute("data-theme");
        applyTheme(cur === "light" ? "dark" : "light", true);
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
  const input = document.getElementById("cmd-input");
  const items = filteredCommands();
  if (state.cmdIndex >= items.length) state.cmdIndex = 0;

  if (items.length === 0) {
    input.removeAttribute("aria-activedescendant");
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
    const active = idx === state.cmdIndex;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = `cmd-opt-${idx}`;
    btn.role = "option";
    btn.setAttribute("aria-selected", String(active));
    btn.className = `cmd-item${active ? " active" : ""}`;
    const lbl = document.createElement("span");
    lbl.className = "cmd-item-label";
    lbl.textContent = item.label;
    const hint = document.createElement("span");
    hint.className = "cmd-item-hint";
    hint.textContent = item.hint;
    btn.append(lbl, hint);
    btn.addEventListener("mouseenter", () => {
      state.cmdIndex = idx;
      syncActiveCommandItem();
    });
    btn.addEventListener("click", () => {
      closeCommandPalette();
      item.run();
    });
    nodes.push(btn);
  });
  listEl.replaceChildren(...nodes);
  syncActiveCommandItem();
}

function syncActiveCommandItem() {
  const listEl = document.getElementById("cmd-list");
  const input = document.getElementById("cmd-input");
  const opts = listEl.querySelectorAll(".cmd-item");
  let activeEl = null;
  opts.forEach((el, i) => {
    const isActive = i === state.cmdIndex;
    el.classList.toggle("active", isActive);
    el.setAttribute("aria-selected", String(isActive));
    if (isActive) activeEl = el;
  });
  if (activeEl) {
    input.setAttribute("aria-activedescendant", activeEl.id);
    activeEl.scrollIntoView({ block: "nearest" });
  } else {
    input.removeAttribute("aria-activedescendant");
  }
}

function openCommandPalette() {
  closeDrawer(false);
  state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  state.cmdQuery = "";
  state.cmdIndex = 0;
  const modal = document.getElementById("cmd-modal");
  const input = document.getElementById("cmd-input");
  input.value = "";
  input.setAttribute("aria-expanded", "true");
  renderCommandList();
  modal.setAttribute("data-open", "true");
  modal.setAttribute("aria-hidden", "false");
  setBackgroundInert(true);
  document.body.style.overflow = "hidden";
  input.focus();
}

function closeCommandPalette(restoreFocus = true) {
  const modal = document.getElementById("cmd-modal");
  if (!modal || modal.getAttribute("data-open") !== "true") return;
  const input = document.getElementById("cmd-input");
  input.setAttribute("aria-expanded", "false");
  input.removeAttribute("aria-activedescendant");
  modal.setAttribute("data-open", "false");
  modal.setAttribute("aria-hidden", "true");
  setBackgroundInert(false);
  document.body.style.overflow = "";
  if (restoreFocus) {
    state.lastFocused?.focus();
    state.lastFocused = null;
  }
}

async function copyEmail() {
  const btn = document.getElementById("copy-email-btn");
  const label = document.getElementById("copy-email-label");
  try {
    await navigator.clipboard.writeText(profile.email);
    btn.classList.add("copied");
    label.textContent = "Copied to clipboard";
    showToast("Email copied to clipboard");
    setTimeout(() => {
      btn.classList.remove("copied");
      label.textContent = profile.email;
    }, 1800);
  } catch {
    window.location.href = `mailto:${profile.email}`;
  }
}

function initScrollSpy() {
  const sectionIds = ["projects", "workbench", "repositories", "focus", "rigor"];
  const links = [...document.querySelectorAll(".nav a, .mobile-nav a")];
  let ticking = false;

  const update = () => {
    ticking = false;
    const offset = window.scrollY + 130;
    let activeId = "";
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= offset) {
        activeId = id;
      }
    }
    const target = activeId ? `#${activeId}` : "";
    for (const a of links) {
      a.classList.toggle("active", a.getAttribute("href") === target);
    }
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    bar.style.width = `${pct.toFixed(2)}%`;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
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
    { threshold: 0.05 }
  );
  nodes.forEach((n) => io.observe(n));
}

function bindEvents() {
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "light" ? "dark" : "light", true);
  });

  document.getElementById("cmd-trigger").addEventListener("click", openCommandPalette);
  const cmdModal = document.getElementById("cmd-modal");
  cmdModal.addEventListener("click", (e) => {
    if (e.target.id === "cmd-modal") closeCommandPalette();
  });
  cmdModal.addEventListener("keydown", (e) => trapDialogFocus(cmdModal, e));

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
      syncActiveCommandItem();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      state.cmdIndex = items.length ? (state.cmdIndex - 1 + items.length) % items.length : 0;
      syncActiveCommandItem();
    } else if (e.key === "Enter" && items[state.cmdIndex]) {
      e.preventDefault();
      const chosen = items[state.cmdIndex];
      closeCommandPalette();
      chosen.run();
    }
  });

  document.getElementById("copy-email-btn").addEventListener("click", copyEmail);
  document.getElementById("print-cv-btn").addEventListener("click", () => window.print());

  document.getElementById("repo-search").addEventListener("input", (e) => {
    state.repoQuery = e.target.value;
    renderRepositories();
  });

  document.getElementById("refresh-repos").addEventListener("click", () => {
    loadRepositories(true);
  });

  const drawer = document.getElementById("detail-drawer");
  document.getElementById("drawer-close").addEventListener("click", () => closeDrawer());
  document.getElementById("drawer-backdrop").addEventListener("click", () => closeDrawer());
  drawer.addEventListener("keydown", (e) => trapDialogFocus(drawer, e));

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal.getAttribute("data-open") === "true") {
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
    if (isAnyModalOpen()) return;
    const active = document.activeElement;
    const activeTag = active?.tagName;
    if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT" || active?.isContentEditable) {
      return;
    }
    if (e.key === "/") {
      e.preventDefault();
      const input = document.getElementById("repo-search");
      input.scrollIntoView({ behavior: "smooth", block: "center" });
      input.focus();
    }
  });
}

init();
