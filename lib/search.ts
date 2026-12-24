import lunr from "lunr";
import { getAllPosts, type PostMetadata } from "./mdx";
import { normalizeText } from "./utils";

let cachedIndex: lunr.Index | null = null;
let cachedPosts: PostMetadata[] = [];

export async function buildSearchIndex() {
  if (cachedIndex && process.env.NODE_ENV === "production") {
    return { index: cachedIndex, posts: cachedPosts };
  }

  const posts = await getAllPosts();
  const index = lunr(function () {
    this.ref("slug");
    this.field("title", { boost: 10 });
    this.field("excerpt", { boost: 5 });
    this.field("category", { boost: 3 });
    this.field("tags", { boost: 4 });
    this.field("author");

    posts.forEach((post) => {
      this.add({
        slug: post.slug,
        title: normalizeText(post.title),
        excerpt: normalizeText(post.excerpt),
        category: normalizeText(post.category),
        tags: normalizeText(post.tags.join(" ")),
        author: normalizeText(post.author),
      });
    });
  });

  cachedIndex = index;
  cachedPosts = posts;
  return { index, posts };
}

export async function searchPosts(query: string): Promise<PostMetadata[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const { index, posts } = await buildSearchIndex();
  const normalizedQuery = normalizeText(trimmed);

  // Combine lunr fuzzy/prefix matching and accent-insensitive substring search
  const matchedSlugs = new Set<string>();
  const orderedResults: PostMetadata[] = [];

  try {
    const terms = normalizedQuery
      .split(/\s+/)
      .map((term) => term.replace(/[^a-z0-9-]/g, ""))
      .filter(Boolean);

    if (terms.length > 0) {
      const lunrQuery = terms.map((term) => `${term}*`).join(" ");
      const results = index.search(lunrQuery);
      for (const result of results) {
        const post = posts.find((p) => p.slug === result.ref);
        if (post && !matchedSlugs.has(post.slug)) {
          matchedSlugs.add(post.slug);
          orderedResults.push(post);
        }
      }
    }
  } catch {
    // Fallback below handles any syntax edge cases
  }

  // Always include direct substring matches (accent-insensitive)
  for (const post of posts) {
    if (matchedSlugs.has(post.slug)) continue;
    const haystack = normalizeText(
      [post.title, post.excerpt, post.category, post.author, ...post.tags].join(" ")
    );
    if (haystack.includes(normalizedQuery)) {
      matchedSlugs.add(post.slug);
      orderedResults.push(post);
    }
  }

  return orderedResults;
}
