import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/mdx";
import { postUrl, site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  return [
    ...["", "/blog", "/categories", "/about", "/privacy", "/terms"].map((path) => ({
      url: `${site.url}${path}`,
    })),
    ...posts.map((post) => ({ url: postUrl(post.slug), lastModified: post.date })),
  ];
}
