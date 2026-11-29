import { personalInfo } from "@/lib/data";
import { personalInfoZh } from "@/lib/data-zh";
import type { SiteLocale } from "@/lib/i18n";

export default function Contact({ locale = "en" }: { locale?: SiteLocale }) {
  const isZh = locale === "zh";
  const info = isZh ? personalInfoZh : personalInfo;
  return (
    <section id="contact">
      <div className="contact-panel">
        <p className="section-eyebrow">{isZh ? "聯絡" : "Contact"}</p>
        <h2 className="section-title">
          {isZh ? "有值得一起解的問題嗎？" : "Have an interesting problem to solve?"}
        </h2>
        <p>
          {isZh
            ? "歡迎實習、研究合作，以及最佳化、資料科學或相關主題的交流。"
            : "Open to internships, research collaborations, and conversations about optimization, data science, or related work."}
        </p>
        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${info.email}`}>{info.email}</a>
          <a href={`tel:${info.phone}`}>{info.phone}</a>
          <a href={info.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={info.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
