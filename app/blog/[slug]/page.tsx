import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import CommentSection from "@/components/CommentSection";
import Cover from "@/components/Cover";
import ListenButton from "@/components/ListenButton";
import Logo from "@/components/Logo";
import NewsletterForm from "@/components/NewsletterForm";
import PageHeader from "@/components/PageHeader";
import PostRow from "@/components/PostRow";
import ReadingProgress from "@/components/ReadingProgress";
import ShareButtons from "@/components/ShareButtons";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/mdx";
import { postPath, postUrl, site } from "@/lib/site";
import { formatDateFr, slugify } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    alternates: { canonical: postPath(post.slug) },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      locale: "fr_SN",
      siteName: site.name,
      url: postPath(post.slug),
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPostBySlug((await params).slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post.slug, 3);
  const url = postUrl(post.slug);

  return (
    <>
      <ReadingProgress />
      <article>
        <PageHeader
          title={post.title}
          chevauche
          before={
            <p className="mb-5">
              <Link
                href={`/blog?category=${slugify(post.category)}`}
                className="font-semibold underline decoration-mangue decoration-2 underline-offset-4 hover:decoration-4"
              >
                {post.category}
              </Link>
              , <time dateTime={post.date}>{formatDateFr(post.date)}</time>, {post.readingTime}
            </p>
          }
        >
          <p className="mt-6 max-w-[58ch] font-serif text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            {post.excerpt}
          </p>
        </PageHeader>

        <figure className="wrap relative -mt-20 md:-mt-36">
          <Cover
            src={post.coverImage || "/images/dakar-blues-piano.jpg"}
            sizes="(max-width: 1280px) 100vw, 1184px"
            priority
            alt={post.altImage}
            className="aspect-[4/3] sm:aspect-[2/1]"
          />
          {post.creditImage && (
            <figcaption className="mt-3 text-sm text-soft">
              Photo :{" "}
              {post.creditImageUrl ? (
                <a
                  href={post.creditImageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  {post.creditImage}
                </a>
              ) : (
                post.creditImage
              )}
            </figcaption>
          )}
        </figure>

        <div className="wrap mt-10 grid gap-x-14 gap-y-8 md:mt-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <div className="no-print lg:sticky lg:top-24 lg:self-start">
            <p className="mb-5">
              Par <strong className="font-bold">{post.author}</strong>
            </p>
            <ListenButton targetId="texte" />
          </div>

          <div className="max-w-[46rem]">
            <div id="texte" className="prose lettrine">
              <MDXRemote
                source={post.content}
                options={{
                  mdxOptions: {
                    // Markdown simple : un « < » ou une « { » tapés dans le CMS ne cassent pas la page.
                    format: "md",
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [rehypeSlug],
                  },
                }}
              />
            </div>
            <Logo className="mt-12 h-8 w-auto" />

            <div className="no-print mt-12 space-y-6 border-t border-line pt-8">
              <ShareButtons title={post.title} url={url} />
              {post.tags.length > 0 && (
                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                  {post.tags.map((tag) => (
                    <li key={tag}>
                      <Link href={`/blog?tag=${slugify(tag)}`} className="link">
                        #{tag}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-16 md:mt-24">
              <CommentSection slug={post.slug} />
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="no-print wrap py-16 md:py-24">
          <h2 className="title title-lg mb-8">Continuer la lecture</h2>
          {related.map((p, i) => (
            <PostRow key={p.slug} post={p} grand={i === 0} />
          ))}
        </section>
      )}
      <NewsletterForm />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            inLanguage: "fr",
            articleSection: post.category,
            keywords: post.tags.join(", "),
            image: new URL(post.coverImage || "/images/dakar-blues-piano.jpg", site.url).href,
            mainEntityOfPage: url,
            author: { "@type": "Person", name: post.author, url: `${site.url}/about` },
            publisher: { "@type": "Organization", name: site.name, url: site.url },
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
