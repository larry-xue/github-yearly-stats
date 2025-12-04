import { NextRequest, NextResponse } from "next/server";
import {
  getUserRepos,
  getRepoCommits,
  getRepoPullRequests,
  getRepoIssues,
} from "@/lib/github-api";
import { GitHubStats, GitHubStatsResponse } from "@/lib/types";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const username = searchParams.get("username");
  const yearParam = searchParams.get("year");

  if (!username) {
    return NextResponse.json<GitHubStatsResponse>(
      {
        success: false,
        error: "Username cannot be empty",
      },
      { status: 400 }
    );
  }

  if (!yearParam) {
    return NextResponse.json<GitHubStatsResponse>(
      {
        success: false,
        error: "Year cannot be empty",
      },
      { status: 400 }
    );
  }

  const year = parseInt(yearParam, 10);
  if (isNaN(year) || year < 2008 || year > new Date().getFullYear() + 1) {
    return NextResponse.json<GitHubStatsResponse>(
      {
        success: false,
        error: "Invalid year format",
      },
      { status: 400 }
    );
  }

  try {
    // Get all repositories for the user
    const repos = await getUserRepos(username);

    if (repos.length === 0) {
      return NextResponse.json<GitHubStatsResponse>({
        success: true,
        data: {
          commits: 0,
          pullRequests: 0,
          issues: 0,
          stars: 0,
        },
      });
    }

    // Calculate total stars across all repositories (current state)
    const totalStars = repos.reduce(
      (sum, repo) => sum + repo.stargazers_count,
      0
    );

    // Fetch statistics for all repositories in parallel
    const statsPromises = repos.map(async (repo) => {
      const [commits, prs, issues] = await Promise.all([
        getRepoCommits(repo.owner.login, repo.name, year).catch(() => []),
        getRepoPullRequests(repo.owner.login, repo.name, year).catch(() => []),
        getRepoIssues(repo.owner.login, repo.name, year).catch(() => []),
      ]);

      return {
        commits: commits.length,
        prs: prs.length,
        issues: issues.length,
      };
    });

    const repoStats = await Promise.all(statsPromises);

    // Aggregate statistics
    const stats: GitHubStats = {
      commits: repoStats.reduce((sum, stat) => sum + stat.commits, 0),
      pullRequests: repoStats.reduce((sum, stat) => sum + stat.prs, 0),
      issues: repoStats.reduce((sum, stat) => sum + stat.issues, 0),
      stars: totalStars,
    };

    return NextResponse.json<GitHubStatsResponse>({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error("Failed to fetch GitHub statistics:", error);
    return NextResponse.json<GitHubStatsResponse>(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to fetch statistics, please try again later",
      },
      { status: 500 }
    );
  }
}

