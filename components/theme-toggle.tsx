"use client";

import * as React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    // Check URL for mode parameter
    const urlMode = searchParams.get("mode");
    if (urlMode === "dark" || urlMode === "light") {
      setTheme(urlMode);
    }
  }, [searchParams, setTheme]);

  const handleToggle = () => {
    const newMode = theme === "dark" ? "light" : "dark";
    setTheme(newMode);
    
    // Update URL with mode parameter
    const params = new URLSearchParams(searchParams.toString());
    params.set("mode", newMode);
    router.push(`?${params.toString()}`, { scroll: false });
  };

  if (!mounted) {
    return (
      <Button variant="outline" size="icon" disabled>
        <Sun className="h-4 w-4" />
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleToggle}
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </Button>
  );
}

