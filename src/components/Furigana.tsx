import type { ReactNode } from "react";

const RUBY = /\{([^|{}]+)\|([^{}]+)\}/g;
const HAN = /\p{Script=Han}/u;

/** Japanese text; `{漢字|かんじ}` becomes ruby. Throws on kanji with no reading. */
export function Ja({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  const pushPlain = (plain: string) => {
    if (HAN.test(plain)) throw new Error(`Kanji without furigana: "${plain}" in "${text}"`);
    if (plain) nodes.push(plain);
  };

  for (const match of text.matchAll(RUBY)) {
    pushPlain(text.slice(last, match.index));
    nodes.push(
      <ruby key={match.index}>
        {match[1]}
        <rp>（</rp>
        <rt>{match[2]}</rt>
        <rp>）</rp>
      </ruby>,
    );
    last = match.index + match[0].length;
  }
  pushPlain(text.slice(last));

  return <span lang="ja">{nodes}</span>;
}

/** Chinese text in which `[[…]]` marks quoted Japanese. */
export function ZhWithJa({ text }: { text: string }) {
  // split() with one capture group puts the quoted Japanese at odd indexes.
  return text
    .split(/\[\[(.+?)\]\]/)
    .map((part, i) => (i % 2 === 1 ? <Ja key={i} text={part} /> : part));
}
