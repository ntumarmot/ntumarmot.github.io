import storiesData from "../../akari-stories.json";
import { STORIES_VISIBLE } from "@/lib/stories-config";

export type Story = {
  id: number;
  title: string;
  character: string;
  body: string[];
  term: string;
  explanation: string;
};

export const stories: Story[] = STORIES_VISIBLE ? storiesData : [];

export function getStory(id: string): Story | undefined {
  if (!/^[1-9]\d*$/.test(id)) return undefined;
  return stories.find((story) => story.id === Number(id));
}

export function storyHref(id: number, locale: "zh" | "en") {
  return `${locale === "zh" ? "/stories" : "/en/stories"}/${id}`;
}
