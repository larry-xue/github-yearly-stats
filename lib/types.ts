export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
}

export interface GitHubStats {
  contributions: number;
  pullRequests: number;
  issues: number;
  stars: number;
  user?: GitHubUser;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  stargazers_count: number;
  owner: {
    login: string;
  };
  fork: boolean;
  default_branch: string;
}

export interface GitHubCommit {
  sha: string;
  commit: {
    author: {
      date: string;
      name?: string;
      email?: string;
    };
  };
  author?: {
    login: string;
  };
}

export interface GitHubPullRequest {
  id: number;
  number: number;
  created_at: string;
  merged_at: string | null;
}

export interface GitHubIssue {
  id: number;
  number: number;
  created_at: string;
  pull_request?: {
    url: string;
  };
}

export interface GitHubStar {
  starred_at: string;
  user: {
    login: string;
  };
}

export interface GitHubStatsResponse {
  success: boolean;
  data?: GitHubStats;
  error?: string;
}

