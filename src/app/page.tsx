import type { Metadata } from "next";
import About from "@/components/About";
import AIPrompt from "@/components/AIPrompt";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import StoriesHome from "@/components/StoriesHome";
import { STORIES_VISIBLE } from "@/lib/stories-config";

// The site opens in Chinese; the English homepage lives at /en.
export const metadata: Metadata = {
  title: "Oliver Huang｜個人網站",
  description: "Oliver Huang 的個人網站：資訊管理、最佳化、資料科學與軟體工程專案。",
  alternates: {
    languages: {
      "zh-Hant": "/",
      en: "/en",
    },
  },
};

export default function Home() {
  return (
    <div className="container">
      <Navbar locale="zh" />
      <main id="main-content" className="home-main">
        <Hero locale="zh" />
        <About locale="zh" />
        <Projects locale="zh" />
        <Experience locale="zh" />
        {STORIES_VISIBLE && <StoriesHome locale="zh" />}
        <Skills locale="zh" />
        <AIPrompt locale="zh" />
        <Contact locale="zh" />
      </main>
      <Footer locale="zh" />
    </div>
  );
}
