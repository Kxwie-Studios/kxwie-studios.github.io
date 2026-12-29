import {
  allProjects,
  ecosystemGraph,
  experience,
  fallbackRepositories,
  kiwiScreens,
  kiwiTweaks,
  profile,
  projectFilters,
  projectGroups
} from "./data.js?v=29";
import { fetchGitHubState } from "./github.js?v=29";

const LANDMARK_IDS = ["site-header", "main-content", "site-footer"];
const SVG_NS = "http://www.w3.org/2000/svg";

const ECO_PRESETS = [
  { id: "all", label: "All", seeds: null, desc: "Hover a node to trace its full pipeline, or click to inspect notes and benchmarks." },
  { id: "jvm", label: "JVM", seeds: ["kiwi-guard", "kiwi-llvm", "kiwi-native"], desc: "Bytecode obfuscation + optional LLVM IR passes into parallel C11 JNI." },
  { id: "native", label: "Pack & Dump", seeds: ["kiwi-llvm", "kiwi-pack", "kiwi-dump", "pe-lens"], desc: "LLVM IR hardening -> W^X PE32+ packing -> Auto-OEP unpacking -> static triage." },
  { id: "tamper", label: "Anti-Tamper", seeds: ["kiwi-vm", "kiwi-shield", "pe-lens"], desc: "Polymorphic VM release proofs -> Win32 anti-tamper & PE sealer -> static audit." }
];

const state = {
  repos: fallbackRepositories,
  snapshotDate: null,
  activeScreenIdx: 0,
  activeShotSlot: "a",
  activeFilter: "all",
  activeEcoPreset: "all",
  activeProjectId: null,
  lightboxMode: "kiwi",
  lightboxSingle: null,
  lightboxReturnDrawer: false,
  lastFocused: null,
  cmdkLastFocused: null,
  cmdkItems: [],
  cmdkActiveIdx: 0,
  toastTimer: null,
  themeTimer: null,
  ecoResizeObs: null,
  smoothScrollTo: null,
  refreshScrollMetrics: null
};

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function attachPointerSheen(el) {
  if (!el || prefersReducedMotion()) return;
  let rafId = 0;
  let lastX = 0;
  let lastY = 0;
  el.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    lastX = e.clientX;
    lastY = e.clientY;
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${(lastX - r.left).toFixed(1)}px`);
      el.style.setProperty("--my", `${(lastY - r.top).toFixed(1)}px`);
    });
  }, { passive: true });
}

function init() {
  document.getElementById("year").textContent = String(new Date().getFullYear());
  syncThemeButtonState();
  renderExperience();
  renderKiwiShotTabs();
  renderKiwiShot(false);
  renderKiwiHeaderMeta();
  renderEcosystemDiagram();
  renderFilterBar();
  renderProjects(false);
  bindEvents();
  initSmoothScroll();
  initScrollEffects();
  initReveal();
  loadRepos(false);
  openProjectFromUrl();
  preloadScreens();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      positionTabInk();
      positionFilterInk();
      positionEcoPresetInk();
      positionNavInk();
      if (state.refreshScrollMetrics) state.refreshScrollMetrics();
    }).catch(() => {});
  }
}

function preloadScreens() {
  if (navigator.connection && navigator.connection.saveData) return;
  const run = () => {
    for (let i = 1; i < kiwiScreens.length; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = kiwiScreens[i].src;
    }
  };
  if ("requestIdleCallback" in window) {
    requestIdleCallback(run, { timeout: 1500 });
  } else {
    setTimeout(run, 600);
  }
}

function syncThemeButtonState() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  btn.setAttribute("aria-pressed", String(isLight));
  btn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
}

function applyTheme(theme) {
  const root = document.documentElement;
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("theme-transition");
    if (state.themeTimer) clearTimeout(state.themeTimer);
    state.themeTimer = setTimeout(() => root.classList.remove("theme-transition"), 280);
  }
  root.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#f5f3ee" : "#0b0c0e");
  syncThemeButtonState();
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

function formatSnapshotDate(raw) {
  if (!raw) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatDownloadLabel(asset) {
  const name = String(asset.asset_name || "");
  const ext = name.includes(".") ? name.slice(name.lastIndexOf(".")) : "";
  const size = formatBytes(asset.asset_size);
  const llvmMatch = name.match(/llvm(\d+)/i);
  if (ext === ".so" && llvmMatch) {
    return size ? `Download .so (LLVM ${llvmMatch[1]} · ${size})` : `Download .so (LLVM ${llvmMatch[1]})`;
  }
  return size ? `Download ${ext} (${size})` : `Download ${ext}`;
}

function appendRichText(parent, text) {
  const parts = String(text || "").split("`");
  for (let i = 0; i < parts.length; i++) {
    if (!parts[i]) continue;
    if (i % 2 === 1) {
      const code = document.createElement("code");
      code.textContent = parts[i];
      parent.append(code);
    } else {
      parent.append(document.createTextNode(parts[i]));
    }
  }
}

function handleTablistKeydown(e, count, currentIdx, onSelect) {
  let next = null;
  if (e.key === "ArrowRight") next = (currentIdx + 1) % count;
  else if (e.key === "ArrowLeft") next = (currentIdx - 1 + count) % count;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = count - 1;
  if (next !== null) {
    e.preventDefault();
    onSelect(next, true);
  }
}

function attachHorizontalSwipe(el, onLeft, onRight) {
  if (!el) return;
  let startX = 0;
  let startY = 0;
  let tracking = false;
  el.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });
  el.addEventListener("touchend", (e) => {
    if (!tracking || e.changedTouches.length !== 1) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) onLeft();
      else onRight();
    }
  }, { passive: true });
}

function renderExperience() {
  const host = document.getElementById("experience-list");
  host.replaceChildren(...experience.map((item, idx) => {
    const row = document.createElement("div");
    row.className = "exp-row";
    row.style.setProperty("--stagger", `${idx * 75}ms`);

    const org = document.createElement("span");
    org.className = "exp-org";
    org.textContent = item.company;

    const col = document.createElement("div");
    col.className = "exp-role-col";
    const role = document.createElement("p");
    role.className = "exp-role";
    role.textContent = item.role;
    const desc = document.createElement("p");
    desc.className = "exp-desc";
    appendRichText(desc, item.summary);
    col.append(role, desc);

    const loc = document.createElement("span");
    loc.className = "exp-loc";
    loc.textContent = item.location;

    row.append(org, col, loc);
    return row;
  }));
}

function renderKiwiShotTabs() {
  const host = document.getElementById("kiwi-shot-tabs");
  const ink = document.getElementById("kiwi-tab-ink");
  const panel = document.getElementById("kiwi-shot-panel");
  const btns = kiwiScreens.map((screen, idx) => {
    const active = idx === state.activeScreenIdx;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.id = `kiwi-tab-${screen.id}`;
    btn.setAttribute("aria-controls", "kiwi-shot-panel");
    btn.tabIndex = active ? 0 : -1;
    btn.setAttribute("aria-selected", String(active));
    btn.className = `tab-btn${active ? " active" : ""}`;
    btn.textContent = screen.label;
    btn.addEventListener("click", () => selectKiwiScreen(idx, false));
    btn.addEventListener("keydown", (e) => handleTablistKeydown(e, kiwiScreens.length, idx, selectKiwiScreen));
    return btn;
  });
  host.replaceChildren(...btns, ink);
  if (panel) panel.setAttribute("aria-labelledby", `kiwi-tab-${kiwiScreens[state.activeScreenIdx].id}`);
  requestAnimationFrame(positionTabInk);
}

function positionTabInk() {
  const ink = document.getElementById("kiwi-tab-ink");
  const active = document.getElementById(`kiwi-tab-${kiwiScreens[state.activeScreenIdx].id}`);
  if (!ink || !active) return;
  ink.style.width = `${active.offsetWidth}px`;
  ink.style.transform = `translateX(${active.offsetLeft}px)`;
}

function selectKiwiScreen(idx, moveFocus) {
  const next = (idx + kiwiScreens.length) % kiwiScreens.length;
  if (next === state.activeScreenIdx) return;
  state.activeScreenIdx = next;
  renderKiwiShotTabs();
  renderKiwiShot(true);
  if (moveFocus) {
    document.getElementById(`kiwi-tab-${kiwiScreens[state.activeScreenIdx].id}`)?.focus();
  }
}

function renderKiwiShot(animate) {
  const screen = kiwiScreens[state.activeScreenIdx] || kiwiScreens[0];
  const imgA = document.getElementById("kiwi-shot-img-a");
  const imgB = document.getElementById("kiwi-shot-img-b");
  const cap = document.getElementById("kiwi-shot-caption");
  if (imgA && imgB) {
    const cur = state.activeShotSlot === "a" ? imgA : imgB;
    const nxt = state.activeShotSlot === "a" ? imgB : imgA;
    if (!animate || prefersReducedMotion()) {
      cur.src = screen.src;
      cur.alt = screen.alt;
      cur.setAttribute("aria-hidden", "false");
      cur.classList.add("is-shown");
      nxt.classList.remove("is-shown");
      nxt.setAttribute("aria-hidden", "true");
    } else {
      const targetId = screen.id;
      const revealNext = () => {
        if ((kiwiScreens[state.activeScreenIdx] || kiwiScreens[0]).id !== targetId) return;
        nxt.alt = screen.alt;
        nxt.setAttribute("aria-hidden", "false");
        nxt.classList.add("is-shown");
        cur.classList.remove("is-shown");
        cur.setAttribute("aria-hidden", "true");
        state.activeShotSlot = state.activeShotSlot === "a" ? "b" : "a";
      };
      nxt.src = screen.src;
      if (nxt.decode) {
        nxt.decode().then(revealNext).catch(revealNext);
      } else {
        revealNext();
      }
    }
  }
  if (cap) cap.textContent = screen.caption;
  if (state.lightboxMode === "kiwi") syncLightboxMedia();
}

function syncLightboxMedia() {
  const title = document.getElementById("lightbox-title");
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-cap");
  const prev = document.getElementById("lightbox-prev");
  const next = document.getElementById("lightbox-next");

  if (state.lightboxMode === "single" && state.lightboxSingle) {
    if (title) title.textContent = state.lightboxSingle.title;
    if (img) {
      img.src = state.lightboxSingle.src;
      img.alt = state.lightboxSingle.alt;
    }
    if (cap) cap.textContent = state.lightboxSingle.caption;
    if (prev) prev.hidden = true;
    if (next) next.hidden = true;
    return;
  }

  const screen = kiwiScreens[state.activeScreenIdx] || kiwiScreens[0];
  if (title) title.textContent = `KiwiTweaks · ${screen.label} (${state.activeScreenIdx + 1}/${kiwiScreens.length})`;
  if (img) {
    img.src = screen.src;
    img.alt = screen.alt;
  }
  if (cap) cap.textContent = screen.caption;
  if (prev) prev.hidden = false;
  if (next) next.hidden = false;
}

function renderKiwiHeaderMeta() {
  const meta = getRepoMeta(kiwiTweaks.repoName);
  const verEl = document.getElementById("kiwi-ver");
  const dlEl = document.getElementById("kiwi-dl-link");
  const rel = meta?.latest_release;
  if (verEl) verEl.textContent = rel?.tag || kiwiTweaks.version;
  if (dlEl && rel?.asset_url) {
    dlEl.href = rel.asset_url;
    const size = formatBytes(rel.asset_size);
    dlEl.textContent = size ? `Installer (${size})` : "Installer";
  }
}

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function positionEcoPresetInk() {
  const host = document.getElementById("eco-presets");
  if (!host) return;
  const ink = host.querySelector(".eco-preset-ink");
  const active = host.querySelector(".eco-preset-btn.active");
  if (!ink || !active) return;
  ink.style.width = `${active.offsetWidth}px`;
  ink.style.height = `${active.offsetHeight}px`;
  ink.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
  ink.classList.add("ready");
}

function renderEcosystemDiagram() {
  const host = document.getElementById("ecosystem-diagram");
  const presetsHost = document.getElementById("eco-presets");
  const statusHost = document.getElementById("eco-status");
  if (!host) return;

  if (state.ecoResizeObs) {
    state.ecoResizeObs.disconnect();
    state.ecoResizeObs = null;
  }

  const stage = document.createElement("div");
  stage.className = "eco-stage";

  const svg = svgEl("svg", {
    class: "eco-wires",
    "aria-hidden": "true"
  });
  const defs = svgEl("defs");
  const makeMarker = (id, fillVal) => {
    const m = svgEl("marker", {
      id,
      viewBox: "0 0 8 8",
      refX: "7",
      refY: "4",
      markerWidth: "6",
      markerHeight: "6",
      orient: "auto-start-reverse"
    });
    m.append(svgEl("path", { d: "M 0 1 L 7 4 L 0 7 z", fill: fillVal }));
    return m;
  };
  defs.append(
    makeMarker("eco-arr-base", "var(--edge-stroke)"),
    makeMarker("eco-arr-active", "var(--accent)")
  );
  svg.append(defs);

  const dotsLayer = document.createElement("div");
  dotsLayer.className = "eco-dots";
  dotsLayer.setAttribute("aria-hidden", "true");

  const lanesWrap = document.createElement("div");
  lanesWrap.className = "eco-lanes";

  const nodeMap = new Map(ecosystemGraph.nodes.map((n) => [n.id, n]));
  const cardEls = new Map();
  const edgeEls = [];

  const laneBuckets = ecosystemGraph.lanes.map((lane) => ({
    lane,
    nodes: ecosystemGraph.nodes
      .filter((n) => n.x >= lane.x && n.x < lane.x + lane.w)
      .sort((a, b) => a.y - b.y)
  }));

  let leaveTimer = null;

  const traceNodeChain = (focusId) => {
    const activeNodes = new Set([focusId]);
    const activeEdges = new Set();

    const walkUp = (id) => {
      for (const item of edgeEls) {
        if (item.edge.to === id && !activeEdges.has(item)) {
          activeEdges.add(item);
          if (!activeNodes.has(item.edge.from)) {
            activeNodes.add(item.edge.from);
            walkUp(item.edge.from);
          }
        }
      }
    };
    const walkDown = (id) => {
      for (const item of edgeEls) {
        if (item.edge.from === id && !activeEdges.has(item)) {
          activeEdges.add(item);
          if (!activeNodes.has(item.edge.to)) {
            activeNodes.add(item.edge.to);
            walkDown(item.edge.to);
          }
        }
      }
    };
    walkUp(focusId);
    walkDown(focusId);
    return { activeNodes, activeEdges };
  };

  const renderStatus = (focusId, activeEdges, presetObj) => {
    if (!statusHost) return;
    statusHost.replaceChildren();
    if (focusId) {
      const trace = document.createElement("span");
      trace.className = "eco-trace";
      const focusNode = nodeMap.get(focusId);
      const edgesList = [...activeEdges].sort((a, b) => {
        const na = nodeMap.get(a.edge.from);
        const nb = nodeMap.get(b.edge.from);
        return (na?.x || 0) - (nb?.x || 0) || (na?.y || 0) - (nb?.y || 0);
      });
      if (edgesList.length === 0) {
        const s = document.createElement("span");
        s.className = "eco-trace-node is-focus";
        s.textContent = focusNode?.title || focusId;
        const tail = document.createElement("span");
        tail.textContent = " · Standalone tool (no downstream PE/JVM links)";
        trace.append(s, tail);
      } else {
        edgesList.forEach((item, idx) => {
          if (idx > 0) {
            const sep = document.createElement("span");
            sep.className = "sep";
            sep.textContent = "·";
            trace.append(sep);
          }
          const fromN = nodeMap.get(item.edge.from);
          const toN = nodeMap.get(item.edge.to);
          const hop = document.createElement("span");
          hop.className = "eco-trace-hop";
          const s1 = document.createElement("span");
          s1.className = `eco-trace-node${item.edge.from === focusId ? " is-focus" : ""}`;
          s1.textContent = fromN?.title || item.edge.from;
          const arr = document.createElement("span");
          arr.className = "eco-trace-arrow";
          arr.textContent = "→";
          const s2 = document.createElement("span");
          s2.className = `eco-trace-node${item.edge.to === focusId ? " is-focus" : ""}`;
          s2.textContent = toN?.title || item.edge.to;
          hop.append(s1, arr, s2);
          if (item.edge.label) {
            const lbl = document.createElement("span");
            lbl.className = "eco-trace-lbl";
            lbl.textContent = item.edge.label;
            hop.append(lbl);
          }
          trace.append(hop);
        });
      }
      const cta = document.createElement("span");
      cta.className = "eco-trace-cta";
      cta.textContent = "Click to inspect";
      statusHost.append(trace, cta);
      return;
    }

    const msg = document.createElement("span");
    msg.className = "eco-trace";
    msg.textContent = presetObj?.desc || ECO_PRESETS[0].desc;
    const hint = document.createElement("span");
    hint.className = "eco-trace-cta";
    hint.textContent = presetObj && presetObj.id !== "all" ? "Click any highlighted node" : "9 connected tools";
    statusHost.append(msg, hint);
  };

  const applyGraphHighlight = (focusId) => {
    if (leaveTimer) {
      clearTimeout(leaveTimer);
      leaveTimer = null;
    }
    if (!focusId) {
      const preset = ECO_PRESETS.find((p) => p.id === state.activeEcoPreset) || ECO_PRESETS[0];
      if (!preset.seeds) {
        stage.classList.remove("is-filtering");
        for (const item of edgeEls) {
          item.basePath.classList.remove("is-active");
          item.activePath.classList.remove("is-active");
          item.dot.classList.remove("is-active");
        }
        for (const el of cardEls.values()) el.classList.remove("is-active", "is-peer");
        renderStatus(null, new Set(), preset);
        return;
      }
      const seedSet = new Set(preset.seeds);
      stage.classList.add("is-filtering");
      for (const item of edgeEls) {
        const hit = seedSet.has(item.edge.from) && seedSet.has(item.edge.to);
        item.basePath.classList.toggle("is-active", hit);
        item.activePath.classList.toggle("is-active", hit);
        item.dot.classList.toggle("is-active", hit);
      }
      for (const [id, el] of cardEls.entries()) {
        el.classList.toggle("is-active", false);
        el.classList.toggle("is-peer", seedSet.has(id));
      }
      renderStatus(null, new Set(), preset);
      return;
    }

    const { activeNodes, activeEdges } = traceNodeChain(focusId);
    stage.classList.add("is-filtering");
    for (const item of edgeEls) {
      const hit = activeEdges.has(item);
      item.basePath.classList.toggle("is-active", hit);
      item.activePath.classList.toggle("is-active", hit);
      item.dot.classList.toggle("is-active", hit);
    }
    for (const [id, el] of cardEls.entries()) {
      el.classList.toggle("is-active", id === focusId);
      el.classList.toggle("is-peer", id !== focusId && activeNodes.has(id));
    }
    renderStatus(focusId, activeEdges, null);
  };

  const scheduleReset = () => {
    if (leaveTimer) clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => applyGraphHighlight(null), 160);
  };

  laneBuckets.forEach(({ lane, nodes }, laneIdx) => {
    const col = document.createElement("div");
    col.className = "eco-lane-col";
    col.style.setProperty("--ls", `${laneIdx * 85}ms`);

    const head = document.createElement("span");
    head.className = "eco-lane-head";
    head.textContent = lane.label;
    col.append(head);

    for (const n of nodes) {
      const proj = allProjects.find((p) => p.id === n.id);
      const meta = proj ? getRepoMeta(proj.repoName) : null;
      const ver = meta?.latest_release?.tag || proj?.version || "";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "eco-card";
      btn.dataset.nodeId = n.id;
      btn.style.setProperty("--node-accent", n.accent);
      btn.setAttribute("aria-label", `${n.title} (${ver}): ${n.sub}. Open project details.`);

      const top = document.createElement("span");
      top.className = "eco-card-top";
      const nameWrap = document.createElement("span");
      nameWrap.className = "eco-card-name";
      if (proj?.logo) {
        const icon = document.createElement("img");
        icon.className = "eco-card-logo";
        icon.src = proj.logo;
        icon.alt = "";
        icon.width = 15;
        icon.height = 15;
        icon.decoding = "async";
        nameWrap.append(icon);
      }
      const titleSpan = document.createElement("span");
      titleSpan.textContent = n.title;
      nameWrap.append(titleSpan);

      const verSpan = document.createElement("span");
      verSpan.className = "eco-card-ver";
      verSpan.textContent = ver;
      top.append(nameWrap, verSpan);

      const sub = document.createElement("span");
      sub.className = "eco-card-sub";
      sub.textContent = n.sub;

      btn.append(top, sub);
      attachPointerSheen(btn);

      btn.addEventListener("mouseenter", () => applyGraphHighlight(n.id));
      btn.addEventListener("mouseleave", scheduleReset);
      btn.addEventListener("focus", () => applyGraphHighlight(n.id));
      btn.addEventListener("blur", scheduleReset);
      btn.addEventListener("click", () => {
        if (proj) openProjectDrawer(proj);
      });

      col.append(btn);
      cardEls.set(n.id, btn);
    }
    lanesWrap.append(col);
  });

  const wireLayer = svgEl("g");
  ecosystemGraph.edges.forEach((edge, idx) => {
    const basePath = svgEl("path", {
      class: "eco-wire-base",
      "marker-end": "url(#eco-arr-base)"
    });
    const activePath = svgEl("path", {
      class: "eco-wire-active",
      "marker-end": "url(#eco-arr-active)"
    });
    const dot = document.createElement("span");
    dot.className = "eco-dot";
    dot.style.animationDelay = `${(idx % 4) * 0.16}s`;
    wireLayer.append(basePath, activePath);
    dotsLayer.append(dot);
    edgeEls.push({ edge, basePath, activePath, dot });
  });
  svg.append(wireLayer);

  const relRect = (el) => {
    let x = 0;
    let y = 0;
    let cur = el;
    while (cur && cur !== stage) {
      x += cur.offsetLeft;
      y += cur.offsetTop;
      cur = cur.offsetParent;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };

  const layoutEcoWires = () => {
    const sw = stage.offsetWidth;
    const sh = stage.offsetHeight;
    if (!sw || !sh) return;
    svg.setAttribute("viewBox", `0 0 ${sw} ${sh}`);
    for (const item of edgeEls) {
      const elA = cardEls.get(item.edge.from);
      const elB = cardEls.get(item.edge.to);
      if (!elA || !elB) continue;
      const ra = relRect(elA);
      const rb = relRect(elB);
      let d;
      if (Math.abs(ra.x - rb.x) < 8) {
        const sx = ra.x + ra.w / 2;
        const sy = ra.y + ra.h + 1;
        const tx = rb.x + rb.w / 2;
        const ty = rb.y - 2;
        d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)}`;
      } else {
        const sx = ra.x + ra.w + 1;
        const sy = ra.y + ra.h / 2;
        const tx = rb.x - 2;
        const ty = rb.y + rb.h / 2;
        const cx = ((sx + tx) / 2).toFixed(1);
        d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${cx} ${sy.toFixed(1)}, ${cx} ${ty.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}`;
      }
      item.basePath.setAttribute("d", d);
      item.activePath.setAttribute("d", d);
      item.dot.style.offsetPath = `path("${d}")`;
    }
  };

  stage.append(svg, dotsLayer, lanesWrap);
  stage.addEventListener("mouseleave", () => applyGraphHighlight(null));
  host.replaceChildren(stage);

  requestAnimationFrame(layoutEcoWires);
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => requestAnimationFrame(layoutEcoWires));
    ro.observe(stage);
    state.ecoResizeObs = ro;
  }

  if (presetsHost) {
    let ink = presetsHost.querySelector(".eco-preset-ink");
    if (!ink) {
      ink = document.createElement("span");
      ink.className = "eco-preset-ink";
      ink.setAttribute("aria-hidden", "true");
    }
    const btns = ECO_PRESETS.map((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.preset = p.id;
      btn.className = `eco-preset-btn${state.activeEcoPreset === p.id ? " active" : ""}`;
      btn.setAttribute("aria-pressed", String(state.activeEcoPreset === p.id));
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        state.activeEcoPreset = p.id;
        for (const child of presetsHost.querySelectorAll(".eco-preset-btn")) {
          const isMatch = child === btn;
          child.classList.toggle("active", isMatch);
          child.setAttribute("aria-pressed", String(isMatch));
        }
        positionEcoPresetInk();
        applyGraphHighlight(null);
      });
      return btn;
    });
    presetsHost.replaceChildren(ink, ...btns);
    requestAnimationFrame(positionEcoPresetInk);
  }

  applyGraphHighlight(null);
}

function projectMatchesFilter(project, filterId) {
  if (filterId === "all") return true;
  return Array.isArray(project.tags) && project.tags.includes(filterId);
}

function positionFilterInk() {
  const host = document.getElementById("project-filters");
  if (!host) return;
  const ink = host.querySelector(".filter-ink");
  const active = host.querySelector(".filter-pill.active");
  if (!ink || !active) return;
  ink.style.width = `${active.offsetWidth}px`;
  ink.style.height = `${active.offsetHeight}px`;
  ink.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
  ink.classList.add("ready");
}

function renderFilterBar() {
  const host = document.getElementById("project-filters");
  if (!host) return;
  const allOs = projectGroups.flatMap((g) => g.projects);
  let ink = host.querySelector(".filter-ink");
  if (!ink) {
    ink = document.createElement("span");
    ink.className = "filter-ink";
    ink.setAttribute("aria-hidden", "true");
  }
  const btns = projectFilters.map((f) => {
    const count = allOs.filter((p) => projectMatchesFilter(p, f.id)).length;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.filter = f.id;
    btn.className = `filter-pill${state.activeFilter === f.id ? " active" : ""}`;
    btn.setAttribute("aria-pressed", String(state.activeFilter === f.id));
    btn.append(document.createTextNode(f.label));
    const badge = document.createElement("span");
    badge.className = "filter-count";
    badge.textContent = String(count);
    btn.append(badge);
    btn.addEventListener("click", () => {
      if (state.activeFilter === f.id) return;
      state.activeFilter = f.id;
      for (const b of host.querySelectorAll(".filter-pill")) {
        const hit = b.dataset.filter === f.id;
        b.classList.toggle("active", hit);
        b.setAttribute("aria-pressed", String(hit));
      }
      positionFilterInk();
      renderProjects(true);
    });
    return btn;
  });
  host.replaceChildren(ink, ...btns);
  requestAnimationFrame(positionFilterInk);
}

function renderProjects(animate = false) {
  const host = document.getElementById("project-groups");
  const canFlip = animate && !prefersReducedMotion() && typeof Element.prototype.animate === "function";
  const firstRects = new Map();
  if (canFlip) {
    for (const card of host.querySelectorAll(".proj-entry[data-project-id]")) {
      firstRects.set(card.dataset.projectId, card.getBoundingClientRect());
    }
  }

  const visibleGroups = projectGroups
    .map((group) => ({
      ...group,
      projects: group.projects.filter((p) => projectMatchesFilter(p, state.activeFilter))
    }))
    .filter((group) => group.projects.length > 0);

  let cardIndex = 0;
  const renderedCards = [];
  host.replaceChildren(...visibleGroups.map((group) => {
    const row = document.createElement("div");
    row.className = "project-group";

    const label = document.createElement("h3");
    label.className = "group-label";
    label.textContent = group.label;

    const items = document.createElement("div");
    items.className = "group-items";

    for (const project of group.projects) {
      const meta = getRepoMeta(project.repoName);
      const ver = meta?.latest_release?.tag || project.version;
      const asset = meta?.latest_release?.asset_url ? meta.latest_release : null;
      const ciOk = meta?.ci?.conclusion === "success";

      const article = document.createElement("article");
      article.className = "proj-entry";
      article.dataset.projectId = project.id;
      article.style.setProperty("--stagger", `${Math.min(cardIndex, 8) * 45}ms`);
      attachPointerSheen(article);
      cardIndex += 1;
      renderedCards.push(article);

      const top = document.createElement("div");

      const head = document.createElement("div");
      head.className = "proj-head";

      const titleBtn = document.createElement("button");
      titleBtn.type = "button";
      titleBtn.className = "proj-title-btn";
      if (project.logo) {
        const icon = document.createElement("img");
        icon.className = "proj-logo";
        icon.src = project.logo;
        icon.alt = "";
        icon.width = 18;
        icon.height = 18;
        icon.loading = "lazy";
        icon.decoding = "async";
        titleBtn.append(icon);
      }
      const titleSpan = document.createElement("span");
      titleSpan.textContent = project.title;
      titleBtn.append(titleSpan);
      titleBtn.addEventListener("click", () => openProjectDrawer(project));

      const metaSpan = document.createElement("span");
      metaSpan.className = "proj-meta";
      if (ciOk) {
        const dot = document.createElement("span");
        dot.className = "ci-dot";
        dot.title = "CI passing on GitHub Actions";
        dot.setAttribute("aria-label", "CI passing");
        metaSpan.append(dot);
      }
      metaSpan.append(document.createTextNode(`${ver} · ${project.language}`));

      head.append(titleBtn, metaSpan);

      const p = document.createElement("p");
      p.className = "proj-body";
      appendRichText(p, project.blurb);

      top.append(head, p);

      const links = document.createElement("div");
      links.className = "proj-links";

      const notesBtn = document.createElement("button");
      notesBtn.type = "button";
      notesBtn.className = "text-btn";
      notesBtn.append(document.createTextNode("Notes "));
      const arrow = document.createElement("span");
      arrow.className = "arrow-shift";
      arrow.textContent = "→";
      notesBtn.append(arrow);
      notesBtn.addEventListener("click", () => openProjectDrawer(project));

      const gh = document.createElement("a");
      gh.className = "u-link";
      gh.href = project.repoUrl;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      gh.textContent = "GitHub ↗";

      links.append(notesBtn, gh);

      if (project.preview) {
        const uiBtn = document.createElement("button");
        uiBtn.type = "button";
        uiBtn.className = "text-btn";
        uiBtn.textContent = "UI preview";
        uiBtn.addEventListener("click", () => {
          openSingleLightbox({
            title: `${project.title} · ${ver}`,
            src: project.preview.src,
            alt: project.preview.alt,
            caption: project.preview.caption
          }, false);
        });
        links.append(uiBtn);
      }

      if (asset && asset.asset_name) {
        const dl = document.createElement("a");
        dl.className = "u-link";
        dl.href = asset.asset_url;
        dl.target = "_blank";
        dl.rel = "noopener noreferrer";
        dl.title = `Download ${asset.asset_name}`;
        dl.textContent = formatDownloadLabel(asset);
        links.append(dl);
      } else if (project.releaseUrl) {
        const relLink = document.createElement("a");
        relLink.className = "u-link";
        relLink.href = project.releaseUrl;
        relLink.target = "_blank";
        relLink.rel = "noopener noreferrer";
        relLink.textContent = `Release ${ver} ↗`;
        links.append(relLink);
      }

      article.append(top, links);
      items.append(article);
    }

    row.append(label, items);
    return row;
  }));

  if (canFlip) {
    let enterIdx = 0;
    for (const card of renderedCards) {
      const prev = firstRects.get(card.dataset.projectId);
      if (prev) {
        const next = card.getBoundingClientRect();
        const dx = prev.left - next.left;
        const dy = prev.top - next.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          card.animate(
            [
              { transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)` },
              { transform: "translate3d(0, 0, 0)" }
            ],
            { duration: 420, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
          );
        }
      } else {
        card.animate(
          [
            { opacity: 0, transform: "translate3d(0, 14px, 0) scale(0.975)" },
            { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }
          ],
          {
            duration: 380,
            delay: Math.min(enterIdx, 6) * 36,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "backwards"
          }
        );
        enterIdx += 1;
      }
    }
  }
  if (state.refreshScrollMetrics) state.refreshScrollMetrics();
}

async function loadRepos(forceRefresh) {
  const statusEl = document.getElementById("repo-status-text");
  const refreshBtn = document.getElementById("refresh-repos");
  if (forceRefresh) {
    statusEl.textContent = "Refreshing...";
    if (refreshBtn) {
      refreshBtn.disabled = true;
      refreshBtn.setAttribute("aria-busy", "true");
    }
  }

  try {
    const result = await fetchGitHubState(forceRefresh);
    state.repos = result.repos;
    state.snapshotDate = result.generatedAt || null;
    renderKiwiHeaderMeta();
    renderEcosystemDiagram();
    renderProjects();

    if (result.rateLimited) {
      statusEl.textContent = "Rate limited (snapshot)";
      showToast("GitHub rate limit reached");
    } else if (result.offline) {
      statusEl.textContent = "Offline (snapshot)";
      showToast("Could not reach GitHub; showing snapshot");
    } else if (result.source === "live" && forceRefresh) {
      statusEl.textContent = "Updated live";
      showToast("Releases refreshed");
    } else {
      const label = formatSnapshotDate(state.snapshotDate);
      statusEl.textContent = label ? `Snapshot · ${label}` : "";
    }
  } finally {
    if (refreshBtn) {
      refreshBtn.disabled = false;
      refreshBtn.removeAttribute("aria-busy");
    }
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

function stepDrawerProject(delta) {
  if (!state.activeProjectId) return;
  const idx = allProjects.findIndex((p) => p.id === state.activeProjectId);
  if (idx < 0) return;
  const target = allProjects[(idx + delta + allProjects.length) % allProjects.length];
  openProjectDrawer(target, true, delta);
}

function openProjectDrawer(project, updateUrl = true, stepDir = 0) {
  state.activeProjectId = project.id;
  if (updateUrl) setUrlProjectParam(project.id);

  const meta = getRepoMeta(project.repoName);
  const ver = meta?.latest_release?.tag || project.version;
  const asset = meta?.latest_release?.asset_url ? meta.latest_release : null;

  document.getElementById("drawer-kicker").textContent = project.category;
  const srStatus = document.getElementById("drawer-sr-status");
  if (srStatus) srStatus.textContent = `Showing ${project.title} ${ver}`;

  const titleLine = document.createElement("div");
  titleLine.className = "sheet-title-line";
  if (project.logo) {
    const icon = document.createElement("img");
    icon.className = "sheet-logo";
    icon.src = project.logo;
    icon.alt = "";
    icon.width = 22;
    icon.height = 22;
    icon.decoding = "async";
    titleLine.append(icon);
  }
  const h3 = document.createElement("h3");
  h3.id = "drawer-title";
  h3.textContent = project.title;
  const verEl = document.createElement("span");
  verEl.className = "mono-ver";
  verEl.textContent = ver;
  titleLine.append(h3, verEl);

  const lead = document.createElement("p");
  lead.className = "sheet-lead";
  appendRichText(lead, project.summary || project.blurb);

  const dl = document.createElement("dl");
  dl.className = "sheet-dl";
  const rows = [
    ["Role", project.role, null],
    ["Stack", project.stack, null]
  ];
  if (meta?.ci?.conclusion === "success") {
    rows.push(["CI", "Passing on GitHub Actions ↗", meta.ci.url || `${project.repoUrl}/actions`]);
  }
  for (const [k, v, href] of rows) {
    const r = document.createElement("div");
    r.className = "sheet-dl-row";
    const dt = document.createElement("dt");
    dt.textContent = k;
    const dd = document.createElement("dd");
    if (href) {
      const a = document.createElement("a");
      a.className = "u-link";
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = v;
      dd.append(a);
    } else {
      dd.textContent = v;
    }
    r.append(dt, dd);
    dl.append(r);
  }

  const children = [titleLine, lead, dl];

  if (project.preview) {
    const fig = document.createElement("figure");
    fig.className = "sheet-shot";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sheet-shot-btn";
    btn.setAttribute("aria-label", `View ${project.title} screenshot full size`);
    const img = document.createElement("img");
    img.src = project.preview.src;
    img.alt = project.preview.alt;
    img.width = 1440;
    img.height = 900;
    img.loading = "lazy";
    img.decoding = "async";
    btn.append(img);
    btn.addEventListener("click", () => {
      openSingleLightbox({
        title: `${project.title} · ${ver}`,
        src: project.preview.src,
        alt: project.preview.alt,
        caption: project.preview.caption
      }, true);
    });
    const cap = document.createElement("figcaption");
    cap.className = "sheet-shot-cap";
    cap.textContent = project.preview.caption;
    fig.append(btn, cap);
    children.push(fig);
  }
  if (project.sample) {
    const sec = document.createElement("div");
    sec.className = "sheet-section";
    const h4 = document.createElement("h4");
    h4.textContent = project.sample.title;
    const pre = document.createElement("pre");
    pre.className = "sheet-bench";
    const code = document.createElement("code");
    code.textContent = project.sample.output;
    pre.append(code);
    sec.append(h4, pre);
    children.push(sec);
  }

  if (project.quickCommand) {
    const verClean = ver.replace(/^v/i, "");
    let cmdText = project.quickCommand
      .replace(/tag\s*=\s*"v?[0-9]+\.[0-9]+\.[0-9]+"/g, `tag = "${ver}"`)
      .replace(new RegExp(`${project.id.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}-[0-9]+\\.[0-9]+\\.[0-9]+\\.(jar|pyz)`, "g"), (_, ext) => `${project.id}-${verClean}.${ext}`);
    if (asset?.asset_name && /\.(jar|pyz)$/i.test(asset.asset_name)) {
      cmdText = cmdText.replace(/[a-z0-9_-]+-[0-9]+\.[0-9]+\.[0-9]+\.(jar|pyz)/i, asset.asset_name);
    }
    const sec = document.createElement("div");
    sec.className = "sheet-section";
    const h4 = document.createElement("h4");
    h4.textContent = "Quick start";
    const row = document.createElement("div");
    row.className = "cmd-row";
    const code = document.createElement("code");
    code.textContent = cmdText;
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "cmd-copy";
    copy.textContent = "Copy";
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cmdText);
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
    appendRichText(li, item);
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
    dlBtn.textContent = formatDownloadLabel(asset);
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

  const idx = allProjects.findIndex((p) => p.id === project.id);
  if (idx >= 0) {
    const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
    const next = allProjects[(idx + 1) % allProjects.length];
    const nav = document.createElement("div");
    nav.className = "sheet-nav";
    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "sheet-nav-btn";
    prevBtn.textContent = `← ${prev.title}`;
    prevBtn.addEventListener("click", () => openProjectDrawer(prev, true));
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "sheet-nav-btn";
    nextBtn.textContent = `${next.title} →`;
    nextBtn.addEventListener("click", () => openProjectDrawer(next, true));
    nav.append(prevBtn, nextBtn);
    children.push(nav);
  }

  const body = document.getElementById("drawer-body");
  children.forEach((child, i) => {
    child.style.setProperty("--sd", `${Math.min(i, 6) * 32}ms`);
  });
  body.scrollTop = 0;
  body.replaceChildren(...children);
  if (stepDir !== 0 && !prefersReducedMotion() && typeof body.animate === "function") {
    body.animate(
      [
        { opacity: 0.4, transform: `translate3d(${stepDir > 0 ? 18 : -18}px, 0, 0)` },
        { opacity: 1, transform: "translate3d(0, 0, 0)" }
      ],
      { duration: 260, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
    );
  }
  showDrawer();
}

function setBackgroundInert(inert) {
  for (const id of LANDMARK_IDS) {
    const el = document.getElementById(id);
    if (el) el.inert = inert;
  }
}

function showDrawer() {
  const drawer = document.getElementById("detail-drawer");
  const alreadyOpen = drawer.getAttribute("data-open") === "true";
  closeLightbox(false);
  closeCmdk(false);
  if (!alreadyOpen) {
    state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }
  document.getElementById("drawer-backdrop").setAttribute("data-open", "true");
  document.getElementById("drawer-backdrop").setAttribute("aria-hidden", "false");
  drawer.setAttribute("data-open", "true");
  drawer.setAttribute("aria-hidden", "false");
  setBackgroundInert(true);
  document.body.style.overflow = "hidden";
  if (!alreadyOpen) document.getElementById("drawer-close").focus();
}

function closeDrawer(restoreFocus = true) {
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
  if (restoreFocus) {
    state.lastFocused?.focus();
    state.lastFocused = null;
  }
}

function openLightbox() {
  state.lightboxMode = "kiwi";
  state.lightboxSingle = null;
  state.lightboxReturnDrawer = false;
  closeDrawer(false);
  closeCmdk(false);
  state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  syncLightboxMedia();
  const lb = document.getElementById("lightbox");
  lb.setAttribute("data-open", "true");
  lb.setAttribute("aria-hidden", "false");
  setBackgroundInert(true);
  document.body.style.overflow = "hidden";
  document.getElementById("lightbox-close").focus();
}

function openSingleLightbox(media, returnToDrawer = false) {
  state.lightboxMode = "single";
  state.lightboxSingle = media;
  state.lightboxReturnDrawer = returnToDrawer;
  if (!returnToDrawer) {
    state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }
  syncLightboxMedia();
  const lb = document.getElementById("lightbox");
  lb.setAttribute("data-open", "true");
  lb.setAttribute("aria-hidden", "false");
  setBackgroundInert(true);
  if (returnToDrawer) {
    const drawer = document.getElementById("detail-drawer");
    if (drawer) drawer.inert = true;
  }
  document.body.style.overflow = "hidden";
  document.getElementById("lightbox-close").focus();
}

function closeLightbox(restoreFocus = true) {
  const lb = document.getElementById("lightbox");
  if (lb.getAttribute("data-open") !== "true") return;
  lb.setAttribute("data-open", "false");
  lb.setAttribute("aria-hidden", "true");
  const drawer = document.getElementById("detail-drawer");
  if (drawer) drawer.inert = false;
  const keepDrawer = state.lightboxReturnDrawer && drawer?.getAttribute("data-open") === "true";
  state.lightboxReturnDrawer = false;
  if (keepDrawer) {
    if (restoreFocus) document.getElementById("drawer-close").focus();
    return;
  }
  setBackgroundInert(false);
  document.body.style.overflow = "";
  if (restoreFocus) {
    state.lastFocused?.focus();
    state.lastFocused = null;
  }
}

function buildCmdkCatalog() {
  const items = allProjects.map((p) => {
    const meta = getRepoMeta(p.repoName);
    const ver = meta?.latest_release?.tag || p.version;
    return {
      title: p.title,
      meta: `${ver} · ${p.category}`,
      keywords: `${p.title} ${p.id} ${p.category} ${p.stack} ${p.language || ""}`.toLowerCase(),
      run: () => openProjectDrawer(p)
    };
  });
  items.push(
    {
      title: "Open CV (1-page print / PDF)",
      meta: "Page",
      keywords: "cv resume pdf print curriculum vitae",
      run: () => { window.location.href = "./cv.html"; }
    },
    {
      title: "Copy email address",
      meta: profile.email,
      keywords: "email contact mail copy lukas",
      run: () => { copyEmail(); }
    },
    {
      title: "Toggle dark / light theme",
      meta: "Action",
      keywords: "theme dark light mode color",
      run: () => {
        const cur = document.documentElement.getAttribute("data-theme");
        applyTheme(cur === "light" ? "dark" : "light");
      }
    },
    {
      title: "Visit GitHub profile",
      meta: "github.com/Kxwie-Studios",
      keywords: "github repos code source",
      run: () => { window.open(profile.githubUrl, "_blank", "noopener,noreferrer"); }
    },
    {
      title: "Visit kiwitweaks.net",
      meta: "Product",
      keywords: "kiwitweaks website optimizer windows",
      run: () => { window.open(profile.kiwiTweaksUrl, "_blank", "noopener,noreferrer"); }
    }
  );
  return items;
}

function renderCmdkList(query) {
  const list = document.getElementById("cmdk-list");
  const q = String(query || "").trim().toLowerCase();
  const catalog = buildCmdkCatalog();
  state.cmdkItems = q ? catalog.filter((item) => item.keywords.includes(q)) : catalog;
  if (state.cmdkActiveIdx >= state.cmdkItems.length) state.cmdkActiveIdx = 0;

  if (state.cmdkItems.length === 0) {
    const empty = document.createElement("div");
    empty.className = "cmdk-empty";
    empty.textContent = "No matching projects or actions.";
    list.replaceChildren(empty);
    return;
  }

  list.replaceChildren(...state.cmdkItems.map((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "option";
    btn.className = `cmdk-item${idx === state.cmdkActiveIdx ? " active" : ""}`;
    btn.setAttribute("aria-selected", String(idx === state.cmdkActiveIdx));
    const t = document.createElement("span");
    t.className = "cmdk-item-title";
    t.textContent = item.title;
    const m = document.createElement("span");
    m.className = "cmdk-item-meta";
    m.textContent = item.meta;
    btn.append(t, m);
    btn.addEventListener("mouseenter", () => {
      state.cmdkActiveIdx = idx;
      for (const [i, node] of [...list.children].entries()) {
        node.classList.toggle("active", i === idx);
        node.setAttribute("aria-selected", String(i === idx));
      }
    });
    btn.addEventListener("click", () => {
      closeCmdk(false);
      item.run();
    });
    return btn;
  }));
}

function openCmdk() {
  closeDrawer(false);
  closeLightbox(false);
  state.cmdkLastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  state.cmdkActiveIdx = 0;
  const modal = document.getElementById("cmdk-modal");
  const input = document.getElementById("cmdk-input");
  input.value = "";
  renderCmdkList("");
  modal.setAttribute("data-open", "true");
  modal.setAttribute("aria-hidden", "false");
  setBackgroundInert(true);
  document.body.style.overflow = "hidden";
  input.focus();
}

function closeCmdk(restoreFocus = true) {
  const modal = document.getElementById("cmdk-modal");
  if (!modal || modal.getAttribute("data-open") !== "true") return;
  modal.setAttribute("data-open", "false");
  modal.setAttribute("aria-hidden", "true");
  setBackgroundInert(false);
  document.body.style.overflow = "";
  if (restoreFocus) {
    state.cmdkLastFocused?.focus();
    state.cmdkLastFocused = null;
  }
}

function trapFocus(container, e) {
  if (e.key !== "Tab") return;
  const items = [...container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')].filter((el) => el.offsetParent !== null);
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
    showToast("Email copied");
    setTimeout(() => { label.textContent = profile.email; }, 1600);
  } catch {
    window.location.href = `mailto:${profile.email}`;
  }
}

function initSmoothScroll() {
  if (prefersReducedMotion()) return;
  let currentY = window.scrollY;
  let targetY = currentY;
  let running = false;
  let lastTime = 0;

  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  const stop = () => {
    running = false;
    currentY = window.scrollY;
    targetY = currentY;
  };

  const step = (now) => {
    if (!running) return;
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
    lastTime = now;
    const alpha = 1 - Math.exp(-12.5 * dt);
    currentY += (targetY - currentY) * alpha;
    if (Math.abs(targetY - currentY) < 0.45) {
      window.scrollTo(0, Math.round(targetY));
      running = false;
      return;
    }
    window.scrollTo(0, currentY);
    requestAnimationFrame(step);
  };

  const scrollToY = (y) => {
    if (!running) {
      currentY = window.scrollY;
      lastTime = 0;
    }
    targetY = Math.max(0, Math.min(maxScroll(), y));
    if (!running) {
      running = true;
      requestAnimationFrame(step);
    }
  };
  state.smoothScrollTo = scrollToY;

  window.addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;
    if (document.body.style.overflow === "hidden") return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const inner = e.target instanceof Element
      ? e.target.closest(".sheet-body, .cmdk-list, .eco-canvas, .sheet-bench")
      : null;
    if (inner && inner.scrollHeight > inner.clientHeight + 2) return;

    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 36;
    else if (e.deltaMode === 2) delta *= window.innerHeight;

    if (e.deltaMode === 0 && Math.abs(delta) < 42) {
      stop();
      return;
    }

    e.preventDefault();
    const base = running ? targetY : window.scrollY;
    scrollToY(base + delta * 1.05);
  }, { passive: false });

  window.addEventListener("pointerdown", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", (e) => {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
      stop();
    }
  }, { passive: true });

  document.addEventListener("click", (e) => {
    const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
    if (!link) return;
    const id = link.getAttribute("href").slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const offset = id === "main-content" ? 0 : 56;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
    scrollToY(top);
    try {
      history.replaceState(null, "", id === "main-content" ? window.location.pathname + window.location.search : `#${id}`);
    } catch {}
  });
}

function positionNavInk() {
  const ink = document.getElementById("nav-ink");
  const nav = document.getElementById("primary-nav");
  if (!ink || !nav) return;
  const active = nav.querySelector("a.active");
  if (!active || active.offsetWidth === 0) {
    ink.classList.remove("visible");
    return;
  }
  ink.style.width = `${active.offsetWidth}px`;
  ink.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
  ink.classList.add("visible");
}

function initScrollEffects() {
  const ids = ["experience", "kiwitweaks", "projects"];
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const bar = document.getElementById("read-bar");
  const header = document.getElementById("site-header");
  let ticking = false;
  let lastActive = null;
  let cachedTops = [];
  let cachedMax = 1;

  const measure = () => {
    cachedTops = ids.map((id) => {
      const el = document.getElementById(id);
      return { href: `#${id}`, top: el ? el.offsetTop : Infinity };
    });
    cachedMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  };
  state.refreshScrollMetrics = measure;

  const update = () => {
    ticking = false;
    const scrollY = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", scrollY > 12);
    const pos = scrollY + 120;
    let active = "";
    for (const item of cachedTops) {
      if (item.top <= pos) active = item.href;
    }
    if (active !== lastActive) {
      lastActive = active;
      for (const a of links) a.classList.toggle("active", a.getAttribute("href") === active);
      positionNavInk();
    }
    if (bar) {
      const ratio = Math.min(1, Math.max(0, scrollY / cachedMax));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  };

  measure();
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => {
      measure();
      update();
    });
    ro.observe(document.body);
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

function initReveal() {
  const nodes = [...document.querySelectorAll(".reveal")];
  const markVisible = (el) => {
    el.classList.add("visible");
    setTimeout(() => el.classList.add("settled"), 950);
  };
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    nodes.forEach((n) => n.classList.add("visible", "settled"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          markVisible(entry.target);
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.04, rootMargin: "0px 0px -30px 0px" }
  );
  for (const n of nodes) {
    const rect = n.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      markVisible(n);
    } else {
      io.observe(n);
    }
  }
}

function bindEvents() {
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "light" ? "dark" : "light");
  });
  document.getElementById("cmdk-open").addEventListener("click", openCmdk);
  document.getElementById("copy-email-btn").addEventListener("click", copyEmail);
  document.getElementById("kiwi-notes-btn").addEventListener("click", () => openProjectDrawer(kiwiTweaks));
  document.getElementById("refresh-repos").addEventListener("click", () => loadRepos(true));

  document.getElementById("drawer-close").addEventListener("click", () => closeDrawer());
  document.getElementById("drawer-backdrop").addEventListener("click", () => closeDrawer());
  document.getElementById("detail-drawer").addEventListener("keydown", (e) => {
    if (document.getElementById("lightbox").getAttribute("data-open") === "true") return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepDrawerProject(-1);
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepDrawerProject(1);
      return;
    }
    trapFocus(e.currentTarget, e);
  });

  const shotZoom = document.getElementById("shot-zoom-btn");
  shotZoom.addEventListener("click", openLightbox);
  document.getElementById("shot-expand-btn").addEventListener("click", openLightbox);
  attachHorizontalSwipe(
    shotZoom,
    () => selectKiwiScreen(state.activeScreenIdx + 1, false),
    () => selectKiwiScreen(state.activeScreenIdx - 1, false)
  );

  const lightbox = document.getElementById("lightbox");
  document.getElementById("lightbox-close").addEventListener("click", () => closeLightbox());
  document.getElementById("lightbox-prev").addEventListener("click", () => selectKiwiScreen(state.activeScreenIdx - 1, false));
  document.getElementById("lightbox-next").addEventListener("click", () => selectKiwiScreen(state.activeScreenIdx + 1, false));
  lightbox.addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  lightbox.addEventListener("keydown", (e) => {
    if (state.lightboxMode === "kiwi") {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        selectKiwiScreen(state.activeScreenIdx - 1, false);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        selectKiwiScreen(state.activeScreenIdx + 1, false);
        return;
      }
    }
    trapFocus(e.currentTarget, e);
  });
  attachHorizontalSwipe(
    lightbox,
    () => { if (state.lightboxMode === "kiwi") selectKiwiScreen(state.activeScreenIdx + 1, false); },
    () => { if (state.lightboxMode === "kiwi") selectKiwiScreen(state.activeScreenIdx - 1, false); }
  );

  const cmdkModal = document.getElementById("cmdk-modal");
  const cmdkInput = document.getElementById("cmdk-input");
  cmdkModal.addEventListener("click", (e) => {
    if (e.target.id === "cmdk-modal") closeCmdk();
  });
  cmdkInput.addEventListener("input", () => {
    state.cmdkActiveIdx = 0;
    renderCmdkList(cmdkInput.value);
  });
  cmdkModal.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (state.cmdkItems.length > 0) {
        state.cmdkActiveIdx = (state.cmdkActiveIdx + 1) % state.cmdkItems.length;
        renderCmdkList(cmdkInput.value);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (state.cmdkItems.length > 0) {
        state.cmdkActiveIdx = (state.cmdkActiveIdx - 1 + state.cmdkItems.length) % state.cmdkItems.length;
        renderCmdkList(cmdkInput.value);
      }
      return;
    }
    if (e.key === "Enter") {
      const target = state.cmdkItems[state.cmdkActiveIdx];
      if (target) {
        e.preventDefault();
        closeCmdk(false);
        target.run();
      }
      return;
    }
    trapFocus(cmdkModal, e);
  });

  window.addEventListener("resize", () => {
    positionTabInk();
    positionFilterInk();
    positionEcoPresetInk();
    positionNavInk();
    if (state.refreshScrollMetrics) state.refreshScrollMetrics();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdkModal.getAttribute("data-open") === "true") closeCmdk();
      else openCmdk();
      return;
    }
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag !== "input" && tag !== "textarea" && cmdkModal.getAttribute("data-open") !== "true") {
        e.preventDefault();
        openCmdk();
        return;
      }
    }
    if (e.key === "Escape") {
      if (cmdkModal.getAttribute("data-open") === "true") {
        closeCmdk();
      } else if (document.getElementById("lightbox").getAttribute("data-open") === "true") {
        closeLightbox();
      } else {
        closeDrawer();
      }
    }
  });
}

init();
