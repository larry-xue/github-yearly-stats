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
  // Use default light mode colors during SSR to avoid hydration mismatch
  const gradientColors = mounted
    ? (isDark ? theme.gradients.dark : theme.gradients.light)
    : theme.gradients.light; // Always use light mode during SSR

  // Get text colors based on current theme
  // Use default light mode colors during SSR to avoid hydration mismatch
  const textColors = mounted
    ? (isDark ? theme.textColors.dark : theme.textColors.light)
    : theme.textColors.light; // Always use light mode during SSR

  // For black and white themes, use solid colors instead of gradient
  const isMinimalTheme = theme.name === "black" || theme.name === "white";
  
  const gradientStyle = isMinimalTheme
    ? {
        backgroundColor: gradientColors[0],
      }
    : {
        backgroundImage: `linear-gradient(135deg, 
          ${gradientColors[0]} 0%, 
          ${gradientColors[1]} 35%, 
          ${gradientColors[2]} 70%, 
          ${gradientColors[1]} 100%
        )`,
        backgroundSize: "200% 200%",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        animation: "gradient-shift 15s ease infinite",
      };

  return (
    <Card className="w-full relative overflow-hidden" style={gradientStyle}>
      {/* Texture effects - only show for non-minimal themes */}
      {!isMinimalTheme && (
        <>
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
              backgroundImage: `
                repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 2px,
                  ${mounted && isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)"} 2px,
                  ${mounted && isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)"} 4px
                ),
                repeating-linear-gradient(
                  -45deg,
                  transparent,
                  transparent 2px,
                  ${mounted && isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.03)"} 2px,
                  ${mounted && isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.03)"} 4px
                )
              `,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "100% 100%",
            }}
          />
          {/* Grain texture for additional roughness */}
          <div
            className="absolute inset-0 opacity-[0.06] dark:opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 0.5px 0.5px, ${
                mounted && isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)"
              } 0.5px, transparent 0)`,
              backgroundSize: "16px 16px",
              backgroundRepeat: "repeat",
            }}
          />
      {/* Subtle vignette effect for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse 80% 50% at 50% 50%, transparent 0%, ${
            mounted && isDark ? "rgba(0,0,0,0.15)" : "rgba(0,0,0,0.08)"
          } 100%)`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "100% 100%",
        }}
      />
        </>
      )}
      <div className="relative z-10" style={{ color: textColors.primary }}>
        <CardHeader className="pb-4">
        <div className="flex items-center gap-4">
          {user?.avatar_url && (
            <div className="relative h-16 w-16 overflow-hidden rounded-full border-2" style={{ borderColor: textColors.secondary }}>
              <img
                src={user.avatar_url}
                alt={user.name || username}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold" style={{ color: textColors.primary }}>
              {user?.name || username}
            </h2>
            <p style={{ color: textColors.secondary }}>@{username}</p>
            {user?.bio && (
              <p className="mt-1 text-sm line-clamp-2" style={{ color: textColors.muted }}>
                {user.bio}
              </p>
            )}
          </div>
        </div>
        </CardHeader>
        <CardContent>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)" }}>
              <GitCommit className="h-6 w-6" style={{ color: textColors.muted }} />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold" style={{ color: textColors.primary }}>{stats.contributions.toLocaleString()}</p>
              <p className="text-xs" style={{ color: textColors.muted }}>Contributions</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)" }}>
              <GitPullRequest className="h-6 w-6" style={{ color: textColors.muted }} />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold" style={{ color: textColors.primary }}>{stats.pullRequests.toLocaleString()}</p>
              <p className="text-xs" style={{ color: textColors.muted }}>Pull Requests</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)" }}>
              <MessageSquare className="h-6 w-6" style={{ color: textColors.muted }} />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold" style={{ color: textColors.primary }}>{stats.issues.toLocaleString()}</p>
              <p className="text-xs" style={{ color: textColors.muted }}>Issues</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)" }}>
              <Star className="h-6 w-6" style={{ color: textColors.muted }} />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold" style={{ color: textColors.primary }}>{stats.stars.toLocaleString()}</p>
              <p className="text-xs" style={{ color: textColors.muted }}>Stars</p>
            </div>
          </div>
        </div>
        <div className="mt-4 text-center text-sm" style={{ color: textColors.muted }}>
          GitHub Stats for {year}
        </div>
        </CardContent>
      </div>
    </Card>
  );
}

