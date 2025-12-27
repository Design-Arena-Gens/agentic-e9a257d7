"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";
import { useEffect, useState, type ReactNode } from "react";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  // Delay rendering to avoid hydration mismatch when reading system theme
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-950 text-slate-300">
        <span className="animate-pulse tracking-wide">Loading workspace…</span>
      </div>
    );
  }

  return (
    <NextThemeProvider attribute="class" enableSystem defaultTheme="dark">
      {children}
    </NextThemeProvider>
  );
}
