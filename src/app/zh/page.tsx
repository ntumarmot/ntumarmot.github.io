import type { Metadata } from "next";
import Link from "next/link";

// The Chinese homepage moved from /zh to /. GitHub Pages serves static files
// only, so this page sends visitors on with an instant meta refresh (React
// hoists the <meta> into <head>) and keeps a plain link as a fallback.
export const metadata: Metadata = {
  title: "Oliver Huang｜個人網站",
  robots: { index: false },
  alternates: { canonical: "/" },
};

export default function OldChineseHome() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/" />
      <main className="container" style={{ paddingBlock: "4rem" }}>
        <p>
          中文首頁已移到 <Link href="/">首頁</Link>。
        </p>
      </main>
    </>
  );
}
