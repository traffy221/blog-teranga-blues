import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Cover from "@/components/Cover";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "L'histoire de Téranga Blues (#221) et comment écrire à Papa Daouda Ndiaye (Traffy).",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="La chaleur de la Téranga, la lucidité du blues"
        aside={<p>Un blog d&apos;essais écrit à Dakar par Papa Daouda Ndiaye, dit Traffy.</p>}
      />
      <div className="wrap py-14 md:py-20">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="prose lettrine">
            <p>
              <strong>Téranga Blues</strong>, qui porte l&apos;indicatif <strong>#221</strong>, est
              né d&apos;un besoin simple : reprendre la parole pour penser notre époque avec
              sincérité, loin du vacarme et du paraître.
            </p>
            <p>
              Les essais publiés ici croisent l&apos;intime et le collectif : les coups de blues
              qu&apos;on tait trop souvent, l&apos;empathie entre amis, la responsabilité des élites
              et la manière dont la jeunesse sénégalaise cherche sa voie.
            </p>
            <blockquote>
              La vie c&apos;est comme un piano, il faut jouer sur les touches blanches comme sur les
              touches noires pour former une belle harmonie.
            </blockquote>
            <p>
              Chaque texte est pensé comme une lettre ouverte : pas de leçons de morale, mais une
              invitation à lire lentement, à débattre avec respect et à rester humain.
            </p>
            <p>Papa Daouda Ndiaye (Traffy), Dakar</p>
          </div>
          <div>
            <Cover
              src="/images/dakar-blues-piano.jpg"
              alt="Touches d'un vieux piano éclairées par une lumière dorée"
              sizes="(max-width: 1024px) 100vw, 520px"
              priority
              className="aspect-[4/3] lg:aspect-[4/5]"
            />
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <section aria-labelledby="nom" className="grid lg:grid-cols-[7fr_5fr]">
        <h2 id="nom" className="sr-only">
          D&apos;où vient le nom
        </h2>
        <div className="border-y border-line px-[clamp(1.25rem,4vw,4.5rem)] py-14 md:py-24">
          <h3 className="title title-xl text-touche">Téranga</h3>
          <p className="mt-5 max-w-[42ch] font-serif text-xl leading-relaxed">
            L&apos;hospitalité, en wolof. Accueillir l&apos;autre, l&apos;écouter, lui faire une
            place. Sept lettres, comme les sept touches blanches d&apos;une octave.
          </p>
        </div>
        <div className="bg-ebene px-[clamp(1.25rem,4vw,4.5rem)] py-14 text-ivoire md:py-24">
          <h3 className="title title-xl text-mangue">Blues</h3>
          <p className="mt-5 max-w-[36ch] font-serif text-xl leading-relaxed">
            Ce qui pèse et qu&apos;on finit par dire. Cinq lettres, comme les cinq touches noires.
          </p>
          <p className="mt-6">
            <Link
              href="/"
              className="font-semibold underline decoration-mangue decoration-2 underline-offset-4 hover:decoration-4"
            >
              Jouer du piano sur l&apos;accueil
            </Link>
          </p>
        </div>
      </section>

      <section id="contact" className="border-t border-line bg-raised">
        <div className="wrap grid gap-x-16 gap-y-8 py-14 md:py-20 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <h2 className="title title-lg">Écrire à l&apos;auteur</h2>
            <p className="mt-4 max-w-[40ch] font-serif text-lg leading-relaxed">
              Une réaction à un texte, une idée, une envie d&apos;échanger ? Votre message arrive
              directement chez Traffy.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
