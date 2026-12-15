// Everything under /en is English; the rest of the site is Traditional Chinese.
export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div lang="en">{children}</div>;
}
