import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { AdmissionArticleAccessProvider } from "@/components/AdmissionArticleAccess";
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
  title: "Yuan-Hsiang (Oliver) Huang | NTU Information Management",
  description:
    "Personal website of Yuan-Hsiang Huang — NTU IM student specializing in Operations Research, Optimization, and Data Science.",
  keywords: ["Yuan-Hsiang Huang", "Oliver Huang", "NTU", "Information Management", "Operations Research", "Data Science"],
  authors: [{ name: "Yuan-Hsiang Huang" }],
  openGraph: {
    title: "Yuan-Hsiang (Oliver) Huang",
    description: "NTU IM Student · Operations Research · Data Science",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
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
      </body>
    </html>
  );
}
