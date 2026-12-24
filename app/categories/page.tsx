import type { Metadata } from "next";
import Link from "next/link";
import Cover from "@/components/Cover";
import PageHeader from "@/components/PageHeader";
import Themes from "@/components/Themes";
import { getAllCategories, getAllPosts } from "@/lib/mdx";
import { postPath } from "@/lib/site";
import { formatDateFr, slugify } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Rubriques",
  description: "Les textes de Téranga Blues par rubrique et par thème.",
  alternates: { canonical: "/categories" },
};

export default async function CategoriesPage() {
  const [categories, posts] = await Promise.all([getAllCategories(), getAllPosts()]);

  return (
    <>
      <PageHeader
        title="Rubriques"
        aside={
          <p>Les rubriques rangent les textes. Les thèmes, plus bas, les relient entre eux.</p>
        }
      />
      <div className="wrap pb-16 md:pb-24">
        <div className="mt-12 md:mt-16">
          {categories.map((category) => {
            const textes = posts.filter((p) => p.category === category.name);
            return (
              <section
                key={category.name}
                id={slugify(category.name)}
                className="grid gap-x-10 gap-y-4 border-t-4 border-ink py-8 lg:grid-cols-[20rem_1fr]"
              >
                <h2 className="title title-lg">{category.name}</h2>
                <div>
                  <ul>
                    {textes.slice(0, 5).map((post) => (
                      <li key={post.slug} className="border-b border-line">
                        <Link
                          href={postPath(post.slug)}
                          className="zoom group grid grid-cols-[6.5rem_1fr] items-center gap-x-6 py-5 sm:grid-cols-[10rem_1fr]"
                        >
                          <Cover
                            src={post.coverImage || "/images/dakar-twilight-pirogue.jpg"}
                            sizes="160px"
                            className="aspect-[4/3]"
                          />
                          <span>
                            <span className="title title-md block decoration-mangue decoration-4 underline-offset-4 group-hover:underline">
                              {post.title}
                            </span>
                            <span className="mt-2 block text-soft">
                              <time dateTime={post.date}>{formatDateFr(post.date)}</time>,{" "}
                              {post.readingTime}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {textes.length > 5 && (
                    <p className="mt-5">
                      <Link href={`/blog?category=${slugify(category.name)}`} className="link">
                        Lire les {textes.length} textes
                      </Link>
                    </p>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        <section className="mt-10 border-t-4 border-ink pt-8 md:mt-16">
          <h2 className="mb-6 text-lg font-semibold">Thèmes</h2>
          <Themes />
        </section>
      </div>
    </>
  );
}
