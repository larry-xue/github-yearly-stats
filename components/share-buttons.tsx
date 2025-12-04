"use client";

import { useState } from "react";
import { Share2, Twitter, Facebook, Link2, Linkedin, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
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
    commits: number;
    pullRequests: number;
    issues: number;
    stars: number;
  };
}

export function ShareButtons({ username, year, stats }: ShareButtonsProps) {
  const [linkCopied, setLinkCopied] = useState(false);
  const shareUrl = typeof window !== "undefined" 
    ? `${window.location.origin}?user=${encodeURIComponent(username)}&year=${encodeURIComponent(year)}`
    : "";

  const shareText = `Check out my GitHub stats for ${year}!
📊 ${stats.commits.toLocaleString()} commits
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

  const copyLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
      } else {
        // Fallback to legacy method
        const textArea = document.createElement("textarea");
        textArea.value = shareUrl;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
          const successful = document.execCommand("copy");
          if (successful) {
            setLinkCopied(true);
            setTimeout(() => setLinkCopied(false), 2000);
          } else {
            throw new Error("Copy command failed");
          }
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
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
          <Twitter className="h-4 w-4 mr-2" />
          Share on X (Twitter)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareToFacebook}>
          <Facebook className="h-4 w-4 mr-2" />
          Share on Facebook
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareToLinkedIn}>
          <Linkedin className="h-4 w-4 mr-2" />
          Share on LinkedIn
        </DropdownMenuItem>
        <DropdownMenuItem onClick={shareToReddit}>
          <Link2 className="h-4 w-4 mr-2" />
          Share on Reddit
        </DropdownMenuItem>
        <DropdownMenuItem onClick={copyLink}>
          {linkCopied ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              Copied!
            </>
          ) : (
            <>
              <Link2 className="h-4 w-4 mr-2" />
              Copy Link
            </>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

