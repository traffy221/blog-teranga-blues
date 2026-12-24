"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

export default function ShareButtons({ title, url }: { title: string; url: string }) {
  const [copie, setCopie] = useState<"non" | "oui" | "echec">("non");

  const liens = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}` },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
  ];

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopie("oui");
    } catch {
      setCopie("echec");
    }
    setTimeout(() => setCopie("non"), 2500);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 font-semibold">Partager</span>
      {liens.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="chip">
          {l.label}
        </a>
      ))}
      <button type="button" onClick={copier} className="chip">
        {copie === "oui" ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Link2 className="size-4" aria-hidden="true" />
        )}
        <span aria-live="polite">
          {copie === "oui" ? "Lien copié" : copie === "echec" ? "Copie impossible" : "Copier le lien"}
        </span>
      </button>
    </div>
  );
}
