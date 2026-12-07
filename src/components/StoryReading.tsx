import Link from "next/link";
import type { SiteLocale } from "@/lib/i18n";
import type { Story } from "@/lib/stories";
import { storyHref, stories } from "@/lib/stories";

export default function StoryReading({ story, locale }: { story: Story; locale: SiteLocale }) {
  const isZh = locale === "zh";
  const index = stories.findIndex((item) => item.id === story.id);
  const previous = stories[index - 1];
  const next = stories[index + 1];

  return (
    <article className="story-reading" lang="zh-Hant">
      <Link className="story-back" href={isZh ? "/stories" : "/en/stories"}>
        {isZh ? "← 全部故事" : "← All stories"}
      </Link>
      <header className="story-reading-header">
        <p className="story-reading-meta">{isZh ? "故事" : "Story"} {String(story.id).padStart(2, "0")} / 100 · {story.character}</p>
        <h1>{story.title}</h1>
      </header>
      <div className="story-body">
        {story.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
      <aside className="story-term">
        <h2>{isZh ? "故事裡的日文" : "Japanese in this story"}</h2>
        <p className="story-term-word" lang="ja">{story.term}</p>
        <p>{story.explanation}</p>
      </aside>
      <nav className="story-pagination" aria-label={isZh ? "故事導覽" : "Story navigation"}>
        {previous ? <Link href={storyHref(previous.id, locale)}>← {previous.title}</Link> : <span />}
        {next ? <Link href={storyHref(next.id, locale)}>{next.title} →</Link> : <span />}
      </nav>
    </article>
  );
}
