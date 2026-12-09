import Link from "next/link";
import { photos } from "@/content/photos";
import type { BlogPost } from "@/content/blog";
import { SiteImage } from "@/components/SiteImage";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <li>
      <Link className="blog-card" href={`/blog/${post.slug}`}>
        <SiteImage photo={photos[post.image]} sizes="(max-width: 700px) 100vw, 360px" />
        <span className="card-copy">
          <small>
            {post.date} · {post.category.replaceAll("-", " ")}
          </small>
          <strong>{post.h1}</strong>
          <span>{post.excerpt}</span>
          <span className="read-more">Read more</span>
        </span>
      </Link>
    </li>
  );
}
