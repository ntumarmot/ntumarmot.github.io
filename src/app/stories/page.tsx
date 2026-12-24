import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoriesIndex from "@/components/StoriesIndex";
import StoriesShell from "@/components/StoriesShell";
import { STORIES_VISIBLE } from "@/lib/stories-config";

export const metadata: Metadata = {
  title: "故事 | Oliver Huang",
  description: "100 則中文短篇故事，每篇附上日文用語與解釋。",
  alternates: { languages: { en: "/en/stories", "zh-Hant": "/stories" } },
};

export default function StoriesPage() {
  if (!STORIES_VISIBLE) notFound();
  return <StoriesShell locale="zh" languageHref="/en/stories"><StoriesIndex locale="zh" /></StoriesShell>;
}
