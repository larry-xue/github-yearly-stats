"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";
import { ThemeName, themes } from "@/lib/themes";

interface ThemeInitializerProps {
  theme?: string;
  mode?: string;
}

export function ThemeInitializer({ theme, mode }: ThemeInitializerProps) {
  const { setTheme } = useTheme();

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Set color theme
      if (theme) {
        const themeName = theme as ThemeName;
        if (themes.some((t) => t.name === themeName)) {
          localStorage.setItem("color-theme", themeName);
          window.dispatchEvent(new CustomEvent("theme-changed", { detail: themeName }));
        }
      }
      
      // Set light/dark mode
      if (mode === "dark" || mode === "light") {
        setTheme(mode);
      }
    }
  }, [theme, mode, setTheme]);

  return null;
}

