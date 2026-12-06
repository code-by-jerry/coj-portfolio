"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;

    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be blocked; the theme still applies for this page */
    }

    setTheme(next);
  }

  return (
    <button
      type="button"
      className="theme-toggle mono"
      onClick={toggleTheme}
      aria-label="Dark theme"
      aria-pressed={theme === "dark"}
    >
      <span className="theme-toggle__dot" aria-hidden="true" />
      <span className="theme-toggle__label" aria-hidden="true">
        <span className="theme-toggle__target--light">Light</span>
        <span className="theme-toggle__target--dark">Dark</span>
      </span>
    </button>
  );
}
