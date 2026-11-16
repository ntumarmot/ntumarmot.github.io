"use client";

import Link from "next/link";
import { personalInfo } from "@/lib/data";
import type { SiteLocale } from "@/lib/i18n";

export default function Footer({ locale = "en" }: { locale?: SiteLocale }) {
  const isZh = locale === "zh";
  return (
    <footer>
      <div className="footer-main">
        <p>© {new Date().getFullYear()} {personalInfo.name}</p>
        <nav className="footer-links" aria-label={isZh ? "其他頁面" : "More pages"}>
          <Link href={isZh ? "/courses" : "/en/courses"}>{isZh ? "課程" : "Courses"}</Link>
          <Link href={isZh ? "/hobbies" : "/en/hobbies"}>{isZh ? "興趣" : "Hobbies"}</Link>
          <button
            type="button"
            className="party-link"
            onClick={() => document.body.classList.toggle("party")}
          >
            {isZh ? "彩蛋" : "A little surprise"}
          </button>
        </nav>
      </div>
    </footer>
  );
}
