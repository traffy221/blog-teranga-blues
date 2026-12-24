"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

function apply(theme: Theme | null) {
  if (theme) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
}

export default function ThemeToggle() {
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "theme") return;
      apply(e.newValue === "light" || e.newValue === "dark" ? e.newValue : null);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = () => {
    const system: Theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const current = (document.documentElement.dataset.theme as Theme | undefined) ?? system;
    const target: Theme = current === "dark" ? "light" : "dark";
    // Revenir au réglage du système efface le choix au lieu de le figer.
    const override = target === system ? null : target;
    apply(override);
    try {
      if (override) localStorage.setItem("theme", override);
      else localStorage.removeItem("theme");
    } catch {
      // stockage indisponible : le choix vaut pour cette page
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex size-11 items-center justify-center rounded-sm hover:bg-raised"
    >
      <span className="dark:hidden">
        <Moon className="size-5" aria-hidden="true" />
        <span className="sr-only">Passer aux touches noires (mode sombre)</span>
      </span>
      <span className="hidden dark:inline">
        <Sun className="size-5" aria-hidden="true" />
        <span className="sr-only">Passer aux touches blanches (mode clair)</span>
      </span>
    </button>
  );
}
