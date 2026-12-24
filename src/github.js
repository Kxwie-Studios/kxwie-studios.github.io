import { fallbackRepositories, profile } from "./data.js?v=11";

const CACHE_KEY = `gh_repos_${profile.githubUsername}_v11`;
const ETAG_KEY = `gh_etag_${profile.githubUsername}_v11`;
const HIDDEN_REPOS = new Set([
  profile.githubUsername.toLowerCase(),
  `${profile.githubUsername.toLowerCase()}.github.io`
]);

let snapshotRepos = null;
let lastGoodRepos = null;
let inflight = null;

export async function fetchGitHubState(forceRefresh = false) {
  if (!snapshotRepos) {
    snapshotRepos = await loadSnapshot();
  }

  if (!forceRefresh) {
    const cached = readCache();
    if (cached && Array.isArray(cached.repos) && cached.repos.length > 0) {
      lastGoodRepos = mergeWithBase(cached.repos, snapshotRepos || fallbackRepositories);
      return {
        repos: lastGoodRepos,
        generatedAt: cached.fetchedAt,
        source: "cache"
      };
    }
    const base = snapshotRepos || fallbackRepositories;
    lastGoodRepos = base;
    return {
      repos: base,
      generatedAt: snapshotRepos ? snapshotRepos._generatedAt || null : null,
      source: snapshotRepos ? "snapshot" : "fallback"
    };
  }

  if (inflight) {
    return inflight;
  }

  inflight = runLiveRefresh();
  try {
    return await inflight;
  } finally {
    inflight = null;
  }
}

async function loadSnapshot() {
  try {
    const resp = await fetch("./src/github-snapshot.json?v=11", { cache: "no-cache" });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!data || !Array.isArray(data.repos) || data.repos.length === 0) return null;
    const list = data.repos.map((r) => normalizeRepo(r, fallbackRepositories));
    list._generatedAt = data.generated_at || null;
    return list;
  } catch {
    return null;
  }
}

async function runLiveRefresh() {
  const base = lastGoodRepos || snapshotRepos || fallbackRepositories;
  try {
    const headers = { Accept: "application/vnd.github+json" };
    const prevEtag = readEtag();
    if (prevEtag) {
      headers["If-None-Match"] = prevEtag;
    }

    const resp = await fetch(
      `https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=100`,
      { headers }
    );

    if (resp.status === 304) {
      return {
        repos: base,
        generatedAt: Date.now(),
        source: "live"
      };
    }

    if (!resp.ok) {
      throw new Error(`GitHub API HTTP ${resp.status}`);
    }

    const nextEtag = resp.headers.get("ETag");
    if (nextEtag) {
      writeEtag(nextEtag);
    }

    const rawRepos = await resp.json();
    if (!Array.isArray(rawRepos) || rawRepos.length === 0) {
      return { repos: base, generatedAt: Date.now(), source: "snapshot" };
    }

    const filtered = rawRepos
      .filter((r) => !r.fork && !HIDDEN_REPOS.has(String(r.name || "").toLowerCase()))
      .map((r) => normalizeRepo(r, base));

    const merged = mergeWithBase(filtered, base);
    lastGoodRepos = merged;
    writeCache({ repos: merged, fetchedAt: Date.now() });

    return {
      repos: merged,
      generatedAt: Date.now(),
      source: "live"
    };
  } catch {
    return {
      repos: base,
      generatedAt: null,
      source: snapshotRepos ? "snapshot" : "fallback",
      rateLimited: true
    };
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
      description: repo.description || prev.description || "",
      latest_release: repo.latest_release || prev.latest_release || null,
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
    description: repo.description || fallback?.description || "",
    language: repo.language || fallback?.language || "Other",
    stargazers_count: repo.stargazers_count ?? fallback?.stargazers_count ?? 0,
    pushed_at: repo.pushed_at || repo.updated_at || fallback?.pushed_at || null,
    topics: Array.isArray(repo.topics) ? repo.topics : (fallback?.topics || []),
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

function readEtag() {
  try {
    return localStorage.getItem(ETAG_KEY);
  } catch {
    return null;
  }
}

function writeEtag(etag) {
  try {
    localStorage.setItem(ETAG_KEY, etag);
  } catch {}
}
