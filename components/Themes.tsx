import Link from "next/link";
import { getAllTags } from "@/lib/mdx";
import { slugify } from "@/lib/utils";

/** Les thèmes du blog, composés en grand comme une phrase. */
export default async function Themes() {
  const tags = await getAllTags();
  if (tags.length === 0) return null;
  return (
    <ul className="title title-lg flex flex-wrap gap-x-[0.7em] gap-y-[0.25em]">
      {tags.map((t) => (
        <li key={t.name}>
          <Link
            href={`/blog?tag=${slugify(t.name)}`}
            className="inline-block py-1 decoration-mangue decoration-[5px] underline-offset-[7px] first-letter:uppercase hover:underline"
          >
            {t.name}
            {t.count > 1 && (
              <span className="ml-1 align-super font-sans text-base text-soft">{t.count}</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
