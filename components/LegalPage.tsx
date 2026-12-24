import type { ReactNode } from "react";
import PageHeader from "@/components/PageHeader";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <article>
      <PageHeader title={title}>
        <p className="mt-5">Mise à jour : {updated}</p>
      </PageHeader>
      <div className="wrap py-12 md:py-16">
        <div className="prose">{children}</div>
      </div>
    </article>
  );
}
