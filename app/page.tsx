import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cover from "@/components/Cover";
import HeureDakar from "@/components/HeureDakar";
import NewsletterForm from "@/components/NewsletterForm";
import Octave from "@/components/Octave";
import PostRow from "@/components/PostRow";
import Themes from "@/components/Themes";
import { getAllPosts } from "@/lib/mdx";
import { postPath, site } from "@/lib/site";
import { formatDateFr } from "@/lib/utils";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const posts = await getAllPosts();
  const [lead, ...others] = posts;
  // Un autre texte que celui à la une, présenté par sa phrase forte. Il ne revient pas dans la liste.
  const cite = others.find((p) => p.citation);
  const rest = others.filter((p) => p !== cite).slice(0, 6);

  return (
    <>
      <Octave
        titre="La téranga, c'est ouvrir sa porte. Le blues, c'est ce qu'on tait une fois la porte refermée."
        photo={
          <Image
            src="/images/dakar-twilight-pirogue.jpg"
            alt="Une pirogue échouée sur les rochers face à l'océan, au crépuscule"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[72%_78%]"
          />
        }
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {lead && (
            <Link
              href={postPath(lead.slug)}
              className="key !bg-mangue !text-encre [box-shadow:0_4px_0_#a94f1c]"
            >
              Lire le dernier texte
            </Link>
          )}
          <HeureDakar />
        </div>
      </Octave>

      {lead && (
        <article
          aria-labelledby="dernier-texte"
          className="zoom wrap group relative py-14 md:py-24 lg:grid lg:grid-cols-12 lg:items-end"
        >
          <Cover
            src={lead.coverImage || "/images/dakar-twilight-pirogue.jpg"}
            sizes="(max-width: 1024px) 100vw, 850px"
            className="aspect-[3/2] lg:col-span-8 lg:col-start-1 lg:row-start-1"
          />
          <div className="relative -mt-10 ml-5 border-t-8 border-mangue bg-raised p-6 sm:ml-16 sm:p-10 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:-mb-10 lg:ml-0 lg:mt-0 lg:p-12">
            <p className="text-soft">
              Dernier texte, <time dateTime={lead.date}>{formatDateFr(lead.date)}</time>
            </p>
            <h2 id="dernier-texte" className="title title-lg mt-4">
              <Link
                href={postPath(lead.slug)}
                className="decoration-mangue decoration-[5px] underline-offset-[6px] after:absolute after:inset-0 group-hover:underline"
              >
                {lead.title}
              </Link>
            </h2>
            <p className="mt-5 max-w-[48ch] font-serif text-lg leading-relaxed">{lead.excerpt}</p>
            <p className="mt-6 text-soft">{lead.readingTime}</p>
          </div>
        </article>
      )}

      {cite?.citation && (
        <section className="group relative isolate flex min-h-[min(85svh,46rem)] items-end overflow-hidden bg-ebene text-ivoire">
          {cite.coverImage && (
            <Cover
              src={cite.coverImage}
              sizes="100vw"
              className="zoom !absolute inset-0 -z-20 !bg-ebene"
            />
          )}
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-t from-ebene via-ebene/55 to-ebene/10"
            aria-hidden="true"
          />
          <figure className="wrap py-12 md:py-20">
            <blockquote className="title title-xl max-w-[18ch]">
              « {cite.citation.replace(/[.\s]+$/, "")} »
            </blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href={postPath(cite.slug)}
                className="key !bg-mangue !text-encre [box-shadow:0_4px_0_#a94f1c] after:absolute after:inset-0"
              >
                Lire « {cite.title} »
              </Link>
              <span>
                <time dateTime={cite.date}>{formatDateFr(cite.date)}</time>, {cite.readingTime}
              </span>
            </figcaption>
          </figure>
        </section>
      )}

      {rest.length > 0 && (
        <section className="wrap py-16 md:py-24">
          <h2 className="title title-lg mb-10">À lire aussi</h2>
          {rest.map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
          {posts.length > rest.length + 1 && (
            <p className="border-t border-line pt-6">
              <Link href="/blog" className="link font-semibold">
                Lire les {posts.length} textes
              </Link>
            </p>
          )}
        </section>
      )}

      <section className="wrap grid gap-x-16 gap-y-14 py-16 md:py-28 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="mb-6 text-lg font-semibold">Ce dont on parle ici</h2>
          <Themes />
        </div>
        <div className="border-t-8 border-mangue pt-6 lg:self-start">
          <h2 className="text-lg font-semibold">Qui écrit</h2>
          <p className="mt-4 font-serif text-xl leading-relaxed">
            Papa Daouda Ndiaye, dit Traffy. Tout est parti d&apos;un compte Twitter privé, pour dire
            ce qu&apos;on ressent quand on n&apos;arrive pas à en parler. Le blog a pris la suite.
          </p>
          <p className="mt-5">
            <Link href="/about" className="link font-semibold">
              Lire l&apos;histoire du blog
            </Link>
          </p>
        </div>
      </section>

      <NewsletterForm />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: site.name,
            url: site.url,
            description: site.description,
            inLanguage: "fr",
            author: {
              "@type": "Person",
              name: site.author,
              sameAs: site.socials.map((s) => s.href),
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
