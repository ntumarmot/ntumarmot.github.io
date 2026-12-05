"use client";

import Link from "next/link";
import { useAdmissionArticleAccess } from "@/components/AdmissionArticleAccess";
import { ADMISSION_ARTICLE_SLUG } from "@/lib/admission-article";

type PostSummary = {
  slug: string;
  title: string;
  date: string;
  description: string;
};

export default function BlogPostList({
  posts,
  locale,
}: {
  posts: PostSummary[];
  locale: "zh" | "en";
}) {
  const { unlocked } = useAdmissionArticleAccess();

  return (
    <div className="post-list">
      {posts
        .filter((post) => post.slug !== ADMISSION_ARTICLE_SLUG || unlocked)
        .map((post) => (
          <Link
            key={post.slug}
            href={`${locale === "zh" ? "/blog" : "/en/blog"}/${post.slug}`}
            className="post-item"
          >
            <span className="exp-date">{post.date}</span>
            <span className="post-title">{post.title}</span>
            {post.description && <span className="post-desc">{post.description}</span>}
          </Link>
        ))}
    </div>
  );
}
