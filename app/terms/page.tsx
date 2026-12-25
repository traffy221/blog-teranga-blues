import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, hébergement et propriété intellectuelle de Téranga Blues.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Mentions légales" updated="décembre 2026">
      <h2>Éditeur</h2>
      <p>
        J&apos;édite et j&apos;écris Téranga Blues, sous le nom de Traffy. Pour me contacter,
        utilisez le <Link href="/about#contact">formulaire de contact</Link>.
      </p>
      <h2>Hébergement</h2>
      <p>Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis.</p>
      <h2>Propriété intellectuelle</h2>
      <p>
        Sauf mention contraire, les textes publiés ici m&apos;appartiennent. Vous pouvez en citer de
        courts passages, avec mon nom, Traffy, et un lien vers l&apos;article.
      </p>
      <h2>Commentaires</h2>
      <p>
        Les lecteurs restent responsables de leurs propos. Je relis les commentaires avant
        publication et je peux refuser un message injurieux ou hors sujet. Voir aussi la{" "}
        <Link href="/privacy">politique de confidentialité</Link>.
      </p>
    </LegalPage>
  );
}
