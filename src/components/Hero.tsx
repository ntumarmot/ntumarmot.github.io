"use client";

import Image from "next/image";
import { useState } from "react";
import { personalInfo } from "@/lib/data";
import { personalInfoZh } from "@/lib/data-zh";
import type { SiteLocale } from "@/lib/i18n";

type Destination = "education" | "projects" | "experience" | "writing";

const destinations: Destination[] = [
  "education",
  "projects",
  "experience",
  "writing",
];

export default function Hero({ locale = "en" }: { locale?: SiteLocale }) {
  const isZh = locale === "zh";
  const info = isZh ? personalInfoZh : personalInfo;
  const [active, setActive] = useState<Destination>("projects");
  const places = {
    education: {
      number: "01",
      title: isZh ? "認識 Oliver" : "Meet Oliver",
      detail: isZh ? "臺大資管、學習歷程與專注領域" : "NTU, education, and what I focus on",
      href: "#education",
    },
    projects: {
      number: "02",
      title: isZh ? "探索作品" : "Explore work",
      detail: isZh ? "從工廠排程到資料科學的實作" : "From production scheduling to data science",
      href: "#projects",
    },
    experience: {
      number: "03",
      title: isZh ? "走過的路" : "My journey",
      detail: isZh ? "實習、教學與社團經驗" : "Internships, teaching, and community work",
      href: "#experience",
    },
    writing: {
      number: "04",
      title: isZh ? "閱讀筆記" : "Field notes",
      detail: isZh ? "技術筆記、課程與生活紀錄" : "Notes on technology, classes, and life",
      href: isZh ? "/blog" : "/en/blog",
    },
  };
  const selected = places[active];

  return (
    <section id="top" className="island-hero" aria-labelledby="island-title">
      <div className="island-intro">
        <div className="island-intro-copy">
          <p className="island-eyebrow">OLIVER HUANG / PORTFOLIO</p>
          <h1 id="island-title">
            {isZh ? <>歡迎來到<br />Oliver 的小島</> : <>Welcome to<br />Oliver’s island</>}
          </h1>
          <p className="island-lead">
            {isZh
              ? "用資料、模型與程式，解決真實世界的複雜問題。點選島上的地點，從不同角度認識我。"
              : "Solving real-world problems with data, models, and code. Pick a place on the island to explore my work and story."}
          </p>
          <div className="island-intro-actions">
            <a href="#island-map" className="island-primary-link">
              {isZh ? "開始探索" : "Start exploring"}
              <span aria-hidden="true">↘</span>
            </a>
            <a href="/resume/Oliver-Huang-Resume.pdf" download className="island-text-link">
              {isZh ? "下載履歷 PDF" : "Download résumé (PDF)"}
            </a>
          </div>
        </div>
        <p className="island-intro-note">
          {isZh ? "臺大資訊管理 · 臺北" : "NTU Information Management · Taipei"}
        </p>
      </div>

      <div id="island-map" className="island-map" aria-label={isZh ? "小島導覽" : "Island navigation"}>
        <div className="island-scene">
          <Image
            className="island-art"
            src="/images/oliver-island.webp"
            width={1672}
            height={941}
            priority
            alt={isZh
              ? "海上的綠色小島，有書亭、工作坊、帳篷和碼頭"
              : "A green island at sea with a study pavilion, workshop, tent, and dock"}
          />
          {destinations.map((id) => {
            const place = places[id];
            return (
              <a
                key={id}
                className={`island-marker island-marker-${id}${active === id ? " is-active" : ""}`}
                href={place.href}
                onMouseEnter={() => setActive(id)}
                onFocus={() => setActive(id)}
              >
                <span className="island-marker-number">{place.number}</span>
                <span>{place.title}</span>
                <span className="island-marker-arrow" aria-hidden="true">↗</span>
              </a>
            );
          })}
          <span className="island-scene-caption" aria-hidden="true">
            {isZh ? "一座裝著作品與故事的小島" : "An island of work & stories"}
          </span>
        </div>

        <div className="island-map-footer">
          <div className="island-map-heading">
            <span className="island-map-kicker">{isZh ? "小島地圖" : "ISLAND MAP"}</span>
            <p>{isZh ? "選一個地方，開始認識我。" : "Choose a place to begin."}</p>
          </div>
          <nav className="island-index" aria-label={isZh ? "探索路線" : "Explore the island"}>
            {destinations.map((id) => {
              const place = places[id];
              return (
                <a
                  key={id}
                  className={active === id ? "is-active" : ""}
                  href={place.href}
                  onMouseEnter={() => setActive(id)}
                  onFocus={() => setActive(id)}
                >
                  <span>{place.number}</span> {place.title}
                </a>
              );
            })}
          </nav>
        </div>
        <p className="island-selection" aria-live="polite">
          <span>{selected.number} / {selected.title}</span>
          {selected.detail}
        </p>
      </div>

      <div className="island-profile-strip">
        <p><span>{isZh ? "目前身份" : "Currently"}</span>{info.title} · {info.university}</p>
        <p><span>{isZh ? "專注領域" : "Focus"}</span>{info.subtitle}</p>
        <div className="island-profile-links">
          <a href={info.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={info.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href={`mailto:${info.email}`}>{isZh ? "寄信給我 ↗" : "Email me ↗"}</a>
        </div>
      </div>
    </section>
  );
}
