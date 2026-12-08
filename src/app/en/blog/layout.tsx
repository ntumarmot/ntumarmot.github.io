import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function EnglishBlogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <div className="container">
        <Navbar locale="en" languageHref="/blog" />
        <main id="main-content">{children}</main>
        <Footer locale="en" />
      </div>
    </>
  );
}
