"use client";

import { useState } from "react";
import { StatsCard } from "./stats-card";
import { GitHubStats } from "@/lib/types";
import { GitCommit, GitPullRequest, MessageSquare, Star, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function GitHubStatsForm() {
  const [username, setUsername] = useState("");
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setStats(null);

    try {
      const response = await fetch(
        `/api/github-stats?username=${encodeURIComponent(username)}&year=${encodeURIComponent(year)}`
      );
      const data = await response.json();

      if (data.success && data.data) {
        setStats(data.data);
      } else {
        setError(data.error || "Failed to fetch statistics");
      }
    } catch (err) {
      setError("Network error, please try again later");
    } finally {
      setLoading(false);
    }
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2007 }, (_, i) => currentYear - i);

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          GitHub Yearly Stats
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          View your GitHub annual contribution statistics
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
        <div className="flex-1">
          <Input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="GitHub username"
            required
            className="w-full"
          />
        </div>
        <Select value={year} onValueChange={setYear} required>
          <SelectTrigger className="w-full sm:w-32">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            {years.map((y) => (
              <SelectItem key={y} value={y.toString()}>
                {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button type="submit" disabled={loading} size="lg">
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Loading...</span>
            </>
          ) : (
            "Search"
          )}
        </Button>
      </form>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {stats && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Commits"
            value={stats.commits}
            icon={GitCommit}
            description={`Commits in ${year}`}
          />
          <StatsCard
            title="Pull Requests"
            value={stats.pullRequests}
            icon={GitPullRequest}
            description={`Pull requests in ${year}`}
          />
          <StatsCard
            title="Issues"
            value={stats.issues}
            icon={MessageSquare}
            description={`Issues in ${year}`}
          />
          <StatsCard
            title="Stars"
            value={stats.stars}
            icon={Star}
            description="Total stars across all repositories"
          />
        </div>
      )}
    </div>
  );
}

