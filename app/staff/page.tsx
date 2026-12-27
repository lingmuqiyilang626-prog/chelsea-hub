import { pageMeta } from "@/lib/seo";
import { Directory } from "@/components/directory";
import { staff } from "@/data/staff";

export const metadata = pageMeta("/staff", "スタッフ図鑑",
  "チェルシーの男子トップチームと育成部門で指揮を執るスタッフの役職と公式情報。");

export default function StaffPage() {
  return (
    <Directory title="スタッフ図鑑">
      <p className="leading-7 text-slate-300">
        2026/27シーズンの男子トップチーム・育成部門から{staff.length}名を掲載。
        役職は各公式発表時点のものです。
      </p>
      <p className="mt-2 text-sm text-slate-400">公式情報の確認日 2026年12月27日</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {staff.map(person => (
          <article id={person.name.replaceAll(" ", "-")} className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6" key={person.name}>
            <p className="text-sm font-semibold text-blue-300">{person.team} · {person.role}</p>
            <h2 className="mt-5 text-2xl font-bold">{person.name}</h2>
            <p className="mt-1 text-sm text-slate-400">{person.kana}</p>
            <p className="my-4 grow leading-7 text-slate-200">{person.note}</p>
            <a href={person.source} className="py-3 text-sm text-blue-300 underline underline-offset-4">
              Chelsea FC 公式情報（英語）↗
            </a>
          </article>
        ))}
      </div>
    </Directory>
  );
}
