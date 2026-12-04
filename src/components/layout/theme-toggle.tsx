"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved =
      window.localStorage.getItem("sterling-co-theme") ??
      window.localStorage.getItem("abacus46-theme");
    const next = saved === "light" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    queueMicrotask(() => setTheme(next));
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.localStorage.setItem("sterling-co-theme", next);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="grid size-9 place-items-center border border-border bg-card text-foreground transition hover:border-accent/70 hover:text-accent-strong"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}
