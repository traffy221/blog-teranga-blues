"use client";

import { useState, type FormEvent } from "react";
import Field from "@/components/form/Field";
import Honeypot from "@/components/form/Honeypot";
import { sendNetlifyForm } from "@/lib/netlify-forms";
import { site } from "@/lib/site";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [round, setRound] = useState(0);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await sendNetlifyForm("contact", form);
      setRound((n) => n + 1);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form key={round} onSubmit={handleSubmit} className="space-y-5">
      <Honeypot name="bot-field" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom" name="name" autoComplete="name" required minLength={2} error="Indiquez votre nom (2 caractères minimum)." />
        <Field label="Email" name="email" type="email" autoComplete="email" required error="Indiquez une adresse complète, par exemple awa@exemple.com." />
      </div>
      <Field label="Objet" name="subject" required minLength={3} error="Indiquez un objet (3 caractères minimum)." />
      <Field label="Message" name="message" multiline required minLength={10} error="Écrivez au moins 10 caractères." />

      <button type="submit" disabled={status === "sending"} className="key">
        {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
      </button>
      <p aria-live="polite" className={status === "error" ? "text-erreur" : "font-semibold"}>
        {status === "success" && "Message envoyé. Merci, je vous réponds dès que possible."}
        {status === "error" &&
          `Le message n'est pas parti. Réessayez, ou écrivez à ${site.email}.`}
      </p>
    </form>
  );
}
