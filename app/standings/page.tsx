import { Directory } from "@/components/directory";
import { standings, leagueDate, tableSource } from "@/data/league";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/standings", "プレミアリーグ順位表", "2026/27プレミアリーグ全20クラブの順位、勝点、勝敗、得失点差。");

export default function Standings() {
  return (
    <Directory title="プレミアリーグ順位表">
      <p className="text-slate-300">2026/27 · {leagueDate}時点</p>
      <p className="mt-3 text-sm min-[672px]:hidden">順位とクラブ名を固定したまま、横にスクロールして勝敗・得失点を確認できます。</p>
      <div className="my-6 overflow-x-auto" role="region" aria-label="プレミアリーグ順位表" tabIndex={0}>
        <table className="w-full min-w-[640px] text-center text-sm tabular-nums sm:text-base">
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 w-12 bg-slate-950 py-2">順位</th>
              <th scope="col" className="sticky left-12 w-32 bg-slate-950 text-left">クラブ</th>
              {["勝点","試合","勝","分","敗","得点","失点","得失差"].map(h => (
                <th scope="col" className="whitespace-nowrap p-2" key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {standings.map(([name, played, w, d, l, gf, ga, gd, points], i) => (
              <tr key={name} className={name === "Chelsea" ? "bg-blue-700 font-bold text-white" : "border-t border-white/10 bg-slate-950"}>
                <td className="sticky left-0 bg-inherit">{i+1}</td>
                <th scope="row" className="sticky left-12 bg-inherit py-3 pr-2 text-left">{name}</th>
                <td className="font-bold">{points}</td>
                {[played,w,d,l,gf,ga,gd].map((n,j) => <td key={j}>{n}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <a href={tableSource} className="text-blue-200 underline">出典 Sky Sports ↗</a>
    </Directory>
  );
}
