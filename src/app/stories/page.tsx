import type { Metadata } from "next";
import StoriesIndex from "@/components/StoriesIndex";
import StoriesShell from "@/components/StoriesShell";

export const metadata: Metadata = {
  title: "故事 | 黃元翔（Oliver Huang）",
  description: "100 則中文短篇故事，每篇附上日文用語與解釋。",
  alternates: { languages: { en: "/en/stories", "zh-Hant": "/stories" } },
};

export default function StoriesPage() {
  return <StoriesShell locale="zh" languageHref="/en/stories"><StoriesIndex locale="zh" /></StoriesShell>;
}
