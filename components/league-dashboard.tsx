import Link from "next/link";
import { leagueDate, statsPlayed, matchesDate, kickoff, matches, standings, stats } from "@/data/league";

export function LeagueDashboard({ leader }: { leader: string }) {
  const rank = standings.findIndex(row => row[0] === "Chelsea");
  const [, played, wins, draws, losses, , , , points] = standings[rank];
  const result = matches.filter(m => m[3]?.includes("–")).at(-1);
  const fixture = matches.find(m => !m[3]?.includes("–"));
  const cards = [
    ["順位・勝点", `${rank + 1}位 · ${points} pt`, `${played}試合　${wins}勝 ${draws}分 ${losses}敗`, "/standings"],
    ["直近の結果（左がチェルシー）", result?.[3] ? (result[2] === "H" ? result[3] : result[3].split("–").reverse().join("–")) : "—", result ? `vs ${result[1]}（${result[2]}）` : "", "/matches#results"],
    ["次の試合", fixture?.[1] ?? "—", fixture?.[3] ? "日本時間 " + kickoff(fixture[0], fixture[3]) : fixture ? fixture[0] + "（英国）" : "予定なし", "/matches#fixtures"],
    ["チーム得点首位", leader, `${stats[0][3]}得点 · ${stats[0][4]}アシスト`, "/stats"],
  ];
  return (
    <section aria-label="シーズン概要" className="mx-auto max-w-6xl px-5 pt-8">
      <h2 className="text-xl font-bold">プレミアリーグ 2026/27</h2>
      <p className="my-3 text-sm text-slate-300">日程・結果 {matchesDate} 確認 · 順位 {leagueDate}時点 · 個人成績 {statsPlayed}試合終了時点</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value, note, href]) => (
          <Link key={label} href={href} className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:border-blue-400">
            <span className="text-sm font-bold text-blue-300">{label} →</span>
            <p className="my-2 text-xl font-bold tabular-nums">{value}</p>
            <p className="text-sm text-slate-300">{note}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
