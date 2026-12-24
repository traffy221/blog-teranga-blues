"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Africa/Dakar",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function abonner(rafraichir: () => void) {
  const id = setInterval(rafraichir, 5000);
  return () => clearInterval(id);
}

function invitation(heure: number) {
  if (heure >= 5 && heure < 12) return "L'heure d'un texte avec le café Touba.";
  if (heure >= 12 && heure < 18) return "L'heure d'un texte entre deux verres d'attaya.";
  if (heure >= 18 && heure < 22) return "L'heure d'un texte pendant que le soir tombe.";
  return "L'heure d'un texte pour ceux qui ne dorment pas.";
}

/** Heure de Dakar, tenue à jour. Vide au rendu serveur, car les pages sont statiques. */
export default function HeureDakar() {
  const heure = useSyncExternalStore(
    abonner,
    () => format.format(new Date()),
    () => null,
  );

  return (
    <p className="min-h-[3em] font-serif leading-normal">
      {heure && (
        <>
          Il est <time className="font-semibold tabular-nums">{heure.replace(":", " h ")}</time> à
          Dakar.
          <br />
          {invitation(Number(heure.slice(0, 2)))}
        </>
      )}
    </p>
  );
}
