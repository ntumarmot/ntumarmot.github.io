import type { Metadata } from "next";
import Link from "next/link";
import { Ja } from "@/components/Furigana";
import { grammarNumber, n2Grammar } from "@/lib/japanese-n2";

export const metadata: Metadata = {
  title: "Japanese | Oliver Huang",
  description: "JLPT N2 文法筆記：詳細解釋、語感說明，以及標有假名的日中對照例句。",
};

export default function JapanesePage() {
  return (
    <section aria-labelledby="japanese-title">
      <h1 id="japanese-title">Japanese</h1>
      <p className="subtitle">JLPT N2 文法筆記。點進每個文法，可以看解釋、語感說明和標了假名的例句。</p>

      <ol className="grammar-toc">
        {n2Grammar.map((point, index) => (
          <li key={point.id}>
            <Link href={`/japanese/${point.id}`}>
              <span className="grammar-number">{grammarNumber(index)}</span>
              <span className="grammar-toc-pattern"><Ja text={point.pattern} /></span>
              <span className="grammar-toc-meaning">{point.meaning}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
