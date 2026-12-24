"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play, Square } from "lucide-react";

const noop = () => () => {};

/** Lecture à voix haute avec la voix française de l'appareil. */
export default function ListenButton({ targetId }: { targetId: string }) {
  const disponible = useSyncExternalStore(
    noop,
    () => "speechSynthesis" in window,
    () => false
  );
  const [etat, setEtat] = useState<"arret" | "lecture" | "pause">("arret");
  const [echec, setEchec] = useState(false);
  const session = useRef(0);

  const nettoyer = () =>
    document.querySelectorAll("[data-lecture]").forEach((n) => n.removeAttribute("data-lecture"));

  useEffect(
    () => () => {
      session.current += 1;
      if ("speechSynthesis" in window) speechSynthesis.cancel();
    },
    []
  );

  if (!disponible) return null;

  const arreter = () => {
    session.current += 1;
    speechSynthesis.cancel();
    // Annuler pendant une pause laisserait la prochaine lecture muette.
    speechSynthesis.resume();
    nettoyer();
    setEtat("arret");
  };

  const lire = () => {
    const blocs = [...document.querySelectorAll<HTMLElement>(`#${targetId} :is(p, h2, h3, h4, li)`)];
    // Phrase par phrase : certains navigateurs coupent les longues lectures.
    const file = blocs.flatMap((bloc) =>
      (bloc.innerText.match(/[^.!?…]+[.!?…]*\s*/g) ?? [])
        .filter((texte) => /[\p{L}\p{N}]/u.test(texte))
        .map((texte) => ({ bloc, texte }))
    );
    if (file.length === 0) return;

    session.current += 1;
    const id = session.current;
    speechSynthesis.cancel();
    const voix = speechSynthesis.getVoices().find((v) => v.lang.startsWith("fr"));

    const suivante = (i: number) => {
      if (session.current !== id) return;
      nettoyer();
      if (i >= file.length) {
        setEtat("arret");
        return;
      }
      const enonce = new SpeechSynthesisUtterance(file[i].texte);
      enonce.lang = voix?.lang ?? "fr-FR";
      if (voix) enonce.voice = voix;
      const echouer = () => {
        if (session.current !== id) return;
        arreter();
        setEchec(true);
      };
      let demarre = false;
      enonce.onstart = () => {
        demarre = true;
      };
      // Certains navigateurs « terminent » la phrase sans l'avoir prononcée.
      enonce.onend = () => (demarre ? suivante(i + 1) : echouer());
      enonce.onerror = echouer;
      file[i].bloc.setAttribute("data-lecture", "");
      speechSynthesis.speak(enonce);
    };
    setEchec(false);
    setEtat("lecture");
    suivante(0);
  };

  const basculer = () => {
    if (etat === "arret") return lire();
    if (etat === "lecture") {
      speechSynthesis.pause();
      setEtat("pause");
    } else {
      speechSynthesis.resume();
      setEtat("lecture");
    }
  };

  const Icone = etat === "lecture" ? Pause : Play;
  return (
    <div className="flex flex-wrap gap-3">
      <button type="button" onClick={basculer} className="key">
        <Icone className="size-4" aria-hidden="true" />
        {etat === "arret" ? "Écouter le texte" : etat === "lecture" ? "Pause" : "Reprendre"}
      </button>
      {etat !== "arret" && (
        <button type="button" onClick={arreter} className="key key-white">
          <Square className="size-4" aria-hidden="true" />
          Arrêter
        </button>
      )}
      <p aria-live="polite" className="text-[0.9375rem] text-soft">
        {echec && "La voix de cet appareil n'est pas disponible."}
      </p>
    </div>
  );
}
