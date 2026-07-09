"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { SITE_STYLE_COOKIE, type SiteStyle } from "./site-style";

const ThemeStyleContext = createContext<{
  style: SiteStyle;
  setStyle: (style: SiteStyle) => void;
} | null>(null);

export function ThemeStyleProvider({
  initialStyle,
  children,
}: {
  initialStyle: SiteStyle;
  children: ReactNode;
}) {
  const [style, setStyleState] = useState<SiteStyle>(initialStyle);

  function setStyle(next: SiteStyle) {
    setStyleState(next);
    document.documentElement.setAttribute("data-style", next);
    // A cookie (not localStorage) so the server can render the right
    // markup on the next request instead of flashing the wrong one.
    document.cookie = `${SITE_STYLE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <ThemeStyleContext.Provider value={{ style, setStyle }}>
      {children}
    </ThemeStyleContext.Provider>
  );
}

export function useThemeStyle() {
  const ctx = useContext(ThemeStyleContext);
  if (!ctx) {
    throw new Error("useThemeStyle must be used within ThemeStyleProvider");
  }
  return ctx;
}
