"use client";

import { useSearchParams } from "next/navigation";
import { Share2, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { simpleIcons } from "@/lib/simple-icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ShareButtonsProps {
  username: string;
  year: string;
  stats: {
    contributions: number;
    pullRequests: number;
    issues: number;
    stars: number;
  };
}

export function ShareButtons({ username, year, stats }: ShareButtonsProps) {
  const searchParams = useSearchParams();
  
  // Include theme and mode in share URL if present
  const themeParam = searchParams.get("theme");
  const modeParam = searchParams.get("mode");
  const shareUrl = typeof window !== "undefined" 
    ? `${window.location.origin}?user=${encodeURIComponent(username)}&year=${encodeURIComponent(year)}${themeParam ? `&theme=${encodeURIComponent(themeParam)}` : ""}${modeParam ? `&mode=${encodeURIComponent(modeParam)}` : ""}`
    : "";

  const shareText = `Check out my GitHub stats for ${year}!
📊 ${stats.contributions.toLocaleString()} contributions
🔀 ${stats.pullRequests.toLocaleString()} pull requests
💬 ${stats.issues.toLocaleString()} issues
⭐ ${stats.stars.toLocaleString()} stars

View at: ${shareUrl}`;

  const shareToX = () => {
    // X (formerly Twitter) uses x.com now
    const url = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, "_blank", "width=550,height=420");
  };

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(url, "_blank", "width=550,height=420");
  };

  const shareToLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(url, "_blank", "width=550,height=420");
  };

  const shareToReddit = () => {
    const url = `https://reddit.com/submit?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(`GitHub Stats for @${username} (${year})`)}`;
    window.open(url, "_blank", "width=550,height=420");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Share2 className="h-4 w-4 mr-2" />
          <span>Share</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={shareToX}>
          <svg
            className="h-4 w-4 mr-2"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="X"
          >
            <path d={simpleIcons.x} />
          </svg>
          Share on X (Twitter)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareToFacebook}>
          <svg
            className="h-4 w-4 mr-2"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Facebook"
          >
            <path d={simpleIcons.facebook} />
          </svg>
          Share on Facebook
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareToLinkedIn}>
          <svg
            className="h-4 w-4 mr-2"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="LinkedIn"
          >
            <path d={simpleIcons.linkedin} />
          </svg>
          Share on LinkedIn
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareToReddit}>
          <svg
            className="h-4 w-4 mr-2"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Reddit"
          >
            <path d={simpleIcons.reddit} />
          </svg>
          Share on Reddit
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

