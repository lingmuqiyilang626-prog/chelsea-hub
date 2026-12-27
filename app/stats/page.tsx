import { Directory } from "@/components/directory";
import { stats, statsSource, statsDate, statsPlayed } from "@/data/league";
import { getPlayers } from "@/data/players";
import { pageMeta } from "@/lib/seo";
import { StatTable } from "./stat-table";

export const metadata = pageMeta("/stats", "選手スタッツ", "チェルシーのリーグ得点上位10名の出場数、出場時間、得点、アシストを比較。");

export default async function Stats() {
  const players = await getPlayers();
  return (
    <Directory title="選手スタッツ">
      <p className="text-slate-300">2026/27 プレミアリーグ · チェルシーの{statsPlayed}試合終了時点（{statsDate}確認）。得点上位10名を掲載しています。</p>
      <StatTable rows={stats.map(([slug, apps, minutes, goals, assists]) => ({
        slug, name: players.find(p => p.slug === slug)?.name ?? slug, apps, minutes, goals, assists,
      }))} />
      <a href={statsSource} className="text-blue-200 underline">出典 StatMuse ↗</a>
    </Directory>
  );
}
