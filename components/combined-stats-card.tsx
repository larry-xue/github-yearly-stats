"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { GitCommit, GitPullRequest, MessageSquare, Star } from "lucide-react";
import { GitHubStats } from "@/lib/types";
import { useCurrentTheme } from "@/lib/use-current-theme";

interface CombinedStatsCardProps {
  stats: GitHubStats;
  year: string;
  username: string;
}

export function CombinedStatsCard({ stats, year, username }: CombinedStatsCardProps) {
  const user = stats.user;
  const { theme, isDark, mounted } = useCurrentTheme();

  // Get gradient colors based on current theme
  const gradientColors = mounted
    ? (isDark ? theme.gradients.dark : theme.gradients.light)
    : ["oklch(0.98 0.002 50)", "oklch(0.95 0.003 55)", "oklch(0.92 0.004 60)"];

  // Create a more dynamic gradient with multiple stops
  const gradientStyle = {
    background: `linear-gradient(135deg, 
      ${gradientColors[0]} 0%, 
      ${gradientColors[1]} 35%, 
      ${gradientColors[2]} 70%, 
      ${gradientColors[1]} 100%
    )`,
    backgroundSize: "200% 200%",
    animation: "gradient-shift 15s ease infinite",
  };

  return (
    <Card className="w-full relative overflow-hidden" style={gradientStyle}>
      {/* Noise texture overlay for rough texture effect */}
      <div
        className="absolute inset-0 opacity-[0.12] dark:opacity-[0.15] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "120px 120px",
          backgroundRepeat: "repeat",
        }}
      />
      {/* Paper texture layer - crosshatch pattern */}
      <div
        className="absolute inset-0 opacity-[0.08] dark:opacity-[0.1] pointer-events-none mix-blend-multiply dark:mix-blend-screen"
        style={{
          background: `
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 2px,
              ${isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)"} 2px,
              ${isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)"} 4px
            ),
            repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 2px,
              ${isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.03)"} 2px,
              ${isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.03)"} 4px
            )
          `,
        }}
      />
      {/* Grain texture for additional roughness */}
      <div
        className="absolute inset-0 opacity-[0.06] dark:opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 0.5px 0.5px, ${
            isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)"
          } 0.5px, transparent 0)`,
          backgroundSize: "16px 16px",
        }}
      />
      {/* Subtle vignette effect for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 50% at 50% 50%, transparent 0%, ${
            isDark ? "rgba(0,0,0,0.15)" : "rgba(0,0,0,0.08)"
          } 100%)`,
        }}
      />
      <div className="relative z-10">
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
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <GitCommit className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.commits.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Commits</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <GitPullRequest className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.pullRequests.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Pull Requests</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
              <MessageSquare className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{stats.issues.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Issues</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 p-4">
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
      </div>
    </Card>
  );
}

