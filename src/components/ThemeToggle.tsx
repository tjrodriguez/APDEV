"use client";

import { useEffect, useMemo, useState } from "react";

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "dark";
    const stored = window.localStorage.getItem("theme") as "light" | "dark" | null;
    return stored || getSystemTheme();
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const label = useMemo(() => (theme === "light" ? "Light" : "Dark"), [theme]);

  return (
    <button
      className="button button-ghost"
      type="button"
      aria-label="Toggle theme"
      onClick={() => {
        const next = theme === "light" ? "dark" : "light";
        setTheme(next);
        window.localStorage.setItem("theme", next);
      }}
    >
      {label}
    </button>
  );
}
