import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="container">
        <Navbar locale="zh" languageHref="/en/courses" />
        <main id="main-content" lang="zh-Hant">{children}</main>
        <Footer locale="zh" />
      </div>
    </>
  );
}
