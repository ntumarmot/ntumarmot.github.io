import HeroGraph from "@/components/HeroGraph";
import { personalInfo } from "@/lib/data";
import { personalInfoZh } from "@/lib/data-zh";
import type { SiteLocale } from "@/lib/i18n";

export default function Hero({ locale = "en" }: { locale?: SiteLocale }) {
  const info = locale === "zh" ? personalInfoZh : personalInfo;
  const isZh = locale === "zh";
  const facts = [
    { label: isZh ? "現在" : "Now", value: `${info.title} · ${info.university}` },
    { label: isZh ? "專注" : "Focus", value: info.subtitle },
    { label: isZh ? "所在" : "Based in", value: info.location },
  ];

  return (
    <section id="top" className="hero">
      <div className="hero-copy">
        <p className="hero-kicker">
          {isZh ? "作業研究 × 資料科學 × 軟體工程" : "Operations research × data science × software"}
        </p>
        <h1 className="hero-title">{info.name}</h1>
        <p className="hero-lede">{info.bio}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="/resume/Oliver-Huang-Resume.pdf" download>
            {isZh ? "下載履歷 PDF" : "Download résumé"}
          </a>
          <a className="button button-secondary" href={`mailto:${info.email}`}>
            {isZh ? "寄信給我" : "Email me"}
          </a>
        </div>
      </div>

      <aside className="hero-panel" aria-label={isZh ? "個人摘要" : "Profile summary"}>
        <HeroGraph />
        <p className="hero-status">
          <span className="hero-status-dot" aria-hidden="true" />
          {isZh ? "歡迎實習與研究合作" : "Open to internships & research"}
        </p>
        <dl className="hero-facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="hero-links">
          <a href={info.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={info.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </p>
      </aside>
    </section>
  );
}
