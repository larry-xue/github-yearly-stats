"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { ThemeName, themes } from "./themes";

export function useCurrentTheme() {
  const { theme: colorScheme } = useTheme();
  const [currentTheme, setCurrentTheme] = useState<ThemeName>("stone");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("color-theme") as ThemeName;
    const themeToUse = saved && themes.some((t) => t.name === saved) ? saved : "stone";
    setCurrentTheme(themeToUse);
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem("color-theme") as ThemeName;
      if (saved && themes.some((t) => t.name === saved)) {
        setCurrentTheme(saved);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    // Also listen for custom event from ThemeSwitcher
    window.addEventListener("theme-changed", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("theme-changed", handleStorageChange);
    };
  }, []);

  const theme = themes.find((t) => t.name === currentTheme) || themes[0];
  const isDark = colorScheme === "dark";
  const colors = isDark ? theme.colors.dark : theme.colors.light;

  return {
    themeName: currentTheme,
    theme,
    isDark,
    colors,
    mounted,
  };
}

