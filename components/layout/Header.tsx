"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { href: "/blog", label: "Textes" },
  { href: "/categories", label: "Rubriques" },
  { href: "/about", label: "À propos" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="site sticky top-0 z-50 border-b border-line bg-paper">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8">
        <Link href="/" className="flex min-h-14 items-center gap-3">
          <Logo className="h-7 w-auto" />
          <span className="font-display text-lg tracking-tight">Téranga Blues</span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="order-last -mx-3 flex w-[calc(100%+1.5rem)] md:order-none md:mx-0 md:ml-auto md:w-auto"
        >
          {navLinks.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="flex min-h-11 items-center border-b-4 border-transparent px-3 pt-1 font-semibold hover:border-line aria-[current=page]:border-mangue md:min-h-14"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="-mr-2 flex items-center">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            className="inline-flex size-11 items-center justify-center rounded-sm hover:bg-raised"
            aria-label="Rechercher"
            aria-keyshortcuts="Control+K Meta+K"
          >
            <Search className="size-5" aria-hidden="true" />
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
