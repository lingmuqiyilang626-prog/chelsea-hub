import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Directory } from "@/components/directory";

export const metadata = pageMeta("/club", "クラブ史・タイトル・スタジアム",
  "チェルシーFCの創設からの年表、主要大会の優勝記録、スタンフォード・ブリッジの歴史とアクセス。");

import { events, honours } from "@/data/club";

export default function ClubPage() {
  return (
    <Directory title="クラブの歩み">
      <nav aria-label="クラブ情報" className="mb-10 flex flex-wrap gap-2 text-sm font-bold">
        {[["#history", "年表"], ["#honours", "歴代タイトル"], ["#stadium", "スタジアム"], ["/legends", "歴代選手 →"]].map(([href, label]) => (
          <Link key={href} href={href} className="rounded-lg bg-blue-900 px-4 py-3 hover:bg-blue-700">{label}</Link>
        ))}
      </nav>
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <section id="history" className="scroll-mt-6">
          <h2 className="mb-6 text-2xl font-bold">男子チームの年表</h2>
          <ol className="ml-2 border-l border-blue-500/50">
            {events.map(([year, description]) => (
              <li key={year} className="relative pb-6 pl-6">
                <span className="absolute top-2 -left-1.5 size-3 rounded-full bg-blue-400 ring-4 ring-slate-950" />
                <h3 className="text-xl font-bold text-blue-300">{year}</h3>
                <p className="mt-1 leading-7 text-slate-200">{description}</p>
              </li>
            ))}
          </ol>
          <a className="text-blue-300 underline" href="https://www.chelseafc.com/en/news/article/club-world-cup-final-report-chelsea-3-0-paris-saint-germain">2025年クラブW杯決勝の公式レポート ↗</a>
        </section>
        <section id="honours" className="scroll-mt-6">
          <h2 className="text-2xl font-bold">歴代タイトル</h2>
          <p className="my-4 text-sm text-slate-300">男子チームの主要大会を2025年大会まで掲載。年はクラブ公式の大会表記に準拠しています。</p>
          <dl className="mb-4 divide-y divide-white/10 rounded-2xl bg-white/5 px-5">
            {honours.map(([name, years]) => (
              <div key={name} className="py-3">
                <dt className="flex justify-between gap-3 font-semibold">{name}<span className="shrink-0 text-blue-300">{years.length}回</span></dt>
                <dd className="mt-1 text-sm text-slate-300">{years.join(" · ")}</dd>
              </div>
            ))}
          </dl>
          <a className="text-blue-300 underline" href="https://www.chelseafc.com/en/mens-trophy-cabinet-asia">クラブ公式の優勝記録 ↗</a>
        </section>
      </div>
      <section id="stadium" className="mt-12 scroll-mt-6 rounded-3xl border border-blue-400/30 bg-linear-to-br from-blue-950 to-slate-900 p-6 sm:p-10">
        <p className="text-sm tracking-widest text-blue-200">STAMFORD BRIDGE</p>
        <h2 className="mt-2 text-2xl font-bold">スタンフォード・ブリッジ</h2>
        <div className="mt-5 grid gap-6 leading-7 text-slate-200 md:grid-cols-2">
          <p>1877年4月28日に開場。当初は主に陸上競技の会場として使われ、1905年からチェルシーの本拠地になりました。</p>
          <p>地下鉄ディストリクト線のFulham Broadway駅が最寄りです。オーバーグラウンドのWest Brompton駅とImperial Wharf駅からは徒歩約15分です。</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-5 text-blue-200 underline">
          <a href="https://www.chelseafc.com/en/stadium-history">スタジアムの歴史 ↗</a>
          <a href="https://www.chelseafc.com/en/getting-to-stamford-bridge">公式アクセス案内 ↗</a>
        </div>
      </section>
    </Directory>
  );
}
