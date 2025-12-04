import { GitHubStats } from "./types";

interface CacheEntry {
  data: GitHubStats;
  timestamp: number;
  expiresAt: number;
}

// In-memory cache with TTL (Time To Live)
class StatsCache {
  private cache: Map<string, CacheEntry> = new Map();
  private readonly TTL = 60 * 60 * 1000; // 1 hour in milliseconds

  private getCacheKey(username: string, year: number): string {
    return `${username.toLowerCase()}:${year}`;
  }

  get(username: string, year: number): GitHubStats | null {
    const key = this.getCacheKey(username, year);
    const entry = this.cache.get(key);

    if (!entry) {
      return null;
    }

    // Check if cache entry has expired
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  set(username: string, year: number, data: GitHubStats): void {
    const key = this.getCacheKey(username, year);
    const now = Date.now();

    this.cache.set(key, {
      data,
      timestamp: now,
      expiresAt: now + this.TTL,
    });
  }

  clear(): void {
    this.cache.clear();
  }

  // Remove expired entries
  cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (now > entry.expiresAt) {
        this.cache.delete(key);
      }
    }
  }

  // Get cache statistics
  getStats(): { size: number; keys: string[] } {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys()),
    };
  }
}

// Export a singleton instance
export const statsCache = new StatsCache();

// Cleanup expired entries every 30 minutes
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    statsCache.cleanup();
  }, 30 * 60 * 1000);
}


