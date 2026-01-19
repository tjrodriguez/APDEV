"use client";

import { useEffect, useMemo, useState } from "react";

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem("theme") as "light" | "dark" | null;
    const initial = stored || getSystemTheme();
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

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
        document.documentElement.dataset.theme = next;
      }}
    >
      {label}
    </button>
  );
}
