import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Directory } from "@/components/directory";

export const metadata = pageMeta("/captains", "歴代キャプテン図鑑",
  "戦後のチェルシー男子チームを率いた歴代主将19名のプロフィールとエピソード。");

import { captains } from "@/data/captains";

export default function Captains() {
  return (
    <Directory title="歴代キャプテン図鑑">
      <p className="leading-7 text-slate-300">男子チームの戦後の主将を、2023年夏に就任したリース・ジェームズまで公式記事の順に紹介します。</p>
      <div className="my-6 flex flex-wrap gap-5 text-blue-200 underline">
        <a href="https://www.chelseafc.com/en/news/article/every-permanent-chelsea-fc-captain-since-world-war-two">クラブ公式の歴代主将一覧 ↗</a>
        <Link href="/rankings?stat=games">通算出場数を見る →</Link>
      </div>
      <ol className="grid gap-4 md:grid-cols-2">
        {captains.map(([name, kana, story], i) => (
          <li id={name.replaceAll(" ", "-")} key={name} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <span aria-hidden="true" className="text-xl font-bold text-blue-300">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2 className="text-xl font-bold">{name}</h2>
              <p className="text-sm text-slate-400">{kana}</p>
              <p className="mt-3 leading-7">{story}</p>
            </div>
          </li>
        ))}
      </ol>
    </Directory>
  );
}
