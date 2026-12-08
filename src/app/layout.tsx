import type { Metadata, Viewport } from "next";
import { Huninn } from "next/font/google";
import { AdmissionArticleAccessProvider } from "@/components/AdmissionArticleAccess";
import "./globals.css";
import "./portfolio-redesign.css";
import "./warm-paper-layout.css";
import "./stories.css";
import "./ai-prompt.css";

const huninn = Huninn({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-huninn",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#faf8f4",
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
      className={huninn.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* The font variable sits on <html> so :root's --font-body can resolve it. */}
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
