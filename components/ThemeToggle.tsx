"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

function apply(sombre: boolean) {
  if (sombre) document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
}

export default function ThemeToggle() {
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "theme") return;
      apply(e.newValue === "dark");
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = () => {
    const sombre = document.documentElement.dataset.theme !== "dark";
    apply(sombre);
    try {
      if (sombre) localStorage.setItem("theme", "dark");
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
