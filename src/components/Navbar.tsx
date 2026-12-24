"use client";

import Link from "next/link";
import type { SiteLocale } from "@/lib/i18n";
import { useAdmissionArticleAccess } from "@/components/AdmissionArticleAccess";
import { BLOG_VISIBLE } from "@/lib/blog-config";
import { STORIES_VISIBLE } from "@/lib/stories-config";
import Controls from "@/components/Controls";

type NavbarProps = {
  locale?: SiteLocale;
  languageHref?: string;
};

export default function Navbar({ locale = "en", languageHref }: NavbarProps) {
  const { registerBlogClick, resetClicks } = useAdmissionArticleAccess();
  const isZh = locale === "zh";
  const home = isZh ? "/" : "/en";
  const navLinks = [
    { href: `${home}#projects`, label: isZh ? "作品" : "Work" },
    { href: `${home}#experience`, label: isZh ? "經歷" : "Experience" },
    ...(BLOG_VISIBLE ? [{ href: isZh ? "/blog" : "/en/blog", label: isZh ? "文章" : "Writing" }] : []),
    ...(STORIES_VISIBLE ? [{ href: isZh ? "/stories" : "/en/stories", label: isZh ? "故事" : "Stories" }] : []),
    { href: isZh ? "/courses" : "/en/courses", label: isZh ? "課程" : "Courses" },
    { href: isZh ? "/hobbies" : "/en/hobbies", label: isZh ? "興趣" : "Hobbies" },
    { href: `${home}#contact`, label: isZh ? "聯絡" : "Contact" },
    { href: "/japanese", label: "Japanese" }, // Chinese-only page, shared by both locales
  ];

  return (
    <header>
      <nav>
        <Link
          href={home}
          className="logo"
          aria-label={isZh ? "Oliver Huang 首頁" : "Oliver Huang home"}
          onClick={resetClicks}
        >
          <span className="logo-mark" aria-hidden="true">OH</span>
          <span>Oliver Huang</span>
        </Link>
        <div className="nav-links">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={link.href === (isZh ? "/blog" : "/en/blog") ? registerBlogClick : resetClicks}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="nav-tools">
          <Link
            href={languageHref ?? (isZh ? "/en" : "/")}
            className="language-link"
            hrefLang={isZh ? "en" : "zh-Hant"}
            aria-label={isZh ? "切換至英文版" : "Switch to Chinese"}
            onClick={resetClicks}
          >
            {isZh ? "EN" : "中文"}
          </Link>
          <Controls locale={locale} />
        </div>
      </nav>
    </header>
  );
}
