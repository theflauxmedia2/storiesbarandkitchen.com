import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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

const day = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default function JournalPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
          <div className="absolute inset-0 hero-wash opacity-60" aria-hidden />
          <div className="relative container-site max-w-4xl">
            <p className="eyebrow mb-5">Stories Bar &amp; Kitchen</p>
            <h1 className="headline text-4xl text-foreground md:text-5xl">Journal</h1>
            {blogPosts.length === 0 ? (
              <p className="mt-6 text-base text-muted md:text-lg">New stories from our three outlets are on their way.</p>
            ) : (
              <ul className="mt-12 space-y-12">
                {blogPosts.map((p) => {
                  const o = p.outlet ? outlets.find((x) => x.slug === p.outlet) : undefined;
                  return (
                    <li key={postPath(p)} className="border-t border-line pt-6">
                      <p className="text-sm text-muted">
                        <time dateTime={p.datePublished}>{day(p.datePublished)}</time>
                        {o ? `, Stories ${o.name}` : ""}
                      </p>
                      <h2 className="mt-2 font-display text-2xl text-foreground md:text-3xl">
                        <Link href={postPath(p)} className="hover:underline hover:underline-offset-4">{p.title}</Link>
                      </h2>
                      <p className="mt-3 max-w-prose text-base leading-relaxed text-muted">{p.description}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
