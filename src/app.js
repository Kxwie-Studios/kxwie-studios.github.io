import {
  allProjects,
  experience,
  kiwiScreens,
  kiwiTweaks,
  profile,
  projectGroups
} from "./data.js?v=27";
import { fetchGitHubState } from "./github.js?v=27";

const LANDMARK_IDS = ["site-header", "main-content", "site-footer"];

const INLINE_SYMBOL_RE = /(@Mixin|mods\.toml|quilt\.mod\.json|CheckClassAdapter|KiwiNativeLoader|JNI_OnUnload|kn_unit_\*\.c|kn_rt_key|kn_flow_mask|kn_ptr_load(?:\/cas\/swap)?|kn_compact_frame|\$kn_cd_\*|\$kn_id_\*|-Xcheck:jni|#\[kiwi_obf(?:\(heavy\))?\]|#?!\[forbid\(unsafe_code\)\]|#!\[forbid\(unsafe_code\)\]|obf_(?:str|bytes|wstr|cstr)!|LdrLockLoaderLock|LdrAddRefDll|LdrUnloadDll|LDRP_PROCESS_ATTACH_CALLED|KUSER_SHARED_DATA|NCryptOpenStorageProvider|SRSetRestorePointW|RtlAllocateHeap|FindWindowA|VirtualLock|VirtualQueryEx|VirtualProtect|VirtualAlloc|QueryWorkingSetEx|AllocationBase|DynamicValueRelocTable|IMAGE_TLS_DIRECTORY64|InternalLinkage|LoopInfo|PAGE_GUARD|DEBUG_ONLY_THIS_PROCESS|DIR_BASERELOC|DIR_IMPORT|DIR_TLS|\.kiwiiat|\.kiwip0|\.kiwip1|\.kiwipd|\.kiwipr|\.dynsym|\.data\.rel\.ro|KIWIPK01|X-Kiwi-Dump-Token|fothk|lsass\.exe|csrss\.exe|smss\.exe|wininit\.exe|services\.exe|VS_VERSION_INFO|RT_MANIFEST|RT_ICON|RT_VERSION|KIWI_VM_BUILD_SECRET|KIWI_VM_REQUIRE_SECRET=1|KIWI_LLVM_SEED|KIWI_LLVM_REPORT|derive_release_key|seal_release_digest|kiwi-engine|\/api\/search|X-PE-Lens-Token|pe\.entry_point|-fpass-plugin=|-Z llvm-plugins=|-passes=kiwi-obf|llvm\.global_ctors|indirectbr|blockaddress|SwitchInst|kiwi-icall|kiwi-gep|kiwi-cmp|kiwi_obf(?::&lt;passes&gt;|:<passes>)?|kiwi_noobf|thread_local!|api-ms-win-\*|cmpxchg|mock_tools|max_turns|llm_judge|max_cost_usd|\{\{var\}\}|0xC0000005|user32\.dll|ntdll|jrt:\/|--preset=strong|--verify|--retrace|--mapOut|--seed|--cache|--html|--yara|--level hc|--github-summary|--release|--encrypt|Err\(Tampered\)|ConstantDynamic|invokedynamic|jclass|jmethodID|DR0-DR3|DR7|\bunsafe\b|\.(?:exe|dll|sys|jar|pyz|so|dylib|jsonl)\b)/g;

const state = {
  repos: [],
  activeScreenIdx: 0,
  activeProjectId: null,
  lightboxMode: "kiwi",
  lightboxSingle: null,
  lightboxReturnDrawer: false,
  lastFocused: null,
  toastTimer: null
};

function init() {
  document.getElementById("year").textContent = String(new Date().getFullYear());
  renderExperience();
  renderKiwiShotTabs();
  renderKiwiShot(false);
  renderProjects();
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
  if (meta) meta.setAttribute("content", theme === "light" ? "#f4f6f9" : "#0b0d11");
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
  } else if (result.offline) {
    statusEl.textContent = "Offline (snapshot)";
    showToast("Could not reach GitHub; showing snapshot");
  } else if (result.source === "live" && forceRefresh) {
    statusEl.textContent = "Updated";
    showToast("Releases refreshed");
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

function stepDrawerProject(delta) {
  if (!state.activeProjectId) return;
  const idx = allProjects.findIndex((p) => p.id === state.activeProjectId);
  if (idx < 0) return;
  const target = allProjects[(idx + delta + allProjects.length) % allProjects.length];
  openProjectDrawer(target, true);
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
  state.lightboxMode = "kiwi";
  state.lightboxSingle = null;
  state.lightboxReturnDrawer = false;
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

function openSingleLightbox(media, returnToDrawer = false) {
  state.lightboxMode = "single";
  state.lightboxSingle = media;
  state.lightboxReturnDrawer = returnToDrawer;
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
  const ids = ["experience", "kiwitweaks", "projects"];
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

  window.addEventListener("resize", positionTabInk);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (document.getElementById("lightbox").getAttribute("data-open") === "true") {
        closeLightbox();
      } else {
        closeDrawer();
      }
    }
  });
}

init();
