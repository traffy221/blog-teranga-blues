"use client";

import { useId, useState, type ComponentProps, type FormEvent } from "react";

type Props = {
  label: string;
  name: string;
  error: string;
  hint?: string;
  multiline?: boolean;
} & Pick<
  ComponentProps<"input">,
  "type" | "autoComplete" | "minLength" | "maxLength" | "required"
>;

/** Champ avec erreur affichée seulement après interaction (:user-invalid). */
export default function Field({ label, name, error, hint, multiline, type, ...rest }: Props) {
  const id = useId();
  const [invalid, setInvalid] = useState(false);

  const sync = (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setInvalid(e.currentTarget.matches(":user-invalid"));

  const shared = {
    id,
    name,
    className: "field",
    "aria-invalid": invalid,
    "aria-describedby":
      [hint && `${id}-aide`, invalid && `${id}-erreur`].filter(Boolean).join(" ") || undefined,
    onBlur: sync,
    onInvalid: () => setInvalid(true),
    onInput: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (invalid) sync(e);
    },
    ...rest,
  };

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      {multiline ? <textarea rows={6} {...shared} /> : <input type={type ?? "text"} {...shared} />}
      {hint && (
        <p id={`${id}-aide`} className="mt-1.5 text-[0.9375rem] text-soft">
          {hint}
        </p>
      )}
      <p id={`${id}-erreur`} aria-live="polite" className="text-[0.9375rem] text-erreur">
        {invalid && <span className="mt-1.5 block">{error}</span>}
      </p>
    </div>
  );
}
