import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BlogButtons, Linked } from "@/components/BlogBits";
import { ButtonLink } from "@/components/Button";
import { outlets } from "@/data/outlets";
import { blogPosts, formatDate, postPath, type BlogPost } from "@/lib/blog";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

// One post, brand-wide (/blog/<slug>/) or for an outlet (/locations/<outlet>/blog/<slug>/). Same look as the site's
// long-form pages (PolicyPage): hero wash, eyebrow, display headings, readable measure.
export default function PostView({ post }: { post: BlogPost }) {
  const outlet = post.outlet ? outlets.find((o) => o.slug === post.outlet) : undefined;
  const url = absoluteUrl(postPath(post));
  const more = blogPosts.filter((p) => p.slug !== post.slug && p.outlet === post.outlet).slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    image: `${SITE_URL}${post.image}`,
    mainEntityOfPage: url,
    keywords: post.keywords.join(", "),
    publisher: { "@type": "Organization", name: "Stories Bar & Kitchen", url: `${SITE_URL}/` },
    ...(outlet ? { about: { "@id": `${SITE_URL}/locations/${outlet.slug}/#restaurant` } } : {}),
  };

  return (
    <>
      <Navbar />
      <main>
        <article className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
          <div className="absolute inset-0 hero-wash opacity-60" aria-hidden />
          {/* WHY the inner div: .container-site sets max-width itself and wins over a max-w-* utility on the same element. Text columns are capped at ~70 characters. */}
          <div className="relative container-site">
            <div className="max-w-4xl">
              <p className="eyebrow mb-5">
                {outlet ? (
                  <Link href={`/locations/${outlet.slug}/`} className="hover:text-foreground">{`Stories ${outlet.name}`}</Link>
                ) : (
                  "Stories Journal"
                )}
              </p>
              <h1 className="headline text-4xl text-foreground md:text-5xl">{post.title}</h1>
              <p className="mt-4 text-sm text-muted">
                <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, images unoptimized site-wide */}
              <img src={post.image} alt={post.imageAlt} width={1600} height={900} className="mt-10 aspect-[16/9] w-full object-cover" />
              <div className="mt-10 space-y-10">
                {post.sections.map((s) => (
                  <section key={s.heading} className="border-t border-line pt-6">
                    <h2 className="font-display text-2xl text-foreground md:text-3xl">{s.heading}</h2>
                    <div className="mt-4 max-w-[37rem] space-y-4 text-base leading-relaxed text-muted md:text-lg">
                      {s.paragraphs.map((t) => <p key={t}><Linked text={t} /></p>)}
                    </div>
                    {s.list && (
                      <ul className="mt-4 max-w-[37rem] list-disc space-y-2 pl-5 text-base leading-relaxed text-muted marker:text-accent md:text-lg">
                        {s.list.map((t) => <li key={t}><Linked text={t} /></li>)}
                      </ul>
                    )}
                    <BlogButtons buttons={s.buttons} />
                  </section>
                ))}
              </div>
              <div className="mt-12 flex flex-wrap gap-4">
                {/* The last section may already end with a booking button (D-55): don't show two in a row. */}
                {outlet && !post.sections.slice(-1).some((s) => s.buttons?.some((b) => b.url.includes("reservego.co"))) && <ButtonLink href={outlet.reservationUrl} external>Book a table at Stories {outlet.name}</ButtonLink>}
                <ButtonLink href="/blog/" variant="secondary">All journal posts</ButtonLink>
              </div>
              {more.length > 0 && (
                <nav aria-label="More from the journal" className="mt-16 border-t border-line pt-6">
                  <p className="eyebrow mb-4">More from the journal</p>
                  <ul className="space-y-3">
                    {more.map((p) => (
                      <li key={p.slug}>
                        <Link href={postPath(p)} className="font-display text-xl text-foreground hover:underline hover:underline-offset-4">{p.title}</Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      </main>
      <Footer />
    </>
  );
}
