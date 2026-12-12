import { FLAGSHIP_SYSTEMS, PROFILE, type SystemId } from "@/data/portfolio";

export interface GitHubRepoSummary {
  name: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  updatedAt: string;
  topics: string[];
}

export interface GitHubSyncResult {
  source: "live" | "fallback";
  profileUrl: string;
  repos: GitHubRepoSummary[];
  matchedBySystem: Record<SystemId, GitHubRepoSummary | null>;
}

interface RawGitHubRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  updated_at: string;
  fork: boolean;
  topics?: string[];
}

const FALLBACK_REPOS: GitHubRepoSummary[] = FLAGSHIP_SYSTEMS.map((sys) => ({
  name: sys.shortTitle,
  htmlUrl: sys.fallbackRepoUrl,
  description: sys.summary,
  language: sys.stack[0] ?? "Python",
  updatedAt: "",
  topics: [...sys.stack],
}));

function matchReposToSystems(
  repos: GitHubRepoSummary[]
): Record<SystemId, GitHubRepoSummary | null> {
  const result = {} as Record<SystemId, GitHubRepoSummary | null>;

  for (const sys of FLAGSHIP_SYSTEMS) {
    const match =
      repos.find((repo) => {
        const haystack = `${repo.name} ${repo.description ?? ""} ${repo.topics.join(" ")}`.toLowerCase();
        return sys.repoKeywords.some((kw) => haystack.includes(kw.toLowerCase()));
      }) ?? null;

    result[sys.id] = match;
  }

  return result;
}

export async function getGitHubPortfolioSync(): Promise<GitHubSyncResult> {
  const endpoint = `https://api.github.com/users/${PROFILE.githubHandle}/repos?sort=updated&per_page=100`;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "wassim-moussaif-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(endpoint, {
      headers,
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`);
    }

    const rawRepos = (await response.json()) as RawGitHubRepo[];
    const repos: GitHubRepoSummary[] = rawRepos
      .filter((repo) => !repo.fork)
      .map((repo) => ({
        name: repo.name,
        htmlUrl: repo.html_url,
        description: repo.description,
        language: repo.language,
        updatedAt: repo.updated_at,
        topics: Array.isArray(repo.topics) ? repo.topics : [],
      }));

    return {
      source: "live",
      profileUrl: PROFILE.githubUrl,
      repos,
      matchedBySystem: matchReposToSystems(repos),
    };
  } catch {
    return {
      source: "fallback",
      profileUrl: PROFILE.githubUrl,
      repos: FALLBACK_REPOS,
      matchedBySystem: {
        docvision: null,
        "oct-classification": null,
        "seo-intelligence": null,
        "multimodal-podcast": null,
      },
    };
  }
}
