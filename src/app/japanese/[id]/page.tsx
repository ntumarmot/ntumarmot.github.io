import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Ja, ZhWithJa } from "@/components/Furigana";
import { grammarNumber, n2Grammar } from "@/lib/japanese-n2";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return n2Grammar.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const point = n2Grammar.find((item) => item.id === id);
  if (!point) return {};
  const pattern = point.pattern.replace(/\{([^|{}]+)\|[^{}]+\}/g, "$1");
  return {
    title: `${pattern} | N2 文法 | Oliver Huang`,
    description: `${pattern}：${point.meaning}`,
  };
}

function TextBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="grammar-block">
      <h2>{title}</h2>
      <div>
        {items.map((item) => <p key={item}><ZhWithJa text={item} /></p>)}
      </div>
    </div>
  );
}

export default async function GrammarPage({ params }: Props) {
  const { id } = await params;
  const index = n2Grammar.findIndex((item) => item.id === id);
  if (index === -1) notFound();
  const point = n2Grammar[index];
  const previous = n2Grammar[index - 1];
  const next = n2Grammar[index + 1];

  return (
    <article className="grammar-point">
      <Link href="/japanese" className="grammar-back">← 文法總覽</Link>
      <p className="grammar-number">N2 · {grammarNumber(index)}</p>
      <h1><Ja text={point.pattern} /></h1>
      <p className="grammar-meaning">{point.meaning}</p>

      <TextBlock title="接續" items={point.connection} />
      <TextBlock title="解釋" items={point.explanation} />
      <TextBlock title="語感" items={point.nuance} />
      <div className="grammar-block">
        <h2>例句</h2>
        <ol className="grammar-examples">
          {point.examples.map((example) => (
            <li key={example.ja}>
              <p className="grammar-ja"><Ja text={example.ja} /></p>
              <p className="grammar-zh">{example.zh}</p>
            </li>
          ))}
        </ol>
      </div>
      <TextBlock title="注意" items={point.notes} />

      <nav className="grammar-pager" aria-label="前後文法">
        {previous && (
          <Link href={`/japanese/${previous.id}`} rel="prev">
            <span>← 上一個</span>
            <Ja text={previous.pattern} />
          </Link>
        )}
        {next && (
          <Link href={`/japanese/${next.id}`} rel="next">
            <span>下一個 →</span>
            <Ja text={next.pattern} />
          </Link>
        )}
      </nav>
    </article>
  );
}
