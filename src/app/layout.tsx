import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { AdmissionArticleAccessProvider } from "@/components/AdmissionArticleAccess";
import Snow from "@/components/Snow";
import "./globals.css";
import "./portfolio-redesign.css";
import "./theme.css";
import "./stories.css";
import "./ai-prompt.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f3f1eb",
};

export const metadata: Metadata = {
  title: "Oliver Huang｜個人網站",
  description: "Oliver Huang 的個人網站：資訊管理、最佳化、資料科學與軟體工程專案。",
  keywords: ["Yuan-Hsiang Huang", "Oliver Huang", "NTU", "Information Management", "Operations Research", "Data Science"],
  authors: [{ name: "Yuan-Hsiang Huang" }],
  openGraph: {
    title: "Oliver Huang｜個人網站",
    description: "臺大資訊管理學系 · 作業研究 · 資料科學",
    type: "website",
    locale: "zh_TW",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-Hant"
      className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* Font variables sit on <html> so :root's --font-* tokens can resolve them. */}
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {/* Restore explicit accessibility preferences before the app paints. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='dark')document.body.classList.add('dark');var f=parseFloat(localStorage.getItem('fontScale'));if(f>0)document.documentElement.style.setProperty('--font-scale',f)}catch(e){}`,
          }}
        />
        <AdmissionArticleAccessProvider>{children}</AdmissionArticleAccessProvider>
        <Snow />
      </body>
    </html>
  );
}
