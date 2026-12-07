import Controls from "@/components/Controls";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import type { SiteLocale } from "@/lib/i18n";

export default function StoriesShell({
  children,
  locale,
  languageHref,
}: {
  children: React.ReactNode;
  locale: SiteLocale;
  languageHref: string;
}) {
  return (
    <>
      <Controls locale={locale} />
      <div className="container">
        <Navbar locale={locale} languageHref={languageHref} />
        <main id="main-content" className="stories-main" lang={locale === "zh" ? "zh-Hant" : "en"}>
          {children}
        </main>
        <Footer locale={locale} />
      </div>
    </>
  );
}
