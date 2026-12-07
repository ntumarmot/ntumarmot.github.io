"use client";

import { useState } from "react";

export default function CopyPromptButton({ text, isZh }: { text: string; isZh: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        field.remove();
      }
      setStatus(copied ? "copied" : "error");
    }
  }

  return (
    <div className="ai-prompt-copy">
      <button type="button" onClick={copyPrompt}>
        {isZh ? "複製完整 prompt" : "Copy full prompt"}
      </button>
      <span role="status" aria-live="polite">
        {status === "copied"
          ? isZh ? "已複製" : "Copied"
          : status === "error"
            ? isZh ? "複製失敗，請展開後手動選取文字。" : "Copy failed. Open the prompt and select the text."
            : ""}
      </span>
    </div>
  );
}
