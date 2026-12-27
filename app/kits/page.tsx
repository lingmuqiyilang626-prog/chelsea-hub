import { pageMeta } from "@/lib/seo";
import { Directory } from "@/components/directory";

export const metadata = pageMeta("/kits", "歴代ユニフォーム",
  "2020/21から2025/26までのチェルシーのホームユニフォームの特徴と公式発表を紹介。");

import { kits } from "@/data/kits";

export default function Kits() {
  return (
    <Directory title="歴代ユニフォーム">
      <p className="text-slate-300">ホームシャツの配色と柄を簡略化したイメージです。実物の写真は各シーズンの公式発表でご覧ください。</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {kits.map(([year, title, text, trim, background, slug]) => (
          <article id={"kit" + year.slice(0, 4)} key={year} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <div aria-hidden="true" className="grid place-items-center bg-linear-to-br from-slate-700 to-slate-900 py-7">
              <div className="relative h-40 w-48" style={{ background, clipPath: "polygon(35% 0,65% 0,85% 9%,100% 35%,84% 48%,78% 38%,78% 100%,22% 100%,22% 38%,16% 48%,0 35%,15% 9%)" }}>
                <div className="mx-auto -mt-6 size-14 rounded-full border-[7px] bg-slate-800" style={{ borderColor: trim }} />
              </div>
            </div>
            <div className="flex grow flex-col p-5">
              <p className="font-bold text-blue-300">{year}</p>
              <h2 className="my-2 text-xl font-bold">{title}</h2>
              <p className="grow leading-7 text-slate-300">{text}</p>
              <a className="mt-3 py-3 text-blue-200 underline" href={`https://www.chelseafc.com/en/news/article/${slug}`}>公式発表と写真 ↗</a>
            </div>
          </article>
        ))}
      </div>
    </Directory>
  );
}
