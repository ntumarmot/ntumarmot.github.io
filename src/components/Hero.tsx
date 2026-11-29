import { personalInfo } from "@/lib/data";
import { personalInfoZh } from "@/lib/data-zh";
import type { SiteLocale } from "@/lib/i18n";

export default function Hero({ locale = "en" }: { locale?: SiteLocale }) {
  const info = locale === "zh" ? personalInfoZh : personalInfo;
  const isZh = locale === "zh";
  return (
    <section id="top">
      <div className="hero-copy">
        <p className="hero-kicker">
          {isZh ? "臺大資訊管理 · 臺北" : "NTU Information Management · Taipei"}
        </p>
        <h1 className="hero-wordmark">
          <span className="hero-name">Oliver Huang</span>
          <span className="hero-statement">
            {isZh
              ? "用資料、模型與程式，解決真實世界的複雜問題。"
              : "Solving real-world problems with data, models, and code."}
          </span>
        </h1>
        <p className="bio-text">{info.bio}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            {isZh ? "查看代表作品" : "View selected work"}
          </a>
          <a className="button button-secondary" href="/resume/Oliver-Huang-Resume.pdf" download>
            {isZh ? "下載履歷 PDF" : "Download résumé (PDF)"}
          </a>
          <a className="button button-secondary" href={`mailto:${info.email}`}>
            {isZh ? "寄信給我" : "Email me"}
          </a>
        </div>
      </div>

      <aside className="hero-profile" aria-label={isZh ? "個人摘要" : "Profile summary"}>
        <div className="availability">
          <span className="availability-dot" aria-hidden="true" />
          {isZh ? "歡迎實習與研究合作" : "Open to internships & research"}
        </div>
        <dl className="profile-facts">
          <div>
            <dt>{isZh ? "專注領域" : "Focus"}</dt>
            <dd>{info.subtitle}</dd>
          </div>
          <div>
            <dt>{isZh ? "目前身份" : "Currently"}</dt>
            <dd>{info.title} · {info.university}</dd>
          </div>
          <div>
            <dt>{isZh ? "所在地" : "Based in"}</dt>
            <dd>{info.location}</dd>
          </div>
        </dl>
        <p className="profile-links">
          <a href={info.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={info.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
      </aside>
    </section>
  );
}
