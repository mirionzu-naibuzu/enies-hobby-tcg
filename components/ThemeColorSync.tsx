"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";
import { getColors } from "@/lib/themes";

/** Syncs the browser/PWA status bar theme-color meta tag with the active theme. */
export function ThemeColorSync() {
  const { theme } = useTheme();

  useEffect(() => {
    const colors = getColors(theme, true);

    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = colors.bg.secondary;
  }, [theme]);

  return null;
}
