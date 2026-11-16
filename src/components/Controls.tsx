import FontSizeControl from "./FontSizeControl";
import ThemeToggle from "./ThemeToggle";
import type { SiteLocale } from "@/lib/i18n";

// Compact accessibility controls: text size and colour theme.
export default function Controls({ locale = "en" }: { locale?: SiteLocale }) {
  return (
    <div className="controls" role="group" aria-label={locale === "zh" ? "顯示設定" : "Display settings"}>
      <FontSizeControl locale={locale} />
      <ThemeToggle locale={locale} />
    </div>
  );
}
