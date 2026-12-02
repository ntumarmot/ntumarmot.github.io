"use client";

import { personalInfo } from "@/lib/data";
import type { SiteLocale } from "@/lib/i18n";

export default function Footer({ locale = "en" }: { locale?: SiteLocale }) {
  const isZh = locale === "zh";
  return (
    <footer>
      <div className="footer-main">
        <p>© {new Date().getFullYear()} {personalInfo.name}</p>
        <div className="footer-links">
          <button
            type="button"
            className="party-link"
            onClick={() => document.body.classList.toggle("party")}
          >
            {isZh ? "彩蛋" : "A little surprise"}
          </button>
        </div>
      </div>
    </footer>
  );
}
