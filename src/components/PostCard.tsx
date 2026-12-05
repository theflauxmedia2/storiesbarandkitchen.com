import Image from "next/image";
import Link from "next/link";
import { formatDate, postPath, type BlogPost } from "@/lib/blog";

// One post in a list (/blog/ and an outlet page's "From the journal"): photo, date, title, summary.
// The title link is stretched over the whole card, so the photo is clickable without a second, duplicate link.
export default function PostCard({ post, place, level: H = "h2" }: { post: BlogPost; place?: string; level?: "h2" | "h3" }) {
  return (
    <article className="group relative grid gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center md:gap-10">
      <div className="overflow-hidden">
        <Image
          src={post.image}
          alt={post.imageAlt}
          width={1200}
          height={800}
          sizes="(min-width: 768px) 360px, 100vw"
          className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div>
        <p className="text-sm text-muted">
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
          {place ? `, ${place}` : ""}
        </p>
        <H className="mt-2 font-display text-2xl text-foreground md:text-3xl">
          <Link href={postPath(post)} className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4">
            {post.title}
          </Link>
        </H>
        <p className="mt-3 max-w-prose text-base leading-relaxed text-muted">{post.description}</p>
      </div>
    </article>
  );
}
