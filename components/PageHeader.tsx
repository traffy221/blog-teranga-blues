import type { ReactNode } from "react";

/**
 * Bandeau de page sur fond vert. `aside` remplit la droite ; `chevauche` laisse
 * de la place en bas pour l'image qui remonte sur le bandeau, à la place de la frise.
 */
export default function PageHeader({
  title,
  before,
  aside,
  chevauche = false,
  children,
}: {
  title: string;
  before?: ReactNode;
  aside?: ReactNode;
  chevauche?: boolean;
  children?: ReactNode;
}) {
  return (
    <header>
      <div className="bg-panel text-ivoire">
        <div
          className={`wrap grid items-end gap-x-14 gap-y-8 pt-12 md:pt-20 ${
            aside ? "lg:grid-cols-[1fr_24rem]" : ""
          } ${chevauche ? "pb-32 md:pb-52" : "pb-12 md:pb-20"}`}
        >
          <div>
            {before}
            <h1 className="title title-xl max-w-[17ch]">{title}</h1>
            {children}
          </div>
          {aside && <div className="font-serif text-xl leading-relaxed">{aside}</div>}
        </div>
      </div>
      {!chevauche && <div className="frise" aria-hidden="true" />}
    </header>
  );
}
