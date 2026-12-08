import { projects } from "@/lib/data";
import { projectsZh } from "@/lib/data-zh";
import type { SiteLocale } from "@/lib/i18n";
import Link from "next/link";

export default function Projects({ locale = "en" }: { locale?: SiteLocale }) {
  const isZh = locale === "zh";
  const items = isZh ? projectsZh : projects;
  return (
    <section id="projects">
      <div className="section-heading">
        <p className="section-eyebrow">{isZh ? "作品" : "Selected work"}</p>
        <h2 className="section-title">
          {isZh ? "把方法做成真正可用的成果。" : "Turning methods into useful outcomes."}
        </h2>
      </div>

      <div className="project-grid">
        {items.map((project, index) => (
          <article
            key={project.id}
            className={`project-card${index === 0 ? " project-card-featured" : ""}`}
          >
            {"image" in project && typeof project.image === "string" && (
              <figure className="project-figure">
                {/* Static export: plain img keeps the file path as-is. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={"imageAlt" in project && typeof project.imageAlt === "string" ? project.imageAlt : ""}
                  loading="lazy"
                />
              </figure>
            )}
            <div className="project-meta">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span className={`project-status status-${project.statusColor}`}>
                {project.status}
              </span>
            </div>
            <p className="project-period">{project.period}</p>
            <h3>{project.title}</h3>
            <p className="project-subtitle">{project.subtitle}</p>
            <p className="project-description">{project.description}</p>

            <ul className="project-tags" aria-label={isZh ? "使用技術" : "Technologies used"}>
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>

            <details className="project-details">
              <summary>{isZh ? "查看工作內容" : "View project details"}</summary>
              <ul>
                {project.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
              </ul>
            </details>

            {(project.caseStudy || project.github || project.demo) && (
              <div className="project-links">
                {project.caseStudy && (
                  <Link href={isZh ? project.caseStudy : "/en/projects/seberon"}>
                    {isZh ? "專案介紹" : "Case study"}
                  </Link>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    {isZh ? "線上展示" : "Live demo"}
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
