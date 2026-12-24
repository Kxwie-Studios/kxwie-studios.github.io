import {
  allProjects,
  engineeringNotes,
  experience,
  kiwiScreens,
  kiwiTweaks,
  profile,
  projectGroups
} from "./data.js?v=18";
import { fetchGitHubState } from "./github.js?v=18";

const LANDMARK_IDS = ["site-header", "main-content", "site-footer"];

const INLINE_SYMBOL_RE = /(@Mixin|mods\.toml|CheckClassAdapter|\$kn_cd_\*|\$kn_id_\*|-Xcheck:jni|#\[kiwi_obf\]|LdrLockLoaderLock|LdrAddRefDll|LdrUnloadDll|LDRP_PROCESS_ATTACH_CALLED|NCryptOpenStorageProvider|RtlAllocateHeap|FindWindowA|0xC0000005|user32\.dll|ntdll|kn_ptr_load|kn_compact_frame|derive_release_key|--preset=strong|Err\(Tampered\)|ConstantDynamic|invokedynamic|jclass|jmethodID|--release|\bunsafe\b|\.(?:exe|dll|sys|jar|pyz)\b)/g;

const state = {
  repos: [],
  activeScreenIdx: 0,
  activeProjectId: null,
  lastFocused: null,
  toastTimer: null
};

function init() {
  document.getElementById("year").textContent = String(new Date().getFullYear());
  renderExperience();
  renderKiwiShotTabs();
  renderKiwiShot(false);
  renderProjects();
  renderNotes();
  bindEvents();
  initScrollSpy();
  initReadBar();
  initReveal();
  loadRepos(false);
  openProjectFromUrl();
  preloadScreens();
}

function preloadScreens() {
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

function appendRichText(parent, text) {
  let last = 0;
  INLINE_SYMBOL_RE.lastIndex = 0;
  let m;
  while ((m = INLINE_SYMBOL_RE.exec(text)) !== null) {
    if (m.index > last) {
      parent.append(document.createTextNode(text.slice(last, m.index)));
    }
    const code = document.createElement("code");
    code.textContent = m[0];
    parent.append(code);
    last = m.index + m[0].length;
  }
  if (last < text.length) {
    parent.append(document.createTextNode(text.slice(last)));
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

function renderExperience() {
  const host = document.getElementById("experience-list");
  host.replaceChildren(...experience.map((item) => {
    const row = document.createElement("div");
    row.className = "exp-row";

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
    desc.textContent = item.summary;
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
  const btns = kiwiScreens.map((screen, idx) => {
    const active = idx === state.activeScreenIdx;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.id = `kiwi-tab-${screen.id}`;
    btn.tabIndex = active ? 0 : -1;
    btn.setAttribute("aria-selected", String(active));
    btn.className = `tab-btn${active ? " active" : ""}`;
    btn.textContent = screen.label;
    btn.addEventListener("click", () => selectKiwiScreen(idx, false));
    btn.addEventListener("keydown", (e) => handleTablistKeydown(e, kiwiScreens.length, idx, selectKiwiScreen));
    return btn;
  });
  host.replaceChildren(...btns, ink);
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
  const img = document.getElementById("kiwi-shot-img");
  const cap = document.getElementById("kiwi-shot-caption");
  if (img) {
    if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      img.classList.add("is-swapping");
      setTimeout(() => {
        img.src = screen.src;
        img.alt = screen.alt;
        img.classList.remove("is-swapping");
      }, 95);
    } else {
      img.src = screen.src;
      img.alt = screen.alt;
    }
  }
  if (cap) cap.textContent = screen.caption;
  syncLightboxMedia();
}

function syncLightboxMedia() {
  const screen = kiwiScreens[state.activeScreenIdx] || kiwiScreens[0];
  const title = document.getElementById("lightbox-title");
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-cap");
  if (title) title.textContent = `KiwiTweaks · ${screen.label} (${state.activeScreenIdx + 1}/${kiwiScreens.length})`;
  if (img) {
    img.src = screen.src;
    img.alt = screen.alt;
  }
  if (cap) cap.textContent = screen.caption;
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
    dlEl.textContent = size ? `Installer (${size})` : "Installer";
  }
}

function renderProjects() {
  const host = document.getElementById("project-groups");
  host.replaceChildren(...projectGroups.map((group) => {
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

      const article = document.createElement("article");
      article.className = "proj-entry";

      const top = document.createElement("div");

      const head = document.createElement("div");
      head.className = "proj-head";

      const titleBtn = document.createElement("button");
      titleBtn.type = "button";
      titleBtn.className = "proj-title-btn";
      titleBtn.textContent = project.title;
      titleBtn.addEventListener("click", () => openProjectDrawer(project));

      const metaSpan = document.createElement("span");
      metaSpan.className = "proj-meta";
      metaSpan.textContent = `${ver} · ${project.language}`;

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

      if (asset && asset.asset_name) {
        const ext = asset.asset_name.includes(".")
          ? asset.asset_name.slice(asset.asset_name.lastIndexOf("."))
          : "";
        const size = formatBytes(asset.asset_size);
        const dl = document.createElement("a");
        dl.className = "u-link";
        dl.href = asset.asset_url;
        dl.target = "_blank";
        dl.rel = "noopener noreferrer";
        dl.title = `Download ${asset.asset_name}`;
        dl.textContent = size ? `Download ${ext} (${size})` : `Download ${ext}`;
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
}

function renderNotes() {
  const host = document.getElementById("notes-list");
  host.replaceChildren(...engineeringNotes.map((note) => {
    const entry = document.createElement("article");
    entry.className = "note-entry";

    const aside = document.createElement("div");
    aside.className = "note-aside";

    const h3 = document.createElement("h3");
    h3.className = "note-title";
    h3.textContent = note.title;

    const tags = document.createElement("p");
    tags.className = "note-tags";
    tags.textContent = note.tags;

    aside.append(h3, tags);

    const project = allProjects.find((p) => p.id === note.projectId);
    if (project) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "text-btn note-repo";
      btn.append(document.createTextNode(`Inspect ${project.title} `));
      const arr = document.createElement("span");
      arr.className = "arrow-shift";
      arr.textContent = "→";
      btn.append(arr);
      btn.addEventListener("click", () => openProjectDrawer(project));
      aside.append(btn);
    }

    const prose = document.createElement("div");
    prose.className = "note-prose";
    for (const para of note.paragraphs) {
      const p = document.createElement("p");
      appendRichText(p, para);
      prose.append(p);
    }

    entry.append(aside, prose);
    return entry;
  }));
}

async function loadRepos(forceRefresh) {
  const statusEl = document.getElementById("repo-status-text");
  if (forceRefresh) statusEl.textContent = "Refreshing...";

  const result = await fetchGitHubState(forceRefresh);
  state.repos = result.repos;
  renderKiwiHeaderMeta();
  renderProjects();

  if (result.rateLimited) {
    statusEl.textContent = "Rate limited (snapshot)";
    showToast("GitHub rate limit reached");
  } else if (result.source === "live" && forceRefresh) {
    statusEl.textContent = "Updated";
    showToast("Release info refreshed");
  } else {
    statusEl.textContent = "";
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
  lead.textContent = project.summary || project.blurb;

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
  const drawer = document.getElementById("detail-drawer");
  const alreadyOpen = drawer.getAttribute("data-open") === "true";
  closeLightbox(false);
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
  closeDrawer(false);
  state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  syncLightboxMedia();
  const lb = document.getElementById("lightbox");
  lb.setAttribute("data-open", "true");
  lb.setAttribute("aria-hidden", "false");
  setBackgroundInert(true);
  document.body.style.overflow = "hidden";
  document.getElementById("lightbox-close").focus();
}

function closeLightbox(restoreFocus = true) {
  const lb = document.getElementById("lightbox");
  if (lb.getAttribute("data-open") !== "true") return;
  lb.setAttribute("data-open", "false");
  lb.setAttribute("aria-hidden", "true");
  setBackgroundInert(false);
  document.body.style.overflow = "";
  if (restoreFocus) {
    state.lastFocused?.focus();
    state.lastFocused = null;
  }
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
    showToast("Email copied");
    setTimeout(() => { label.textContent = profile.email; }, 1600);
  } catch {
    window.location.href = `mailto:${profile.email}`;
  }
}

function initScrollSpy() {
  const ids = ["experience", "kiwitweaks", "projects", "notes"];
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  let ticking = false;
  const update = () => {
    ticking = false;
    const pos = window.scrollY + 110;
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

function initReadBar() {
  const bar = document.getElementById("read-bar");
  if (!bar) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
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
    { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
  );
  nodes.forEach((n) => io.observe(n));
}

function bindEvents() {
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "light" ? "dark" : "light");
  });
  document.getElementById("copy-email-btn").addEventListener("click", copyEmail);
  document.getElementById("kiwi-notes-btn").addEventListener("click", () => openProjectDrawer(kiwiTweaks));
  document.getElementById("refresh-repos").addEventListener("click", () => loadRepos(true));

  document.getElementById("drawer-close").addEventListener("click", () => closeDrawer());
  document.getElementById("drawer-backdrop").addEventListener("click", () => closeDrawer());
  document.getElementById("detail-drawer").addEventListener("keydown", (e) => trapFocus(e.currentTarget, e));

  document.getElementById("shot-zoom-btn").addEventListener("click", openLightbox);
  document.getElementById("shot-expand-btn").addEventListener("click", openLightbox);
  document.getElementById("lightbox-close").addEventListener("click", () => closeLightbox());
  document.getElementById("lightbox-prev").addEventListener("click", () => selectKiwiScreen(state.activeScreenIdx - 1, false));
  document.getElementById("lightbox-next").addEventListener("click", () => selectKiwiScreen(state.activeScreenIdx + 1, false));
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.getElementById("lightbox").addEventListener("keydown", (e) => {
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
    trapFocus(e.currentTarget, e);
  });

  window.addEventListener("resize", positionTabInk);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeLightbox();
    }
  });
}

init();
