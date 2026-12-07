import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostView from "@/components/PostView";
import { blogPosts, postPath } from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";

// Outlet posts (D-28): /locations/<outlet>/blog/<post>/.
const outletPosts = () => blogPosts.filter((p) => p.outlet);
export const dynamicParams = false;
// shortcut: with no outlet posts, one placeholder keeps `output: export` building (it 404s); harmless once posts exist.
export function generateStaticParams() {
  const ps = outletPosts();
  return ps.length ? ps.map((p) => ({ slug: p.outlet!, post: p.slug })) : [{ slug: "hsr-layout", post: "_none" }];
}

type Props = { params: Promise<{ slug: string; post: string }> };
const find = async (params: Props["params"]) => {
  const { slug, post } = await params;
  return outletPosts().find((p) => p.outlet === slug && p.slug === post);
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  if (!post) return {};
  return createPageMetadata({ title: post.title, description: post.description, path: postPath(post), keywords: post.keywords, image: { url: post.image, alt: post.imageAlt } });
}
export default async function Page({ params }: Props) {
  const post = await find(params);
  if (!post) notFound();
  return <PostView post={post} />;
}
