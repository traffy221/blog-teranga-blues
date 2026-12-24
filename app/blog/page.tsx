import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import PostRow from "@/components/PostRow";
import { getAllCategories, getAllPosts, getAllTags, type PostMetadata } from "@/lib/mdx";
import { searchPosts } from "@/lib/search";
import { normalizeText, slugify } from "@/lib/utils";

interface BlogPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || "";
const matches = (a: string, b: string) =>
  normalizeText(a) === normalizeText(b) || slugify(a) === slugify(b);

export async function generateMetadata({ searchParams }: BlogPageProps): Promise<Metadata> {
  const params = await searchParams;
  const filtered = Boolean(first(params.category) || first(params.tag) || first(params.search));
  return {
    title: "Textes",
    description: "Tous les essais et chroniques de Téranga Blues, par année, rubrique ou thème.",
    alternates: { canonical: "/blog" },
    robots: filtered ? { index: false, follow: true } : undefined,
  };
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const category = first(params.category);
  const tag = first(params.tag);
  const search = first(params.search);

  const [allPosts, categories, tags] = await Promise.all([
    getAllPosts(),
    getAllCategories(),
    getAllTags(),
  ]);

  let posts = search ? await searchPosts(search) : allPosts;
  if (category) posts = posts.filter((p) => matches(p.category, category));
  if (tag) posts = posts.filter((p) => p.tags.some((t) => matches(t, tag)));

  const filtered = Boolean(category || tag || search);
  const criteres = [
    search && `« ${search} »`,
    category && (categories.find((c) => matches(c.name, category))?.name ?? category),
    tag && `#${tags.find((t) => matches(t.name, tag))?.name ?? tag}`,
  ].filter(Boolean);

  const parAnnee = new Map<string, PostMetadata[]>();
  for (const post of [...posts].sort((a, b) => b.date.localeCompare(a.date))) {
    const annee = post.date.slice(0, 4);
    parAnnee.set(annee, [...(parAnnee.get(annee) ?? []), post]);
  }

  return (
    <>
      <PageHeader
        title="Textes"
        aside={
          allPosts.length > 0 && (
            <p>
              {allPosts.length} {allPosts.length > 1 ? "essais et chroniques" : "texte"} depuis{" "}
              {allPosts.map((p) => p.date.slice(0, 4)).sort()[0]}, du plus récent au plus ancien.
            </p>
          )
        }
      >
        <form action="/blog" role="search" className="mt-8 max-w-xl">
          {category && <input type="hidden" name="category" value={category} />}
          {tag && <input type="hidden" name="tag" value={tag} />}
          <label htmlFor="recherche" className="mb-1.5 block font-semibold">
            Chercher un titre ou un thème
          </label>
          <div className="flex gap-3">
            <input
              key={search}
              id="recherche"
              type="search"
              name="search"
              defaultValue={search}
              className="field min-w-0 flex-1 !border-transparent"
            />
            <button
              type="submit"
              className="key !bg-mangue !text-encre [box-shadow:0_4px_0_#a94f1c]"
            >
              Chercher
            </button>
          </div>
        </form>
      </PageHeader>
      <div className="wrap pb-16 pt-4 md:pb-24 md:pt-8">
        {categories.length > 1 && (
          <nav aria-label="Rubriques" className="mt-8 flex flex-wrap gap-2">
            <Link href="/blog" className="chip" aria-current={!filtered}>
              Tout
            </Link>
            {categories.map((c) => (
              <Link
                key={c.name}
                href={`/blog?category=${slugify(c.name)}`}
                className="chip"
                aria-current={category !== "" && matches(c.name, category)}
              >
                {c.name}
              </Link>
            ))}
          </nav>
        )}

        {filtered && (
          <p className="mt-10" role="status">
            {posts.length} {posts.length > 1 ? "textes" : "texte"} pour{" "}
            <strong>{criteres.join(", ")}</strong>.{" "}
            <Link href="/blog" className="link">
              Tout afficher
            </Link>
          </p>
        )}

        {posts.length === 0 ? (
          <p className="mt-10 max-w-[50ch] font-serif text-xl">
            {filtered
              ? "Aucun texte ne correspond. Essayez un mot plus court ou affichez tout."
              : "Aucun texte publié pour l'instant."}
          </p>
        ) : (
          <div className="mt-12 md:mt-16">
            {[...parAnnee].map(([annee, textes]) => (
              <section key={annee} className="gap-10 lg:grid lg:grid-cols-[13rem_1fr]">
                <h2 className="title title-lg border-t-4 border-ink pb-4 pt-5">{annee}</h2>
                <div className="pb-10">
                  {textes.map((post) => (
                    <PostRow
                      key={post.slug}
                      post={post}
                      level="h3"
                      grand={!filtered && post.slug === allPosts[0].slug}
                      priority={post === posts[0]}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {tags.length > 0 && (
          <nav aria-label="Thèmes" className="border-t border-line pt-8">
            <h2 className="mb-4 font-semibold">Thèmes</h2>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <Link
                  key={t.name}
                  href={`/blog?tag=${slugify(t.name)}`}
                  className="chip"
                  aria-current={tag !== "" && matches(t.name, tag)}
                >
                  #{t.name}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </>
  );
}
