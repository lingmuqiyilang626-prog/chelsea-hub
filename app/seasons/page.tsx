import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Directory } from "@/components/directory";
import { getSeasons } from "@/data/seasons";
import { getPlayers } from "@/data/players";

export const metadata = pageMeta("/seasons", "シーズン別スカッド",
  "2024/25から2026/27までのチェルシー男子チームの選手名と背番号をシーズン別に紹介。");

export default async function Seasons() {
  const seasons = await getSeasons();
  const players = await getPlayers();
  return (
    <Directory title="シーズン別スカッド">
      <p className="text-slate-300">男子チームの背番号と選手名を資料ごとに掲載。シーズン途中の全在籍者を示すものではありません。</p>
      <nav aria-label="シーズン" className="my-6 flex flex-wrap gap-2">
        {seasons.map(s => <a key={s.year} href={"#s" + s.year.slice(0, 4)} className="rounded-lg bg-blue-700 px-3 py-3 font-bold text-white">{s.year}</a>)}
      </nav>
      {seasons.map(s => (
        <section className="mb-12 scroll-mt-6" key={s.year} id={"s" + s.year.slice(0, 4)}>
          <h2 className="text-2xl font-bold">{s.year} <span className="text-base text-blue-300">{s.members.length}名</span></h2>
          <p className="my-4 text-sm text-slate-300">{s.note} · <a className="underline" href={s.source}>公式出典 ↗</a></p>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {s.members.map(([number, name]) => {
              const player = players.find(p => p.name === name);
              return (
                <li key={name} className="flex items-center rounded-xl border border-white/10 bg-white/5 px-3">
                  <span className="w-12 shrink-0 py-3 font-bold text-blue-300">{number === null ? "—" : "#" + number}</span>
                  {player ? <Link className="grow py-3 hover:underline" href={`/players/${player.slug}`}>{name} →</Link> : name}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </Directory>
  );
}
