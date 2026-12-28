import { fallbackRepositories, profile } from "./data.js?v=25";

const CACHE_KEY = `gh_repos_${profile.githubUsername}_v25`;
const HIDDEN_REPOS = new Set([
  profile.githubUsername.toLowerCase(),
  `${profile.githubUsername.toLowerCase()}.github.io`
]);

let snapshotRepos = null;
let snapshotDate = null;
let lastGoodRepos = null;
let inflight = null;

export async function fetchGitHubState(forceRefresh = false) {
  if (!snapshotRepos) {
    const snap = await loadSnapshot();
    if (snap) {
      snapshotRepos = snap.repos;
      snapshotDate = snap.generatedAt;
    }
  }

  if (!forceRefresh) {
    const cached = readCache();
    const snapTs = snapshotDate ? Date.parse(snapshotDate) : 0;
    if (cached && Array.isArray(cached.repos) && cached.repos.length > 0 && cached.fetchedAt >= snapTs) {
      lastGoodRepos = mergeWithBase(cached.repos, snapshotRepos || fallbackRepositories);
      return { repos: lastGoodRepos, generatedAt: cached.fetchedAt, source: "cache" };
    }
    const base = snapshotRepos || fallbackRepositories;
    lastGoodRepos = base;
    return { repos: base, generatedAt: snapshotDate, source: snapshotRepos ? "snapshot" : "fallback" };
  }

  if (inflight) return inflight;
  inflight = runLiveRefresh();
  try {
    return await inflight;
  } finally {
    inflight = null;
  }
}

async function loadSnapshot() {
  try {
    const resp = await fetch("./src/github-snapshot.json", { cache: "no-cache" });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!data || !Array.isArray(data.repos) || data.repos.length === 0) return null;
    return {
      repos: data.repos.map((r) => normalizeRepo(r, fallbackRepositories)),
      generatedAt: data.generated_at || null
    };
  } catch {
    return null;
  }
}

async function fetchLatestRelease(owner, repoName) {
  const resp = await fetch(
    `https://api.github.com/repos/${owner}/${repoName}/releases/latest`,
    { headers: { Accept: "application/vnd.github+json" } }
  );
  if (resp.status === 404) return { release: null, rateLimited: false };
  if (resp.status === 403 || resp.status === 429) return { release: undefined, rateLimited: true };
  if (!resp.ok) return { release: undefined, rateLimited: false };

  const rel = await resp.json();
  const assets = Array.isArray(rel.assets) ? rel.assets : [];
  const primary = assets.find((a) => /\.(exe|jar|pyz|msi|zip)$/i.test(String(a.name || ""))) || assets[0] || null;
  return {
    release: {
      tag: rel.tag_name || null,
      url: rel.html_url || null,
      asset_name: primary?.name || null,
      asset_url: primary?.browser_download_url || null,
      asset_size: primary?.size || 0
    },
    rateLimited: false
  };
}

async function runLiveRefresh() {
  const base = lastGoodRepos || snapshotRepos || fallbackRepositories;
  try {
    const resp = await fetch(
      `https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=100`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (resp.status === 403 || resp.status === 429) {
      return { repos: base, generatedAt: snapshotDate, source: "snapshot", rateLimited: true };
    }
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

    const rawRepos = await resp.json();
    if (!Array.isArray(rawRepos) || rawRepos.length === 0) {
      return { repos: base, generatedAt: snapshotDate, source: "snapshot" };
    }

    const filtered = rawRepos
      .filter((r) => !r.fork && !HIDDEN_REPOS.has(String(r.name || "").toLowerCase()))
      .map((r) => normalizeRepo(r, base));

    const tracked = new Set(fallbackRepositories.map((r) => r.name.toLowerCase()));
    let rateLimited = false;

    const enriched = await Promise.all(
      filtered.map(async (repo) => {
        if (!tracked.has(repo.name.toLowerCase())) return repo;
        try {
          const res = await fetchLatestRelease(profile.githubUsername, repo.name);
          if (res.rateLimited) {
            rateLimited = true;
            return repo;
          }
          if (res.release !== undefined) {
            return { ...repo, latest_release: res.release };
          }
        } catch {}
        return repo;
      })
    );

    const merged = mergeWithBase(enriched, base);
    lastGoodRepos = merged;
    writeCache({ repos: merged, fetchedAt: Date.now() });
    return { repos: merged, generatedAt: Date.now(), source: "live", rateLimited };
  } catch {
    return { repos: base, generatedAt: snapshotDate, source: "snapshot", offline: true };
  }
}

function mergeWithBase(incoming, base) {
  const baseMap = new Map((base || []).map((r) => [r.name.toLowerCase(), r]));
  return incoming.map((repo) => {
    const prev = baseMap.get(repo.name.toLowerCase());
    if (!prev) return repo;
    return {
      ...prev,
      ...repo,
      latest_release: repo.latest_release !== undefined ? (repo.latest_release || prev.latest_release || null) : (prev.latest_release || null),
      ci: repo.ci || prev.ci || null
    };
  });
}

function normalizeRepo(repo, baseList) {
  const key = String(repo.name || "").toLowerCase();
  const fallback = (baseList || fallbackRepositories).find((f) => f.name.toLowerCase() === key);
  return {
    name: repo.name,
    full_name: repo.full_name || `${profile.githubUsername}/${repo.name}`,
    html_url: repo.html_url || `https://github.com/${profile.githubUsername}/${repo.name}`,
    language: repo.language || fallback?.language || "Other",
    pushed_at: repo.pushed_at || repo.updated_at || fallback?.pushed_at || null,
    latest_release: repo.latest_release || fallback?.latest_release || null,
    ci: repo.ci !== undefined ? repo.ci : (fallback?.ci || null)
  };
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.repos)) return null;
    if (Date.now() - parsed.fetchedAt > 30 * 60 * 1000) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(payload) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {}
}
