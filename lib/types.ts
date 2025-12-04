export interface GitHubStats {
  commits: number;
  pullRequests: number;
  issues: number;
  stars: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  stargazers_count: number;
  owner: {
    login: string;
  };
}

export interface GitHubCommit {
  sha: string;
  commit: {
    author: {
      date: string;
    };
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

