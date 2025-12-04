"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Code, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface EmbedButtonProps {
  username: string;
  year: string;
}

export function EmbedButton({ username, year }: EmbedButtonProps) {
  const searchParams = useSearchParams();
  const [copied, setCopied] = useState(false);
  const [urlCopied, setUrlCopied] = useState(false);
  
  // Include theme and mode in embed URL if present
  const themeParam = searchParams.get("theme");
  const modeParam = searchParams.get("mode");
  const embedUrl = typeof window !== "undefined"
    ? `${window.location.origin}/embed?user=${encodeURIComponent(username)}&year=${encodeURIComponent(year)}${themeParam ? `&theme=${encodeURIComponent(themeParam)}` : ""}${modeParam ? `&mode=${encodeURIComponent(modeParam)}` : ""}`
    : "";

  const embedCode = `<iframe 
  src="${embedUrl}" 
  width="800" 
  height="600" 
  frameborder="0"
  style="border: none; border-radius: 8px;">
</iframe>`;

  const copyEmbedCode = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(embedCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        // Fallback to legacy method
        const textArea = document.createElement("textarea");
        textArea.value = embedCode;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
          const successful = document.execCommand("copy");
          if (successful) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } else {
            throw new Error("Copy command failed");
          }
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (err) {
      console.error("Failed to copy embed code:", err);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Code className="h-4 w-4 mr-2" />
          <span>Embed</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Embed GitHub Stats</DialogTitle>
          <DialogDescription>
            Copy the embed code below to display your GitHub stats on your website.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="embed-url">Embed URL</Label>
            <div className="flex gap-2">
              <Input
                id="embed-url"
                value={embedUrl}
                readOnly
                className="flex-1"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={async () => {
                  try {
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                      await navigator.clipboard.writeText(embedUrl);
                      setUrlCopied(true);
                      setTimeout(() => setUrlCopied(false), 2000);
                    } else {
                      // Fallback to legacy method
                      const textArea = document.createElement("textarea");
                      textArea.value = embedUrl;
                      textArea.style.position = "fixed";
                      textArea.style.left = "-999999px";
                      textArea.style.top = "-999999px";
                      document.body.appendChild(textArea);
                      textArea.focus();
                      textArea.select();
                      
                      try {
                        const successful = document.execCommand("copy");
                        if (successful) {
                          setUrlCopied(true);
                          setTimeout(() => setUrlCopied(false), 2000);
                        } else {
                          throw new Error("Copy command failed");
                        }
                      } finally {
                        document.body.removeChild(textArea);
                      }
                    }
                  } catch (err) {
                    console.error("Failed to copy URL:", err);
                  }
                }}
              >
                {urlCopied ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="embed-code">Embed Code</Label>
            <div className="relative">
              <textarea
                id="embed-code"
                value={embedCode}
                readOnly
                className="w-full h-32 p-3 font-mono text-sm border rounded-md bg-muted resize-none"
              />
              <Button
                variant="outline"
                size="sm"
                className="absolute top-2 right-2"
                onClick={copyEmbedCode}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          </div>
          <div className="p-4 bg-muted rounded-md">
            <p className="text-sm text-muted-foreground">
              <strong>Preview:</strong> The embed will display your GitHub stats card. 
              You can adjust the width and height in the iframe code to fit your layout.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

