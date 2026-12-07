import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoriesShell from "@/components/StoriesShell";
import StoryReading from "@/components/StoryReading";
import { getStory, stories } from "@/lib/stories";

export function generateStaticParams() {
  return stories.map((story) => ({ id: String(story.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const story = getStory(id);
  return {
    title: story ? `${story.title} | 故事 | Oliver Huang` : "故事 | Oliver Huang",
    description: story?.body[0],
    alternates: { languages: { en: `/en/stories/${id}`, "zh-Hant": `/stories/${id}` } },
  };
}

export default async function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const story = getStory(id);
  if (!story) notFound();
  return <StoriesShell locale="zh" languageHref={`/en/stories/${id}`}><StoryReading story={story} locale="zh" /></StoriesShell>;
}
