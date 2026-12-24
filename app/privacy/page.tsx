import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Quelles données Téranga Blues enregistre, pourquoi, et comment les faire supprimer.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Politique de confidentialité" updated="décembre 2026">
      <p>
        Aucune donnée personnelle n&apos;est vendue, louée ou cédée à des tiers à des fins
        commerciales.
      </p>
      <h2>Ce qui est enregistré</h2>
      <ul>
        <li>
          <strong>Commentaires :</strong> votre pseudo, votre email et votre texte, conservés chez
          Supabase. Chaque commentaire est relu avant publication. L&apos;email n&apos;est jamais
          affiché.
        </li>
        <li>
          <strong>Contact :</strong> votre message passe par Netlify Forms et sert uniquement à vous
          répondre.
        </li>
        <li>
          <strong>Lettre par email :</strong> votre adresse, enregistrée par Netlify Forms, sert
          uniquement à vous prévenir d&apos;un nouveau texte.
        </li>
        <li>
          <strong>Sur votre appareil :</strong> votre choix de thème clair ou sombre et votre réponse
          sur la mesure d&apos;audience.
        </li>
      </ul>
      <h2>Mesure d&apos;audience</h2>
      <p>
        Google Analytics ne se charge que si vous l&apos;acceptez. Pour revenir sur votre choix,
        effacez les données de ce site dans votre navigateur : la question vous sera posée de nouveau.
      </p>
      <h2>Lecture à voix haute</h2>
      <p>
        Le bouton « Écouter le texte » utilise la voix de votre navigateur. Selon l&apos;appareil,
        celui-ci peut envoyer le texte de l&apos;article à son propre service vocal.
      </p>
      <h2>Vos droits</h2>
      <p>
        Pour consulter, corriger ou supprimer vos données, écrivez à{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> ou utilisez le{" "}
        <Link href="/about#contact">formulaire de contact</Link>.
      </p>
    </LegalPage>
  );
}
