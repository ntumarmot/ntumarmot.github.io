import type { Metadata } from "next";
import Link from "next/link";
import { formatHobbyDate, getHobbyPosts, HOBBY_TAGS } from "@/lib/hobbies";

export const metadata: Metadata = {
  title: "興趣 | Oliver Huang",
  description: "課業與工作以外的興趣與生活記錄。",
  alternates: { languages: { en: "/en/hobbies", "zh-Hant": "/hobbies" } },
};

export default function HobbiesPage() {
  const posts = getHobbyPosts();

  return (
    <section aria-labelledby="hobbies-title">
      <h1 id="hobbies-title">興趣</h1>
      <p className="subtitle">課業與工作以外的興趣與生活記錄。</p>

      <ul className="hobby-tags">
        {HOBBY_TAGS.zh.map((tag) => <li key={tag}>#{tag}</li>)}
      </ul>

      {posts.length > 0 && (
        <div className="post-list">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/hobbies/${post.slug}`}
              className="post-item"
            >
              <span className="exp-date">{formatHobbyDate(post.date)}</span>
              <span className="post-title">{post.title}</span>
              {post.description && (
                <span className="post-desc">{post.description}</span>
              )}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
