import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20 md:py-32">
      <h1 className="title title-xl max-w-[14ch]">Fausse note : cette page n&apos;existe pas</h1>
      <p className="mt-6 max-w-[50ch] font-serif text-xl">
        Le texte a peut-être été déplacé, ou l&apos;adresse contient une erreur.
      </p>
      <Link href="/blog" className="lire mt-8 inline-block">
        Voir tous les textes
      </Link>
    </div>
  );
}
