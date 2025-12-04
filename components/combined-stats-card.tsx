"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { GitCommit, GitPullRequest, MessageSquare, Star } from "lucide-react";
import { GitHubStats } from "@/lib/types";

interface CombinedStatsCardProps {
  stats: GitHubStats;
  year: string;
  username: string;
}

export function CombinedStatsCard({ stats, year, username }: CombinedStatsCardProps) {
  const user = stats.user;

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-4">
          {user?.avatar_url && (
            <div className="relative h-16 w-16 overflow-hidden rounded-full border-2">
              <img
                src={user.avatar_url}
                alt={user.name || username}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold">
              {user?.name || username}
            </h2>
            <p className="text-muted-foreground">@{username}</p>
            {user?.bio && (
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                {user.bio}
              </p>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="flex flex-col items-center gap-2 rounded-lg border p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <GitCommit className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.commits.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Commits</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-lg border p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <GitPullRequest className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.pullRequests.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Pull Requests</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-lg border p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <MessageSquare className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.issues.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Issues</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-lg border p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <Star className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.stars.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Stars</p>
            </div>
          </div>
        </div>
        <div className="mt-4 text-center text-sm text-muted-foreground">
          GitHub Stats for {year}
        </div>
      </CardContent>
    </Card>
  );
}

