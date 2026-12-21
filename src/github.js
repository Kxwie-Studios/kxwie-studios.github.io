import { fallbackRepositories, profile } from "./data.js";

const CACHE_KEY = `gh_repos_${profile.githubUsername}_v3`;
const CACHE_TTL_MS = 10 * 60 * 1000;
const HIDDEN_REPOS = new Set([
  profile.githubUsername.toLowerCase(),
  `${profile.githubUsername.toLowerCase()}.github.io`
]);

let inflight = null;

export async function fetchGitHubState(forceRefresh = false) {
  if (!forceRefresh) {
    const cached = readCache();
    if (cached) {
      return { ...cached, source: "cache" };
    }
    if (inflight) {
      return inflight;
    }
  }

  inflight = runFetch();
  try {
    return await inflight;
  } finally {
    inflight = null;
  }
}

async function runFetch() {
  try {
    const headers = { Accept: "application/vnd.github+json" };
    const [userResp, reposResp] = await Promise.all([
      fetch(`https://api.github.com/users/${profile.githubUsername}`, { headers }),
      fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=100`, { headers })
    ]);

    if (!userResp.ok || !reposResp.ok) {
      throw new Error(`GitHub API HTTP ${reposResp.status}`);
    }

    const user = await userResp.json();
    const rawRepos = await reposResp.json();
    const repos = Array.isArray(rawRepos)
      ? rawRepos
          .filter((r) => !r.fork && !HIDDEN_REPOS.has(String(r.name || "").toLowerCase()))
          .map(normalizeRepo)
      : fallbackRepositories;

    const payload = {
      user: {
        login: user.login || profile.githubUsername,
        publicRepos: repos.length,
        followers: typeof user.followers === "number" ? user.followers : 0
      },
      repos: repos.length > 0 ? repos : fallbackRepositories,
      fetchedAt: Date.now()
    };

    writeCache(payload);
    return { ...payload, source: "live" };
  } catch {
    return {
      user: {
        login: profile.githubUsername,
        publicRepos: fallbackRepositories.length,
        followers: 0
      },
      repos: fallbackRepositories,
      fetchedAt: Date.now(),
      source: "fallback"
    };
  }
}

function normalizeRepo(repo) {
  const fallback = fallbackRepositories.find((f) => f.name.toLowerCase() === repo.name.toLowerCase());
  return {
    name: repo.name,
    full_name: repo.full_name,
    html_url: repo.html_url,
    description: repo.description || fallback?.description || "Repository maintained under Kxwie-Studios.",
    language: repo.language || fallback?.language || "Other",
    stargazers_count: repo.stargazers_count ?? 0,
    forks_count: repo.forks_count ?? 0,
    pushed_at: repo.pushed_at || repo.updated_at || null,
    topics: Array.isArray(repo.topics) ? repo.topics : []
  };
}

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() - parsed.fetchedAt > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(payload) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
  }
}
