import type { Metadata } from "next";
import StoriesIndex from "@/components/StoriesIndex";
import StoriesShell from "@/components/StoriesShell";

export const metadata: Metadata = {
  title: "Stories | Oliver Huang",
  description: "100 short stories in Chinese, each with a Japanese expression and explanation.",
  alternates: { languages: { en: "/en/stories", "zh-Hant": "/stories" } },
};

export default function EnglishStoriesPage() {
  return <StoriesShell locale="en" languageHref="/stories"><StoriesIndex locale="en" /></StoriesShell>;
}
