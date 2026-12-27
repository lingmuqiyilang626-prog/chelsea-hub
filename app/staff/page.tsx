import { CurrentStaff, History } from "./coaching";
import { coachingHistory } from "@/data/coaching-history";
import { pageMeta } from "@/lib/seo";
import { Directory } from "@/components/directory";
import { staff } from "@/data/staff";

export const metadata = pageMeta("/staff", "監督・コーチ図鑑",
  "チェルシー男子トップチームの指導陣の特徴、経歴、実績を紹介。過去5季の監督交代やコーチ陣、今季のチーム成績も掲載。");

export default function StaffPage() {
  return (
    <Directory title="監督・コーチ図鑑">
      <p className="mb-6 max-w-3xl leading-7 text-slate-200">ブリッジで監督が「長期計画」を語り始めた。こちらも紅茶をポットで頼むくらいには、腰を据えて聞くつもりだ。</p>
      <nav className="mb-8 flex flex-wrap gap-2" aria-label="シーズンと部門">
        <a className="rounded-lg bg-blue-700 px-4 py-3 text-white" href="#current">今季の指導陣</a>
        {[...coachingHistory].reverse().map(s => (
          <a className="rounded-lg bg-white/10 px-3 py-3" href={"#season-" + s.year.slice(0, 4)} key={s.year}>{s.year}</a>
        ))}
        <a className="rounded-lg bg-white/10 px-3 py-3" href="#academy">育成部門</a>
      </nav>
      <CurrentStaff />
      <History />
      <h2 className="text-2xl font-bold" id="academy">育成部門</h2>
      <p className="mt-2 text-sm text-slate-300">2026/27シーズン各公式発表時点 · 2026年12月27日確認</p>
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
