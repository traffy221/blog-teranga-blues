import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Cover from "@/components/Cover";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description: "Je suis Traffy. Pourquoi j'écris, d'où vient Téranga Blues et comment m'écrire.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="La chaleur de la Téranga, la lucidité du blues"
        aside={<p>Moi c&apos;est Traffy. J&apos;écris depuis Dakar.</p>}
      />
      <div className="wrap py-14 md:py-20">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="prose lettrine">
            <p>
              Je suis juste un mec du 21e siècle qui subit ce que nous tous subissons, mais à des
              échelles différentes. Écrire, c&apos;est ce qui me faisait plaisir avant, ce qui me
              permettait de vivre en étant épanoui. Puis l&apos;envie est partie, sans prévenir.
            </p>
            <p>
              J&apos;ai recommencé petit à petit, avec un compte Twitter privé. J&apos;y disais ce
              que je ressentais et ça m&apos;a beaucoup aidé. En 2022, j&apos;ai publié « Ciel noir
              », sur la tristesse et les amis qui savent écouter. Après, trois ans d&apos;absence...
              Je suis revenu avec un nouveau design et un nouveau nom :{" "}
              <strong>Téranga Blues</strong>.
            </p>
            <p>
              Ici, je parle de ce qu&apos;on vit : les coups de blues, l&apos;empathie, ce truc qui
              manque à certains. Je parle aussi du Sénégal d&apos;aujourd&apos;hui, de la jeunesse
              et de ces adultes censés montrer l&apos;exemple.
            </p>
            <blockquote>
              La vie c&apos;est comme un piano, il faut jouer sur les touches blanches comme sur les
              touches noires pour former une belle harmonie.
            </blockquote>
            <p>
              Je n&apos;ai pas de mode d&apos;emploi à donner, et la morale bien-pensante, très peu
              pour moi. Je dis ce que je pense, sincèrement. Si tu te reconnais dans un texte, tant
              mieux. Si tu n&apos;es pas d&apos;accord, écris-moi, on en parle.
            </p>
            <p>Traffy</p>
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
            C&apos;est l&apos;hospitalité, en wolof. Ouvrir sa porte, écouter l&apos;autre et se
            mettre à sa place. Sept lettres, comme les sept touches blanches du piano.
          </p>
        </div>
        <div className="bg-ebene px-[clamp(1.25rem,4vw,4.5rem)] py-14 text-ivoire md:py-24">
          <h3 className="title title-xl text-mangue">Blues</h3>
          <p className="mt-5 max-w-[36ch] font-serif text-xl leading-relaxed">
            C&apos;est ce qui pèse et qu&apos;on n&apos;arrive pas toujours à dire. Cinq lettres,
            comme les cinq touches noires.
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
            <h2 className="title title-lg">M&apos;écrire</h2>
            <p className="mt-4 max-w-[40ch] font-serif text-lg leading-relaxed">
              Un texte t&apos;a parlé, tu n&apos;es pas d&apos;accord, ou tu as juste besoin de
              discuter ? Écris-moi, c&apos;est moi qui lis les messages.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
