import { getPostBySlug } from "@/lib/mdx";
import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = "Titre du texte au-dessus du clavier Téranga Blues";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPostBySlug((await params).slug);
  return ogImage(post?.title ?? site.name);
}
