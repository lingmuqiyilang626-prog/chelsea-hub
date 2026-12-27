import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Directory } from "@/components/directory";
import { facts } from "@/data/facts";

export const metadata = pageMeta("/facts", "クラブ記録・豆知識図鑑",
  "チェルシーの最多得点、最多出場、記念すべき初優勝など10の豆知識を紹介。");

export default function FactsPage() {
  return (
    <Directory title="クラブ記録・豆知識図鑑">
      <Link href="/quiz" className="inline-block rounded-xl bg-blue-700 px-5 py-3 font-bold text-white">全10問のクイズに挑戦 →</Link>
      {[...new Set(facts.map(f => f[0]))].map(category => (
        <section className="mt-10" key={category}>
          <h2 className="mb-4 text-2xl font-bold">{category}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {facts.map(([type, question, choices, answer, detail, href], index) => type === category && (
              <article key={question} id={`fact-${index + 1}`} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold">{question}</h3>
                <p className="my-3 text-2xl font-bold text-blue-300">{choices[answer]}</p>
                <p className="leading-7">{detail}</p>
                <Link className="mt-3 inline-block py-2 text-blue-200 underline" href={href}>関連する記録を見る →</Link>
              </article>
            ))}
          </div>
        </section>
      ))}
    </Directory>
  );
}
