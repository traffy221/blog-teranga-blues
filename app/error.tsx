"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap py-20 md:py-32">
      <h1 className="title title-xl max-w-[14ch]">La page n&apos;a pas pu s&apos;afficher</h1>
      <p className="mt-6 max-w-[50ch] font-serif text-xl">
        Le problème vient du site, pas de vous. Réessayez dans un instant.
      </p>
      <button type="button" onClick={reset} className="key mt-8">
        Réessayer
      </button>
    </div>
  );
}
