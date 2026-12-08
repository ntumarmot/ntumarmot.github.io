import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="container">
        <Navbar locale="zh" languageHref="/en/blog" />
        <main id="main-content" lang="zh-Hant">{children}</main>
        <Footer locale="zh" />
      </div>
    </>
  );
}
