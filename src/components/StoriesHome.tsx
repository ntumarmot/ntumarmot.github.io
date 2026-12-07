import Link from "next/link";
import type { SiteLocale } from "@/lib/i18n";
import { stories, storyHref } from "@/lib/stories";

export default function StoriesHome({ locale = "en" }: { locale?: SiteLocale }) {
  const isZh = locale === "zh";
  const path = isZh ? "/stories" : "/en/stories";

  return (
    <section id="stories" className="stories-home">
      <div className="section-heading">
        <p className="section-eyebrow">{isZh ? "故事" : "Stories"}</p>
        <h2 className="section-title">
          {isZh ? "在日常片刻裡，讀一則短故事。" : "Small stories from everyday moments."}
        </h2>
      </div>
      <p className="stories-home-intro">
        {isZh
          ? "100 則中文短篇，每篇附上一個故事裡用到的日文說法與解釋。"
          : "100 short stories in Chinese, each paired with a Japanese expression and a short explanation."}
      </p>
      <div className="stories-home-list">
        {stories.slice(0, 3).map((story) => (
          <Link className="stories-home-item" href={storyHref(story.id, locale)} key={story.id} lang="zh-Hant">
            <span className="story-number">{String(story.id).padStart(2, "0")}</span>
            <span className="story-home-title">{story.title}</span>
            <span className="story-home-character">{story.character}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
      <Link className="stories-all-link" href={path}>
        {isZh ? "閱讀全部 100 則故事 →" : "Browse all 100 stories →"}
      </Link>
    </section>
  );
}
