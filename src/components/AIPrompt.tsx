import type { SiteLocale } from "@/lib/i18n";
import { jlptPrompt } from "@/lib/jlpt-prompt";
import CopyPromptButton from "@/components/CopyPromptButton";

export default function AIPrompt({ locale = "en" }: { locale?: SiteLocale }) {
  const isZh = locale === "zh";

  return (
    <section id="ai-prompt" className="ai-prompt-section">
      <div className="section-heading">
        <p className="section-eyebrow">AI prompt</p>
        <h2 className="section-title">JLPT 日文題目解析老師</h2>
      </div>
      <p className="ai-prompt-intro">
        {isZh
          ? "給 AI 的日文教學指令，適合搭配 JLPT 題目圖片使用。展開閱讀或直接複製完整內容。"
          : "A Traditional Chinese teaching prompt for working through JLPT questions with AI. Open it to read, or copy the full text."}
      </p>
      <CopyPromptButton text={jlptPrompt} isZh={isZh} />
      <details className="ai-prompt-details">
        <summary>{isZh ? "閱讀完整 prompt" : "Read the full prompt"}</summary>
        <pre lang="zh-Hant">{jlptPrompt}</pre>
      </details>
    </section>
  );
}
