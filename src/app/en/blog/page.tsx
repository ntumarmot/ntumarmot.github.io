import type { Metadata } from "next";
import { formatDate, getPosts } from "@/lib/blog";
import BlogPostList from "@/components/BlogPostList";

export const metadata: Metadata = {
  title: "Blog | Yuan-Hsiang (Oliver) Huang",
  description: "Notes on optimization, data science, learning, and building things.",
  alternates: { languages: { en: "/en/blog", "zh-Hant": "/blog" } },
};

export default function EnglishBlogIndex() {
  const posts = getPosts("en");

  return (
    <section>
      <h1>Blog</h1>
      <p className="subtitle">
        Notes on optimization, data science, learning, and building things.
      </p>

      {posts.length === 0 ? (
        <p className="bio-text">No posts yet — check back soon.</p>
      ) : (
        <BlogPostList
          posts={posts.map(({ slug, title, date, description }) => ({
            slug,
            title,
            date: formatDate(date, "en"),
            description,
          }))}
          locale="en"
        />
      )}
    </section>
  );
}
