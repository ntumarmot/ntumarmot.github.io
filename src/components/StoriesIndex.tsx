import Link from "next/link";
import type { SiteLocale } from "@/lib/i18n";
import { stories, storyHref } from "@/lib/stories";

export default function StoriesIndex({ locale }: { locale: SiteLocale }) {
  const isZh = locale === "zh";
  return (
    <section className="stories-index">
      <p className="section-eyebrow">{isZh ? "短篇故事集" : "Short story collection"}</p>
      <h1>{isZh ? "故事" : "Stories"}</h1>
      <p className="stories-lead">
        {isZh
          ? "100 則關於日常與相遇的短篇。每篇故事後面，還有一句日文用語和它在文中的意思。"
          : "100 short stories about everyday life and encounters. Each story includes a Japanese expression and an explanation. Stories are in Chinese."}
      </p>
      <ol className="stories-grid">
        {stories.map((story) => (
          <li key={story.id}>
            <Link href={storyHref(story.id, locale)} lang="zh-Hant">
              <span className="story-number">{String(story.id).padStart(2, "0")}</span>
              <span className="story-list-title">{story.title}</span>
              <span className="story-list-character">{story.character}</span>
              <span className="story-list-preview">{story.body[0]}</span>
              <span className="story-list-read">{isZh ? "閱讀故事 →" : "Read story →"}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
