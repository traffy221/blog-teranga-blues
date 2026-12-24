import fs from "fs";
import path from "path";
import crypto from "crypto";
import { slugify } from "./utils";
import { getPostBySlug } from "./mdx";

export interface PublicComment {
  id: string;
  author: string;
  comment: string;
  date: string;
}

interface StoredComment extends PublicComment {
  email: string;
  approved: boolean;
}

interface LocalCommentFile {
  slug: string;
  comments: StoredComment[];
}

export interface CommentListResult {
  comments: PublicComment[];
  storage: "supabase" | "local" | "unconfigured";
}

const commentsDirectory = path.resolve(process.cwd(), "content/comments");

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !key) return null;
  return { url, key };
}

export async function resolveCanonicalPostSlug(rawSlug: string): Promise<string | null> {
  const post = await getPostBySlug(rawSlug);
  if (!post) return null;
  const safeKey = slugify(post.slug);
  if (!safeKey || safeKey.length > 160) return null;
  return safeKey;
}

function resolveLocalFilePath(safeSlug: string): string | null {
  if (!/^[a-z0-9-]+$/.test(safeSlug)) return null;
  const target = path.resolve(commentsDirectory, `${safeSlug}.json`);
  if (!target.startsWith(commentsDirectory + path.sep)) return null;
  return target;
}

export async function getCommentsForSlug(rawSlug: string): Promise<CommentListResult> {
  const canonicalSlug = await resolveCanonicalPostSlug(rawSlug);
  if (!canonicalSlug) {
    return { comments: [], storage: getSupabaseConfig() ? "supabase" : "local" };
  }

  const supabase = getSupabaseConfig();
  if (supabase) {
    const endpoint = `${supabase.url}/rest/v1/comments?select=id,author,comment,created_at&slug=eq.${encodeURIComponent(
      canonicalSlug
    )}&approved=eq.true&order=created_at.desc`;

    const res = await fetch(endpoint, {
      headers: {
        apikey: supabase.key,
        Authorization: `Bearer ${supabase.key}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Supabase fetch failed (${res.status})`);
    }

    const rows = (await res.json()) as Array<{
      id: string;
      author: string;
      comment: string;
      created_at: string;
    }>;

    return {
      storage: "supabase",
      comments: rows.map((row) => ({
        id: String(row.id),
        author: row.author,
        comment: row.comment,
        date: row.created_at,
      })),
    };
  }

  // Fallback local JSON strictly for non-production environments or read-only existing files
  const filePath = resolveLocalFilePath(canonicalSlug);
  if (!filePath || !fs.existsSync(filePath)) {
    return {
      comments: [],
      storage: process.env.NODE_ENV === "production" ? "unconfigured" : "local",
    };
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  const parsed = JSON.parse(raw) as LocalCommentFile;

  const comments: PublicComment[] = (parsed.comments || [])
    .filter((c) => c.approved)
    .map(({ id, author, comment, date }) => ({ id, author, comment, date }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return {
    comments,
    storage: process.env.NODE_ENV === "production" ? "unconfigured" : "local",
  };
}

export async function createCommentForSlug(input: {
  slug: string;
  author: string;
  email: string;
  comment: string;
}): Promise<void> {
  const canonicalSlug = await resolveCanonicalPostSlug(input.slug);
  if (!canonicalSlug) {
    throw new Error("POST_NOT_FOUND");
  }

  const cleanAuthor = input.author.trim();
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanComment = input.comment.trim();
  const now = new Date().toISOString();

  const supabase = getSupabaseConfig();
  if (supabase) {
    const endpoint = `${supabase.url}/rest/v1/comments`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: supabase.key,
        Authorization: `Bearer ${supabase.key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        slug: canonicalSlug,
        author: cleanAuthor,
        email: cleanEmail,
        comment: cleanComment,
        // Publié seulement après relecture (colonne « approved » dans Supabase)
        approved: false,
      }),
    });

    if (!res.ok) {
      throw new Error(`Supabase insert failed (${res.status})`);
    }

    return;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("STORAGE_UNCONFIGURED");
  }

  const filePath = resolveLocalFilePath(canonicalSlug);
  if (!filePath) {
    throw new Error("INVALID_SLUG");
  }

  if (!fs.existsSync(commentsDirectory)) {
    fs.mkdirSync(commentsDirectory, { recursive: true });
  }

  let data: LocalCommentFile = { slug: canonicalSlug, comments: [] };
  if (fs.existsSync(filePath)) {
    data = JSON.parse(fs.readFileSync(filePath, "utf-8")) as LocalCommentFile;
  }

  const newComment: StoredComment = {
    id: crypto.randomUUID(),
    author: cleanAuthor,
    email: cleanEmail,
    comment: cleanComment,
    date: now,
    approved: false,
  };

  data.comments.push(newComment);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}
