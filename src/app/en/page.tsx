import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import StoriesHome from "@/components/StoriesHome";
import { STORIES_VISIBLE } from "@/lib/stories-config";
import AIPrompt from "@/components/AIPrompt";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yuan-Hsiang (Oliver) Huang | NTU Information Management",
  description:
    "Personal website of Yuan-Hsiang Huang — NTU IM student specializing in Operations Research, Optimization, and Data Science.",
  openGraph: {
    title: "Yuan-Hsiang (Oliver) Huang",
    description: "NTU IM Student · Operations Research · Data Science",
    type: "website",
  },
  alternates: {
    languages: {
      en: "/en",
      "zh-Hant": "/",
    },
  },
};

export default function EnglishHome() {
  return (
    <>
      <div className="container">
        <Navbar />
        <main id="main-content" className="home-main">
          <Hero />
          <About />
          <Projects />
          <Experience />
          {STORIES_VISIBLE && <StoriesHome />}
          <Skills />
          <AIPrompt />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
