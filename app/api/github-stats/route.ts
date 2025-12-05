import { NextRequest, NextResponse } from "next/server";
import {
  getUserInfo,
  getUserRepos,
  getUserContributions,
  getRepoPullRequests,
  getRepoIssues,
  getRepoStars,
} from "@/lib/github-api";
import { GitHubStats, GitHubStatsResponse } from "@/lib/types";
import { statsCache } from "@/lib/cache";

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

  // Check cache first (but we still need to get user info for display)
  const cachedStats = statsCache.get(username, year);
  if (cachedStats && cachedStats.user) {
    return NextResponse.json<GitHubStatsResponse>({
      success: true,
      data: cachedStats,
    });
  }

  try {
    // Get user information
    const userInfo = await getUserInfo(username);
    if (!userInfo) {
      return NextResponse.json<GitHubStatsResponse>(
        {
          success: false,
          error: `User ${username} not found`,
        },
        { status: 404 }
      );
    }

    // Get contributions using GraphQL API (more accurate and efficient)
    const contributions = await getUserContributions(username, year);

    // Get all repositories for the user (needed for PRs, Issues, Stars)
    const repos = await getUserRepos(username);

    if (repos.length === 0) {
      return NextResponse.json<GitHubStatsResponse>({
        success: true,
        data: {
          contributions: 0,
          pullRequests: 0,
          issues: 0,
          stars: 0,
          user: userInfo,
        },
      });
    }

    // Filter repositories to match GitHub contribution graph rules:
    // - Only count repositories owned by the user (exclude forks unless owned by user)
    // - GitHub contribution graph doesn't count forks unless you own them
    const ownedRepos = repos.filter((repo) => {
      // Only count repos where owner matches username (case-insensitive)
      return repo.owner.login.toLowerCase() === username.toLowerCase();
    });

    // Fetch statistics for all owned repositories in parallel
    const statsPromises = ownedRepos.map(async (repo) => {
      const [prs, issues, stars] = await Promise.all([
        getRepoPullRequests(repo.owner.login, repo.name, year).catch(() => []),
        getRepoIssues(repo.owner.login, repo.name, year).catch(() => []),
        getRepoStars(repo.owner.login, repo.name, year).catch(() => []),
      ]);

      return {
        prs: prs.length,
        issues: issues.length,
        stars: stars.length,
      };
    });

    const repoStats = await Promise.all(statsPromises);

    // Aggregate statistics
    const stats: GitHubStats = {
      contributions,
      pullRequests: repoStats.reduce((sum, stat) => sum + stat.prs, 0),
      issues: repoStats.reduce((sum, stat) => sum + stat.issues, 0),
      stars: repoStats.reduce((sum, stat) => sum + stat.stars, 0),
      user: userInfo,
    };

    // Cache the results
    statsCache.set(username, year, stats);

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

