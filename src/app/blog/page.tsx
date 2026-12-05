import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PostCard from "@/components/PostCard";
import { outlets } from "@/data/outlets";
import { blogPosts, postPath } from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Journal",
  description: "Notes from Stories Bar & Kitchen in HSR Layout, Nagarbhavi and Rajajinagar: food, drinks, music nights and celebrations in Bengaluru.",
  path: "/blog",
  // Until the first post is published the page is empty: keep it out of search results.
  noIndex: blogPosts.length === 0,
});

export default function JournalPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
          <div className="absolute inset-0 hero-wash opacity-60" aria-hidden />
          {/* WHY the inner div: .container-site sets max-width itself and wins over a max-w-* utility on the same element. */}
          <div className="relative container-site">
            <div className="max-w-4xl">
              <p className="eyebrow mb-5">Stories Bar &amp; Kitchen</p>
              <h1 className="headline text-4xl text-foreground md:text-5xl">Journal</h1>
              {blogPosts.length === 0 ? (
                <p className="mt-6 text-base text-muted md:text-lg">New stories from our three outlets are on their way.</p>
              ) : (
                <ul className="mt-12 space-y-12">
                  {blogPosts.map((p) => {
                    const o = p.outlet ? outlets.find((x) => x.slug === p.outlet) : undefined;
                    return (
                      <li key={postPath(p)} className="border-t border-line pt-8">
                        <PostCard post={p} place={o ? `Stories ${o.name}` : undefined} />
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
