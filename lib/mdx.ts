import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { normalizeText, slugify } from "./utils";

const postsDirectory = path.join(process.cwd(), "content/posts");

const texte = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : undefined);

export interface PostMetadata {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  category: string;
  tags: string[];
  coverImage?: string;
  /** Phrase forte de l'article, affichée en grand sur l'accueil */
  citation?: string;
  /** Auteur, licence et lien de l'image, exigés par les licences Creative Commons */
  creditImage?: string;
  creditImageUrl?: string;
  /** Description de l'image pour les lecteurs d'écran */
  altImage?: string;
  readingTime: string;
}

export interface Post extends PostMetadata {
  content: string;
}

function isSafePathSegment(value: string): boolean {
  if (!value || value.length > 200) return false;
  if (value.includes("..") || value.includes("/") || value.includes("\\") || value.includes("\0")) {
    return false;
  }
  return true;
}

function formatReadingTimeFr(minutes: number): string {
  const rounded = Math.max(1, Math.round(minutes));
  return `${rounded} min de lecture`;
}

export function getAllPostSlugs(): string[] {
  try {
    if (!fs.existsSync(postsDirectory)) return [];
    const fileNames = fs.readdirSync(postsDirectory);
    return fileNames
      .filter((fileName) => fileName.endsWith(".mdx"))
      .map((fileName) => fileName.replace(/\.mdx$/, ""));
  } catch {
    return [];
  }
}

export async function getPostBySlug(rawSlug: string): Promise<Post | null> {
  try {
    let decodedSlug = rawSlug;
    try {
      decodedSlug = decodeURIComponent(rawSlug);
    } catch {
      return null;
    }

    if (!isSafePathSegment(decodedSlug)) {
      return null;
    }

    const availableSlugs = getAllPostSlugs();
    const targetSafeSlug = slugify(decodedSlug);

    const matchedSlug =
      availableSlugs.find((s) => s === decodedSlug) ??
      availableSlugs.find((s) => s === rawSlug) ??
      availableSlugs.find((s) => slugify(s) === targetSafeSlug);

    if (!matchedSlug) {
      return null;
    }

    const fullPath = path.resolve(postsDirectory, `${matchedSlug}.mdx`);
    if (!fullPath.startsWith(path.resolve(postsDirectory) + path.sep)) {
      return null;
    }

    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);
    // Brouillon : visible en développement, absent du site publié.
    if (data.draft === true && process.env.NODE_ENV === "production") return null;
    const stats = readingTime(content);

    const parsedDate =
      data.date instanceof Date
        ? data.date.toISOString().split("T")[0]
        : typeof data.date === "string" && data.date.trim()
        ? data.date.trim()
        : new Date().toISOString().split("T")[0];

    const parsedTags = Array.isArray(data.tags)
      ? data.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
      : [];

    return {
      slug: matchedSlug,
      title: typeof data.title === "string" && data.title.trim() ? data.title.trim() : "Sans titre",
      date: parsedDate,
      author: typeof data.author === "string" && data.author.trim() ? data.author.trim() : "Traffy",
      excerpt:
        typeof data.excerpt === "string" && data.excerpt.trim()
          ? data.excerpt.trim()
          : content.replace(/\s+/g, " ").trim().substring(0, 160) + "…",
      category:
        typeof data.category === "string" && data.category.trim()
          ? data.category.trim()
          : "Réflexions",
      tags: parsedTags,
      coverImage: typeof data.coverImage === "string" && data.coverImage.trim() ? data.coverImage.trim() : undefined,
      citation: texte(data.citation),
      creditImage: texte(data.creditImage),
      creditImageUrl: texte(data.creditImageUrl),
      altImage: texte(data.altImage),
      readingTime: formatReadingTimeFr(stats.minutes),
      content,
    };
  } catch {
    return null;
  }
}

export async function getAllPosts(): Promise<PostMetadata[]> {
  const slugs = getAllPostSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const post = await getPostBySlug(slug);
      if (!post) return null;
      const { content: _content, ...metadata } = post;
      void _content;
      return metadata;
    })
  );

  return posts
    .filter((post): post is PostMetadata => post !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPostsByCategory(category: string): Promise<PostMetadata[]> {
  const allPosts = await getAllPosts();
  const normalizedTarget = normalizeText(category.trim());
  return allPosts.filter(
    (post) => normalizeText(post.category) === normalizedTarget || slugify(post.category) === slugify(category)
  );
}

export async function getPostsByTag(tag: string): Promise<PostMetadata[]> {
  const allPosts = await getAllPosts();
  const normalizedTarget = normalizeText(tag.trim());
  return allPosts.filter((post) =>
    post.tags.some((t) => normalizeText(t) === normalizedTarget || slugify(t) === slugify(tag))
  );
}

export async function getAllCategories(): Promise<{ name: string; count: number }[]> {
  const allPosts = await getAllPosts();
  const categoryMap = new Map<string, number>();

  allPosts.forEach((post) => {
    const count = categoryMap.get(post.category) || 0;
    categoryMap.set(post.category, count + 1);
  });

  return Array.from(categoryMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "fr"));
}

export async function getAllTags(): Promise<{ name: string; count: number }[]> {
  const allPosts = await getAllPosts();
  const tagMap = new Map<string, number>();

  allPosts.forEach((post) => {
    post.tags.forEach((tag) => {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    });
  });

  return Array.from(tagMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "fr"));
}

export async function getRelatedPosts(slug: string, limit = 3): Promise<PostMetadata[]> {
  const currentPost = await getPostBySlug(slug);
  if (!currentPost) return [];

  const sameCategory = await getPostsByCategory(currentPost.category);
  const filtered = sameCategory.filter((post) => post.slug !== currentPost.slug);

  if (filtered.length >= limit) {
    return filtered.slice(0, limit);
  }

  const allPosts = await getAllPosts();
  const extras = allPosts.filter(
    (post) => post.slug !== currentPost.slug && !filtered.some((p) => p.slug === post.slug)
  );

  return [...filtered, ...extras].slice(0, limit);
}
