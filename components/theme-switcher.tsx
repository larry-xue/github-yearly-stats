"use client";

import * as React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Palette } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { themes, ThemeName } from "@/lib/themes";

export function ThemeSwitcher() {
  const { theme: colorScheme, setTheme: setColorScheme } = useTheme();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [mounted, setMounted] = React.useState(false);
  const [currentTheme, setCurrentTheme] = React.useState<ThemeName>("stone");

  React.useEffect(() => {
    setMounted(true);
    // Check URL first, then localStorage, then default
    const urlTheme = searchParams.get("theme") as ThemeName;
    const saved = localStorage.getItem("color-theme") as ThemeName;
    
    let themeToUse: ThemeName = "stone";
    if (urlTheme && themes.some((t) => t.name === urlTheme)) {
      themeToUse = urlTheme;
      // Sync to localStorage
      localStorage.setItem("color-theme", urlTheme);
    } else if (saved && themes.some((t) => t.name === saved)) {
      themeToUse = saved;
    }
    
    setCurrentTheme(themeToUse);
  }, [searchParams]);

  const applyTheme = (themeName: ThemeName, mode: string) => {
    const theme = themes.find((t) => t.name === themeName);
    if (!theme) return;

    const root = document.documentElement;
    const colors = mode === "dark" ? theme.colors.dark : theme.colors.light;

    // Apply primary colors
    root.style.setProperty("--primary", colors.primary);
    root.style.setProperty("--primary-foreground", colors.primaryForeground);
    root.style.setProperty("--ring", colors.ring);

    // Update sidebar primary if exists
    if (colors.primary) {
      root.style.setProperty("--sidebar-primary", colors.primary);
    }
  };

  const handleThemeChange = (themeName: ThemeName) => {
    setCurrentTheme(themeName);
    localStorage.setItem("color-theme", themeName);
    const actualTheme = colorScheme === "dark" ? "dark" : "light";
    applyTheme(themeName, actualTheme);
    
    // Update URL with theme parameter, preserve mode parameter
    const params = new URLSearchParams(searchParams.toString());
    params.set("theme", themeName);
    // Preserve mode if exists
    const modeParam = searchParams.get("mode");
    if (modeParam) {
      params.set("mode", modeParam);
    }
    router.push(`?${params.toString()}`, { scroll: false });
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent("theme-changed", { detail: themeName }));
  };

  React.useEffect(() => {
    if (mounted && currentTheme) {
      // Get actual theme (light/dark) from next-themes
      const actualTheme = colorScheme === "dark" ? "dark" : "light";
      applyTheme(currentTheme, actualTheme);
    }
  }, [colorScheme, currentTheme, mounted]);

  if (!mounted) {
    return (
      <Button variant="outline" size="sm" disabled>
        <Palette className="h-4 w-4 mr-2" />
        <span>Theme</span>
      </Button>
    );
  }

  return (
    <Select value={currentTheme} onValueChange={handleThemeChange}>
      <SelectTrigger className="w-[140px]">
        <Palette className="h-4 w-4 mr-2" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {themes.map((theme) => (
          <SelectItem key={theme.name} value={theme.name}>
            {theme.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

