import Link from "next/link";
import { experience } from "@/lib/data";
import { experienceZh } from "@/lib/data-zh";
import type { SiteLocale } from "@/lib/i18n";

export default function Experience({ locale = "en" }: { locale?: SiteLocale }) {
  const isZh = locale === "zh";
  const items = isZh ? experienceZh : experience;
  return (
    <section id="experience">
      <div className="section-heading">
        <p className="section-eyebrow">{isZh ? "經歷" : "Experience"}</p>
        <h2 className="section-title">
          {isZh ? "在研究、教學與實作中持續累積。" : "Learning through research, teaching, and practice."}
        </h2>
      </div>

      <div className="experience-list">
        {items.map((item) => (
          <article key={item.org} className="experience-item">
            <p className="exp-date">{item.period}</p>
            <div className="experience-content">
              <h3>{item.org}</h3>
              <p className="exp-org">{item.role} · {item.location}</p>
              {item.bullets.length > 0 && (
                <ul className="exp-details">
                  {item.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
                </ul>
              )}
              {"resourceUrl" in item && typeof item.resourceUrl === "string" && (
                <p className="experience-resource">
                  {item.resourceUrl.startsWith("/") ? (
                    <Link href={item.resourceUrl}>
                      {"resourceLabel" in item && typeof item.resourceLabel === "string"
                        ? item.resourceLabel
                        : isZh ? "查看課程" : "View course"}
                    </Link>
                  ) : (
                    <a href={item.resourceUrl} target="_blank" rel="noopener noreferrer">
                      {isZh ? "課程補充教材（GitHub）" : "Supplementary course materials (GitHub)"}
                    </a>
                  )}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
