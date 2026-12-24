import Link from "next/link";
import Cover from "@/components/Cover";
import type { PostMetadata } from "@/lib/mdx";
import { postPath } from "@/lib/site";
import { formatDateFr } from "@/lib/utils";

export default function PostRow({
  post,
  level = "h3",
  priority = false,
  grand = false,
}: {
  post: PostMetadata;
  level?: "h2" | "h3";
  priority?: boolean;
  /** Version large, pour ouvrir une liste */
  grand?: boolean;
}) {
  const Heading = level;
  return (
    <article
      className={`zoom group relative grid items-center gap-x-10 gap-y-5 border-t border-line py-8 md:py-10 ${
        grand ? "md:grid-cols-[1fr_1.15fr]" : "sm:grid-cols-[1fr_14rem] lg:grid-cols-[1fr_20rem]"
      }`}
    >
      <div>
        <Heading className={`title max-w-[24ch] ${grand ? "title-lg" : "title-md"}`}>
          <Link
            href={postPath(post.slug)}
            className="decoration-mangue decoration-4 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="mt-3 line-clamp-4 max-w-[62ch] font-serif text-lg leading-relaxed text-soft">
          {post.excerpt}
        </p>
        <p className="mt-4 text-[0.9375rem] text-soft">
          <time dateTime={post.date}>{formatDateFr(post.date)}</time>, {post.category},{" "}
          {post.readingTime}
        </p>
      </div>
      {post.coverImage && (
        <Cover
          src={post.coverImage}
          priority={priority}
          sizes={grand ? "(max-width: 768px) 100vw, 640px" : "(max-width: 640px) 100vw, 320px"}
          className={`-order-1 ${grand ? "aspect-[3/2] md:order-none" : "aspect-[16/9] sm:order-none sm:aspect-[4/3]"}`}
        />
      )}
    </article>
  );
}
