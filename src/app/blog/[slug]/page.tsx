import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostView from "@/components/PostView";
import { blogPosts, postPath } from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";

// Brand-wide posts only; outlet posts live under /locations/<outlet>/blog/.
const brandPosts = () => blogPosts.filter((p) => !p.outlet);
export const dynamicParams = false;
// shortcut: with no posts, one placeholder slug keeps `output: export` building (it 404s); harmless once posts exist.
export function generateStaticParams() {
  const ps = brandPosts();
  return ps.length ? ps.map(({ slug }) => ({ slug })) : [{ slug: "_none" }];
}

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = brandPosts().find((p) => p.slug === slug);
  if (!post) return {};
  return createPageMetadata({ title: post.title, description: post.description, path: postPath(post), keywords: post.keywords, image: { url: post.image, alt: post.imageAlt } });
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = brandPosts().find((p) => p.slug === slug);
  if (!post) notFound();
  return <PostView post={post} />;
}
