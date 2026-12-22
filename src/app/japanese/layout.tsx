import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "../japanese.css";

export default function JapaneseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container">
      <Navbar locale="zh" />
      <main id="main-content" lang="zh-Hant">{children}</main>
      <Footer locale="zh" />
    </div>
  );
}
