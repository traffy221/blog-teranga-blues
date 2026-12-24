"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";

const KEY = "mesure-audience";
const EVENT = "mesure-audience-change";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
function read() {
  try {
    return localStorage.getItem(KEY) ?? "inconnu";
  } catch {
    return "non";
  }
}

/** Google Analytics ne se charge qu'après l'accord du lecteur. */
export default function Analytics({ gaId }: { gaId?: string }) {
  const choix = useSyncExternalStore(subscribe, read, () => "serveur");
  if (!gaId) return null;
  if (choix === "oui") return <GoogleAnalytics gaId={gaId} />;
  if (choix !== "inconnu") return null;

  const choisir = (valeur: "oui" | "non") => {
    try {
      localStorage.setItem(KEY, valeur);
    } catch {
      // stockage indisponible
    }
    window.dispatchEvent(new Event(EVENT));
  };

  return (
    <section
      aria-label="Mesure d'audience"
      className="no-print fixed inset-x-3 bottom-3 z-40 max-w-md border border-line bg-raised p-5 shadow-xl sm:left-auto"
    >
      <p>
        Acceptez-vous une mesure d&apos;audience par Google Analytics ?{" "}
        <Link href="/privacy" className="link">
          En savoir plus
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" className="key key-white" onClick={() => choisir("non")}>
          Refuser
        </button>
        <button type="button" className="key key-white" onClick={() => choisir("oui")}>
          Accepter
        </button>
      </div>
    </section>
  );
}
