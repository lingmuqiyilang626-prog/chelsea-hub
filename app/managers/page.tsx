import { pageMeta } from "@/lib/seo";
import { Directory } from "@/components/directory";

export const metadata = pageMeta("/managers", "歴代監督図鑑",
  "チェルシーを国内外のタイトル獲得に導いた歴代監督とその功績を紹介。");

import { managers } from "@/data/managers";

export default function ManagersPage() {
  return (
    <Directory title="歴代監督図鑑">
      <p className="text-slate-300">男子チームを優勝に導いた{managers.length}名を紹介します。年は代表的なタイトルを獲得した年です。</p>
      <ol className="mt-8 grid gap-5 md:grid-cols-2">
        {managers.map(([year, name, kana, story, source]) => (
          <li id={name.replaceAll(" ", "-")} key={name} className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="font-bold tracking-widest text-blue-300">{year}</p>
            <h2 className="mt-3 text-2xl font-bold">{name}</h2>
            <p className="text-sm text-slate-400">{kana}</p>
            <p className="my-4 grow leading-7">{story}</p>
            <a className="py-3 text-sm text-blue-200 underline" href={`https://www.chelseafc.com/en/${source}`}>Chelsea FC 公式記事 ↗</a>
          </li>
        ))}
      </ol>
    </Directory>
  );
}
