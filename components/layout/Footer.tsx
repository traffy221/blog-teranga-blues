import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { label: "Textes", href: "/blog" },
  { label: "Rubriques", href: "/categories" },
  { label: "À propos", href: "/about" },
  { label: "Écrire à l'auteur", href: "/about#contact" },
];

const item = "inline-flex min-h-9 items-center underline-offset-4 hover:underline";

export default function Footer() {
  return (
    <footer className="site overflow-hidden bg-ebene text-ivoire">
      <div className="frise" aria-hidden="true" />
      <div className="wrap grid gap-10 pb-10 pt-14 sm:grid-cols-2 md:grid-cols-[1.8fr_1fr_1fr] md:pt-20">
        <p className="max-w-[34ch] font-serif text-xl italic leading-relaxed sm:col-span-2 md:col-span-1 md:text-2xl md:leading-relaxed">
          « La vie c&apos;est comme un piano, il faut jouer sur les touches blanches comme sur les
          touches noires pour former une belle harmonie. »
        </p>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={item}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul>
          {site.socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={item}>
                {s.label}
              </a>
            </li>
          ))}
          <li>
            {/* Lien brut : le flux est un fichier XML, pas une page */}
            <a href="/feed.xml" className={item}>
              Flux RSS
            </a>
          </li>
        </ul>
      </div>
      <p
        className="wrap whitespace-nowrap font-display text-[min(13vw,11rem)] leading-[1.25] tracking-[-0.03em]"
        aria-hidden="true"
      >
        Téranga <span className="text-mangue">Blues</span>
      </p>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 pb-10 pt-4 text-sm text-[#b9cbc2]">
        <p>© {new Date().getFullYear()} Papa Daouda Ndiaye, Dakar</p>
        <p className="flex gap-6">
          <Link href="/privacy" className="underline-offset-4 hover:underline">
            Confidentialité
          </Link>
          <Link href="/terms" className="underline-offset-4 hover:underline">
            Mentions légales
          </Link>
        </p>
      </div>
    </footer>
  );
}
