"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import Field from "@/components/form/Field";
import Honeypot from "@/components/form/Honeypot";
import { formatDateFr } from "@/lib/utils";

interface Comment {
  id: string;
  author: string;
  comment: string;
  date: string;
}

type Liste =
  | { etat: "chargement" }
  | { etat: "erreur" }
  | { etat: "ferme" }
  | { etat: "pret"; comments: Comment[] };

export default function CommentSection({ slug }: { slug: string }) {
  const [liste, setListe] = useState<Liste>({ etat: "chargement" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [round, setRound] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/comments/${encodeURIComponent(slug)}`, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setListe(
          data.storage === "unconfigured"
            ? { etat: "ferme" }
            : { etat: "pret", comments: Array.isArray(data.comments) ? data.comments : [] },
        );
      })
      .catch(() => {
        if (!controller.signal.aborted) setListe({ etat: "erreur" });
      });
    return () => controller.abort();
  }, [slug]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, ...fields }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Le commentaire n'est pas parti. Réessayez dans un instant.");
        return;
      }
      setRound((n) => n + 1);
      setStatus("success");
      setMessage("Commentaire reçu. Il apparaîtra ici après relecture.");
    } catch {
      setStatus("error");
      setMessage("Connexion interrompue. Votre texte est toujours dans le formulaire, réessayez.");
    }
  };

  if (liste.etat === "ferme") {
    return (
      <section
        id="commentaires"
        className="no-print border-t-8 border-mangue bg-raised p-6 sm:p-10"
      >
        <h2 className="title title-md">Une réaction à ce texte ?</h2>
        <p className="mt-3 max-w-[46ch] font-serif text-lg leading-relaxed">
          Chaque texte est pensé comme une lettre ouverte. Vous pouvez y répondre directement.
        </p>
        <Link href="/about#contact" className="lire mt-6 inline-block">
          Écrire à Traffy
        </Link>
      </section>
    );
  }

  return (
    <section id="commentaires" aria-labelledby="titre-commentaires" className="no-print">
      <h2 id="titre-commentaires" className="title title-lg">
        Commentaires
      </h2>

      <div className="mt-6" aria-live="polite">
        {liste.etat === "chargement" && <p className="text-soft">Chargement…</p>}
        {liste.etat === "erreur" && (
          <p className="text-soft">Les commentaires n&apos;ont pas pu être chargés.</p>
        )}
        {liste.etat === "pret" && liste.comments.length === 0 && (
          <p className="text-soft">Aucun commentaire pour l&apos;instant. Ouvrez la discussion.</p>
        )}
        {liste.etat === "pret" && liste.comments.length > 0 && (
          <ol>
            {liste.comments.map((c) => (
              <li key={c.id} className="border-t border-line py-6">
                <p>
                  <strong className="font-bold">{c.author}</strong>{" "}
                  <time dateTime={c.date} className="text-[0.9375rem] text-soft">
                    {formatDateFr(c.date)}
                  </time>
                </p>
                <p className="mt-2 whitespace-pre-wrap font-serif text-lg [overflow-wrap:anywhere]">
                  {c.comment}
                </p>
              </li>
            ))}
          </ol>
        )}
      </div>

      <form key={round} onSubmit={handleSubmit} className="mt-10 space-y-5">
        <Honeypot name="honeypot" />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Pseudo"
            name="author"
            autoComplete="nickname"
            required
            minLength={2}
            maxLength={60}
            error="Indiquez un pseudo (2 caractères minimum)."
          />
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={120}
            hint="Jamais publié."
            error="Indiquez une adresse complète, par exemple awa@exemple.com."
          />
        </div>
        <Field
          label="Commentaire"
          name="comment"
          multiline
          required
          minLength={10}
          maxLength={1500}
          hint="Relu avant d'être publié."
          error="Écrivez au moins 10 caractères."
        />
        <button type="submit" disabled={status === "sending"} className="key">
          {status === "sending" ? "Envoi en cours…" : "Envoyer le commentaire"}
        </button>
      </form>
      <p
        aria-live="polite"
        className={`mt-4 ${status === "error" ? "text-erreur" : "font-semibold"}`}
      >
        {message}
      </p>
    </section>
  );
}
