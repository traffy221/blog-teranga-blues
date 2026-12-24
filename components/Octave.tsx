"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Play, Square, Volume2, VolumeX } from "lucide-react";

interface Touche {
  lettre: string;
  freq: number;
  /** Rang parmi les blanches, ou frontière (1 à 6) sur laquelle la noire est posée */
  pos: number;
  noire?: boolean;
  theme: string;
  fragment: string;
}

// TÉRANGA a 7 lettres, BLUES en a 5 : exactement une octave. Ordre chromatique.
const TOUCHES: Touche[] = [
  {
    lettre: "T",
    freq: 261.63,
    pos: 0,
    theme: "Téranga",
    fragment: "Accueillir l'autre sans jugement, même quand ses mots tremblent.",
  },
  {
    lettre: "B",
    freq: 277.18,
    pos: 1,
    noire: true,
    theme: "Ciel noir",
    fragment: "Nommer la tristesse pour briser le silence et retrouver le goût de vivre.",
  },
  {
    lettre: "É",
    freq: 293.66,
    pos: 1,
    theme: "Clarté",
    fragment: "Refuser le paraître pour regarder le réel en face.",
  },
  {
    lettre: "L",
    freq: 311.13,
    pos: 2,
    noire: true,
    theme: "Lucidité",
    fragment: "Quand les modèles trahissent, le doute devient une force.",
  },
  {
    lettre: "R",
    freq: 329.63,
    pos: 2,
    theme: "Dignité",
    fragment: "L'honneur ne se brade pas sur l'autel de l'opportunisme.",
  },
  {
    lettre: "A",
    freq: 349.23,
    pos: 3,
    theme: "Écoute",
    fragment: "Être là pour ses amis, sans minimiser ce qui pèse.",
  },
  {
    lettre: "U",
    freq: 369.99,
    pos: 4,
    noire: true,
    theme: "Résilience",
    fragment: "Remonter la pente pas à pas, entouré des bonnes personnes.",
  },
  {
    lettre: "N",
    freq: 392.0,
    pos: 4,
    theme: "Jeunesse",
    fragment: "Une génération pleine de feu, en quête de boussole.",
  },
  {
    lettre: "E",
    freq: 415.3,
    pos: 5,
    noire: true,
    theme: "Courage",
    fragment: "Dire les choses vraies avec cœur et sans posture.",
  },
  {
    lettre: "G",
    freq: 440.0,
    pos: 5,
    theme: "Mémoire",
    fragment: "Écrire pour garder vivant ce qui mérite d'être transmis.",
  },
  {
    lettre: "S",
    freq: 466.16,
    pos: 6,
    noire: true,
    theme: "Blues",
    fragment: "Transformer la mélancolie en écriture lumineuse.",
  },
  {
    lettre: "A",
    freq: 493.88,
    pos: 6,
    theme: "Harmonie",
    fragment: "Composer avec les jours lumineux et les heures graves.",
  },
];

function jouer(ctx: AudioContext, freq: number) {
  const now = ctx.currentTime;
  const sortie = ctx.createGain();
  sortie.gain.setValueAtTime(0.0001, now);
  sortie.gain.exponentialRampToValueAtTime(0.2, now + 0.012);
  sortie.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
  sortie.connect(ctx.destination);
  for (const [rang, volume] of [
    [1, 1],
    [2, 0.35],
    [3, 0.12],
  ]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = rang === 1 ? "triangle" : "sine";
    osc.frequency.value = freq * rang;
    gain.gain.value = volume;
    osc.connect(gain).connect(sortie);
    osc.start(now);
    osc.stop(now + 1.85);
  }
}

// Rangée du milieu d'un clavier d'ordinateur, comme sur les pianos virtuels (codes physiques : AZERTY ou QWERTY).
const RACCOURCIS = "KeyA KeyW KeyS KeyE KeyD KeyF KeyT KeyG KeyY KeyH KeyU KeyJ".split(" ");

// Petite phrase sur la gamme blues de do : [touche, durée en ms]
const PHRASE_BLUES: [number, number][] = [
  [0, 380],
  [3, 190],
  [5, 380],
  [6, 190],
  [7, 570],
  [10, 380],
  [7, 190],
  [6, 380],
  [5, 190],
  [3, 380],
  [0, 190],
  [3, 190],
  [0, 900],
];

const position = (t: Touche) => (t.noire ? (t.pos * 100) / 7 : ((t.pos + 0.5) * 100) / 7);

/**
 * Accueil : l'océan de Dakar, et le piano TÉRANGA / BLUES posé devant.
 * Une touche jouée envoie sa lueur dans le ciel, où sa phrase remplace un moment le titre.
 */
export default function Octave({
  titre,
  photo,
  children,
}: {
  titre: ReactNode;
  photo: ReactNode;
  children?: ReactNode;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [coups, setCoups] = useState(0);
  const [curseur, setCurseur] = useState(0);
  const [son, setSon] = useState(true);
  const [morceau, setMorceau] = useState(false);
  const ctx = useRef<AudioContext | null>(null);
  const clavier = useRef<HTMLDivElement>(null);
  const souris = useRef(false);
  const retour = useRef<ReturnType<typeof setTimeout>>(undefined);
  const suite = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () => () => {
      clearTimeout(retour.current);
      clearTimeout(suite.current);
      void ctx.current?.close();
      ctx.current = null;
    },
    [],
  );

  const appuyer = (i: number, sonore = son) => {
    setActive(i);
    setCurseur(i);
    setCoups((n) => n + 1);
    clearTimeout(retour.current);
    retour.current = setTimeout(() => setActive(null), 8000);
    if (!sonore) return;
    try {
      ctx.current ??= new AudioContext();
      void ctx.current.resume();
      jouer(ctx.current, TOUCHES[i].freq);
    } catch {
      // audio indisponible : le texte s'affiche quand même
    }
  };

  const arreter = () => {
    clearTimeout(suite.current);
    setMorceau(false);
  };

  const jouerBlues = () => {
    if (morceau) return arreter();
    setSon(true);
    setMorceau(true);
    const note = (n: number) => {
      if (n >= PHRASE_BLUES.length) return setMorceau(false);
      const [touche, duree] = PHRASE_BLUES[n];
      appuyer(touche, true);
      suite.current = setTimeout(() => note(n + 1), duree);
    };
    note(0);
  };

  // Une seule étape de tabulation, puis les flèches parcourent les touches.
  const naviguer = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const note = RACCOURCIS.indexOf(e.code);
    if (note >= 0 && !e.repeat) {
      e.preventDefault();
      arreter();
      appuyer(note);
      return;
    }
    const cible = {
      ArrowRight: Math.min(curseur + 1, 11),
      ArrowLeft: Math.max(curseur - 1, 0),
      Home: 0,
      End: 11,
    }[e.key];
    if (cible === undefined) return;
    e.preventDefault();
    setCurseur(cible);
    clavier.current?.querySelectorAll("button")[cible]?.focus();
  };

  const touche = active === null ? null : TOUCHES[active];

  return (
    <section className="heros">
      <div className="ciel">
        <div className="photo">{photo}</div>
        {touche && (
          <div
            key={coups}
            className="lueur"
            aria-hidden="true"
            style={{ "--x": `${position(touche)}%` } as CSSProperties}
          />
        )}
        <div className="wrap texte relative flex flex-1 flex-col justify-between gap-6 py-8">
          <div className="grid">
            <h1
              className={`title title-lg text-touche max-w-[23ch] transition-opacity duration-300 [grid-area:1/1] ${touche ? "opacity-0" : ""}`}
            >
              {titre}
            </h1>
            <p aria-live={morceau ? "off" : "polite"} className="[grid-area:1/1]">
              {touche && !morceau && (
                <span key={touche.theme} className="phrase title title-lg block max-w-[23ch]">
                  <span className="block text-accent-ink">{touche.theme}</span>
                  {touche.fragment}
                </span>
              )}
              {touche && morceau && (
                <span className="title title-xl block text-accent-ink">{touche.theme}</span>
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
            {children}
            <div className="flex items-center gap-4">
              <button type="button" onClick={jouerBlues} className="bouton-ciel">
                {morceau ? (
                  <Square className="size-4" aria-hidden="true" />
                ) : (
                  <Play className="size-4" aria-hidden="true" />
                )}
                {morceau ? "Arrêter" : "Jouer un blues"}
              </button>
              <button
                type="button"
                onClick={() => setSon((v) => !v)}
                className="bouton-ciel min-w-11 justify-center"
                aria-label={son ? "Couper le son du piano" : "Activer le son du piano"}
              >
                {son ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={clavier}
        className="octave"
        role="group"
        aria-label="Clavier de piano : chaque touche joue une note et révèle une phrase"
        onKeyDown={naviguer}
      >
        {TOUCHES.map((t, i) => (
          <button
            key={t.freq}
            type="button"
            tabIndex={i === curseur ? 0 : -1}
            aria-pressed={i === active}
            aria-label={`${t.theme}, touche ${t.noire ? "noire" : "blanche"}`}
            // À la souris, la note part dès l'appui et on peut glisser d'une touche à l'autre.
            // Au doigt, on attend le « clic » pour ne pas jouer pendant un défilement.
            onPointerDown={(e) => {
              souris.current = e.pointerType === "mouse";
              if (!souris.current || e.button !== 0) return;
              arreter();
              appuyer(i);
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse" && e.buttons === 1) appuyer(i);
            }}
            onClick={(e) => {
              if (souris.current && e.detail > 0) return;
              arreter();
              appuyer(i);
            }}
            className={t.noire ? "noire" : "blanche"}
            style={
              {
                "--i": i,
                left: t.noire ? `calc(${(t.pos * 100) / 7}% - 4.5%)` : `${(t.pos * 100) / 7}%`,
              } as CSSProperties
            }
          >
            {t.lettre}
          </button>
        ))}
      </div>
    </section>
  );
}
