"use client";

import { useState, type FormEvent } from "react";
import Honeypot from "@/components/form/Honeypot";
import { sendNetlifyForm } from "@/lib/netlify-forms";

export default function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await sendNetlifyForm("newsletter", form);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="no-print bg-mangue text-encre">
      <div className="wrap grid items-end gap-x-16 gap-y-8 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
        <h2 className="title title-xl max-w-[15ch]">Le prochain texte, par email</h2>
        <form onSubmit={handleSubmit}>
          <p className="mb-7 max-w-[40ch] font-serif text-xl leading-relaxed">
            J&apos;écris quand j&apos;ai quelque chose à dire. Ce jour-là je vous envoie un message,
            rien d&apos;autre.
          </p>
          <Honeypot name="bot-field" />
          <label htmlFor="newsletter-email" className="mb-2 block font-semibold">
            Votre email
          </label>
          <div className="flex flex-col gap-4 sm:flex-row">
            <input
              id="newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              className="min-h-14 min-w-0 flex-1 border-2 border-encre bg-ivoire px-4 text-lg text-encre focus-visible:outline-ebene"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="key min-h-14 !bg-encre !px-7 !text-ivoire hover:!bg-ivoire hover:!text-encre focus-visible:outline-ebene"
            >
              {status === "sending" ? "Inscription…" : "S'inscrire"}
            </button>
          </div>
          <p aria-live="polite" className="mt-3 min-h-6 font-semibold">
            {status === "success" && "Inscription enregistrée. À bientôt."}
            {status === "error" && "L'inscription n'a pas abouti. Réessayez dans un instant."}
          </p>
        </form>
      </div>
    </section>
  );
}
