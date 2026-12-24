import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoriesIndex from "@/components/StoriesIndex";
import StoriesShell from "@/components/StoriesShell";
import { STORIES_VISIBLE } from "@/lib/stories-config";

export const metadata: Metadata = {
  title: "Stories | Oliver Huang",
  description: "100 short stories in Chinese, each with a Japanese expression and explanation.",
  alternates: { languages: { en: "/en/stories", "zh-Hant": "/stories" } },
};

export default function EnglishStoriesPage() {
  if (!STORIES_VISIBLE) notFound();
  return <StoriesShell locale="en" languageHref="/stories"><StoriesIndex locale="en" /></StoriesShell>;
}
