import { education } from "@/lib/data";
import { educationZh } from "@/lib/data-zh";
import type { SiteLocale } from "@/lib/i18n";

export default function About({ locale = "en" }: { locale?: SiteLocale }) {
  const isZh = locale === "zh";
  const edu = (isZh ? educationZh : education)[0];

  return (
    <section id="education">
      <div className="section-heading compact-heading">
        <p className="section-eyebrow">{isZh ? "學歷" : "Education"}</p>
        <h2 className="section-title">{edu.school}</h2>
      </div>

      <div className="education-card">
        <div className="education-summary">
          <p className="exp-date">{edu.period}</p>
          <h3>{edu.degree}</h3>
          <p className="exp-org">{edu.location}</p>
          <p className="education-gpa">GPA {edu.gpa}</p>
        </div>
        <div className="education-details">
          <p>{edu.highlight}</p>
          <h3>{isZh ? "修習課程" : "Coursework"}</h3>
          <ul className="inline-list">
            {edu.courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
