import {
  GitHubRepo,
  GitHubCommit,
  GitHubPullRequest,
  GitHubIssue,
  GitHubStar,
  GitHubUser,
} from "./types";

const GITHUB_API_BASE = "https://api.github.com";
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

// Create request headers with authentication
function getHeaders() {
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
  };
  if (GITHUB_TOKEN) {
    headers.Authorization = `token ${GITHUB_TOKEN}`;
  }
  return headers;
}

// Get user information
export async function getUserInfo(username: string): Promise<GitHubUser | null> {
  try {
    const url = `${GITHUB_API_BASE}/users/${username}`;
    const response = await fetch(url, { headers: getHeaders() });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      return null;
    }

    const data = await response.json();
    return {
      login: data.login,
      name: data.name,
      avatar_url: data.avatar_url,
      bio: data.bio,
    };
  } catch {
    return null;
  }
}

// Get all public repositories for a user
export async function getUserRepos(username: string): Promise<GitHubRepo[]> {
  const repos: GitHubRepo[] = [];
  let page = 1;
  const perPage = 100;

  while (true) {
    const url = `${GITHUB_API_BASE}/users/${username}/repos?page=${page}&per_page=${perPage}&sort=updated`;
    const response = await fetch(url, { headers: getHeaders() });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`User ${username} not found`);
      }
      if (response.status === 403) {
        throw new Error("GitHub API rate limit exceeded. Please try again later or configure GITHUB_TOKEN");
      }
      throw new Error(`Failed to fetch repository list: ${response.statusText}`);
    }

    const data: GitHubRepo[] = await response.json();
    if (data.length === 0) break;

    repos.push(...data);
    page++;

    // If returned data is less than perPage, it's the last page
    if (data.length < perPage) break;
  }

  return repos;
}

// Get commits for a repository in a specific year, filtered by author
// This matches GitHub's contribution graph rules:
// - Only commits on default branch
// - Only commits authored by the user
export async function getRepoCommits(
  owner: string,
  repo: string,
  year: number,
  author?: string,
  defaultBranch?: string
): Promise<GitHubCommit[]> {
  const commits: GitHubCommit[] = [];
  let page = 1;
  const perPage = 100;
  const since = `${year}-01-01T00:00:00Z`;
  const until = `${year + 1}-01-01T00:00:00Z`;

  // Use default branch if provided, otherwise use 'main' or 'master'
  const branch = defaultBranch || "main";

  // Build URL with author filter and default branch
  // GitHub contribution graph only counts commits on default branch
  let url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/commits?sha=${branch}&since=${since}&until=${until}&page=${page}&per_page=${perPage}`;
  if (author) {
    url += `&author=${encodeURIComponent(author)}`;
  }

  while (true) {
    const response = await fetch(url, { headers: getHeaders() });

    if (!response.ok) {
      // If 409 error (empty repository), return empty array
      if (response.status === 409) {
        return [];
      }
      // If branch doesn't exist, try master as fallback
      if (response.status === 404 && branch === "main") {
        const fallbackUrl = `${GITHUB_API_BASE}/repos/${owner}/${repo}/commits?sha=master&since=${since}&until=${until}&page=${page}&per_page=${perPage}${author ? `&author=${encodeURIComponent(author)}` : ""}`;
        const fallbackResponse = await fetch(fallbackUrl, { headers: getHeaders() });
        if (fallbackResponse.ok) {
          const fallbackData: GitHubCommit[] = await fallbackResponse.json();
          if (fallbackData.length === 0) break;
          
          const filteredCommits = author
            ? fallbackData.filter((commit) => {
                const authorLogin = commit.author?.login?.toLowerCase();
                const authorLower = author.toLowerCase();
                return authorLogin === authorLower;
              })
            : fallbackData;
          
          commits.push(...filteredCommits);
          page++;
          if (fallbackData.length < perPage) break;
          url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/commits?sha=master&since=${since}&until=${until}&page=${page}&per_page=${perPage}${author ? `&author=${encodeURIComponent(author)}` : ""}`;
          continue;
        }
      }
      if (response.status === 403) {
        throw new Error("GitHub API rate limit exceeded. Please try again later or configure GITHUB_TOKEN");
      }
      // Return empty array for other errors to avoid affecting overall statistics
      console.warn(`Failed to fetch commits for ${owner}/${repo}: ${response.statusText}`);
      return [];
    }

    const data: GitHubCommit[] = await response.json();
    if (data.length === 0) break;

    // Filter commits by author - GitHub contribution graph only counts commits where author.login matches
    // This is more strict than before to match GitHub's behavior
    const filteredCommits = author
      ? data.filter((commit) => {
          // GitHub contribution graph only counts commits where author.login matches exactly
          const authorLogin = commit.author?.login?.toLowerCase();
          const authorLower = author.toLowerCase();
          return authorLogin === authorLower;
        })
      : data;

    commits.push(...filteredCommits);
    page++;

    if (data.length < perPage) break;

    // Update URL for next page
    url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/commits?sha=${branch}&since=${since}&until=${until}&page=${page}&per_page=${perPage}`;
    if (author) {
      url += `&author=${encodeURIComponent(author)}`;
    }
  }

  return commits;
}

// Get pull requests for a repository in a specific year
export async function getRepoPullRequests(
  owner: string,
  repo: string,
  year: number
): Promise<GitHubPullRequest[]> {
  const prs: GitHubPullRequest[] = [];
  let page = 1;
  const perPage = 100;
  const since = `${year}-01-01T00:00:00Z`;

  while (true) {
    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/pulls?state=all&since=${since}&page=${page}&per_page=${perPage}`;
    const response = await fetch(url, { headers: getHeaders() });

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error("GitHub API rate limit exceeded. Please try again later or configure GITHUB_TOKEN");
      }
      console.warn(`Failed to fetch pull requests for ${owner}/${repo}: ${response.statusText}`);
      return [];
    }

    const data: GitHubPullRequest[] = await response.json();
    if (data.length === 0) break;

    // Filter PRs for the specified year
    const yearPRs = data.filter((pr) => {
      const createdAt = new Date(pr.created_at);
      return createdAt.getFullYear() === year;
    });

    prs.push(...yearPRs);
    page++;

    if (data.length < perPage) break;
  }

  return prs;
}

// Get issues for a repository in a specific year (excluding PRs)
export async function getRepoIssues(
  owner: string,
  repo: string,
  year: number
): Promise<GitHubIssue[]> {
  const issues: GitHubIssue[] = [];
  let page = 1;
  const perPage = 100;
  const since = `${year}-01-01T00:00:00Z`;

  while (true) {
    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/issues?state=all&since=${since}&page=${page}&per_page=${perPage}`;
    const response = await fetch(url, { headers: getHeaders() });

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error("GitHub API rate limit exceeded. Please try again later or configure GITHUB_TOKEN");
      }
      console.warn(`Failed to fetch issues for ${owner}/${repo}: ${response.statusText}`);
      return [];
    }

    const data: GitHubIssue[] = await response.json();
    if (data.length === 0) break;

    // Filter issues for the specified year (excluding PRs)
    const yearIssues = data.filter((item) => {
      const createdAt = new Date(item.created_at);
      return (
        createdAt.getFullYear() === year && !item.pull_request // Exclude PRs
      );
    });

    issues.push(...yearIssues);
    page++;

    if (data.length < perPage) break;
  }

  return issues;
}

// Get stars for a repository in a specific year
export async function getRepoStars(
  owner: string,
  repo: string,
  year: number
): Promise<GitHubStar[]> {
  const stars: GitHubStar[] = [];
  let page = 1;
  const perPage = 100;
  const yearStart = `${year}-01-01T00:00:00Z`;
  const yearEnd = `${year + 1}-01-01T00:00:00Z`;

  // Use special Accept header to get starred_at timestamp
  const headers = {
    ...getHeaders(),
    Accept: "application/vnd.github.v3.star+json",
  };

  while (true) {
    const url = `${GITHUB_API_BASE}/repos/${owner}/${repo}/stargazers?page=${page}&per_page=${perPage}`;
    const response = await fetch(url, { headers });

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error("GitHub API rate limit exceeded. Please try again later or configure GITHUB_TOKEN");
      }
      if (response.status === 404) {
        // Repository might not exist or be private
        return [];
      }
      console.warn(`Failed to fetch stars for ${owner}/${repo}: ${response.statusText}`);
      return [];
    }

    const data: GitHubStar[] = await response.json();
    if (data.length === 0) break;

    // GitHub returns stars in reverse chronological order (newest first)
    // Check if we've gone past the target year
    const firstStarDate = new Date(data[0].starred_at);
    const lastStarDate = new Date(data[data.length - 1].starred_at);

    // If the first star is before the year start, all subsequent stars will be too
    if (firstStarDate < new Date(yearStart)) {
      break;
    }

    // Filter stars for the specified year
    const yearStars = data.filter((star) => {
      const starredAt = new Date(star.starred_at);
      return starredAt >= new Date(yearStart) && starredAt < new Date(yearEnd);
    });

    stars.push(...yearStars);

    // If the last star in this page is before the year start, we can stop
    if (lastStarDate < new Date(yearStart)) {
      break;
    }

    page++;

    if (data.length < perPage) break;
  }

  return stars;
}

