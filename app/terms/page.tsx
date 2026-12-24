import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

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
        Téranga Blues (#221) est édité et rédigé par Papa Daouda Ndiaye (Traffy). Contact :{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h2>Hébergement</h2>
      <p>Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis.</p>
      <h2>Propriété intellectuelle</h2>
      <p>
        Sauf mention contraire, les textes publiés ici appartiennent à leur auteur. Les courtes
        citations sont autorisées avec le nom de l&apos;auteur et un lien vers l&apos;article.
      </p>
      <h2>Commentaires</h2>
      <p>
        Les lecteurs restent responsables de leurs propos. Les commentaires sont relus avant
        publication ; un message injurieux ou hors sujet peut être refusé. Voir aussi la{" "}
        <Link href="/privacy">politique de confidentialité</Link>.
      </p>
    </LegalPage>
  );
}
