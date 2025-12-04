import { CombinedStatsCard } from "@/components/combined-stats-card";
import { ThemeInitializer } from "@/components/theme-initializer";
import { GitHubStats } from "@/lib/types";

async function getStats(username: string, year: string): Promise<GitHubStats | null> {
  try {
    // Use absolute URL for server-side fetch
    const protocol = process.env.NODE_ENV === "production" ? "https" : "http";
    const host = process.env.VERCEL_URL || process.env.NEXT_PUBLIC_BASE_URL || "localhost:3000";
    const baseUrl = `${protocol}://${host}`;
    
    const response = await fetch(
      `${baseUrl}/api/github-stats?username=${encodeURIComponent(username)}&year=${encodeURIComponent(year)}`,
      {
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    
    if (!response.ok) {
      return null;
    }
    
    const data = await response.json();
    return data.success && data.data ? data.data : null;
  } catch (error) {
    console.error("Failed to fetch stats:", error);
    return null;
  }
}

export default async function EmbedPage({
  searchParams,
}: {
  searchParams: Promise<{ user?: string; username?: string; year?: string; theme?: string; mode?: string }>;
}) {
  const params = await searchParams;
  const username = params.user || params.username || "";
  const year = params.year || new Date().getFullYear().toString();
  const theme = params.theme || "stone";
  const mode = params.mode || "light";

  if (!username) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Please provide a username</p>
      </div>
    );
  }

  const stats = await getStats(username, year);

  if (!stats) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Failed to load stats</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl">
        <ThemeInitializer theme={theme} mode={mode} />
        <CombinedStatsCard stats={stats} year={year} username={username} />
      </div>
    </div>
  );
}

