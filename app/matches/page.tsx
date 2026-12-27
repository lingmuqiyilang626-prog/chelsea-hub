import { Report } from "./report";
import { Directory } from "@/components/directory";
import { fixturesSource, kickoff, matches, matchesDate } from "@/data/league";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/matches", "試合日程・結果", "2026/27プレミアリーグのチェルシー全38試合の予定と確認済みの結果、両チームの詳細スタッツと試合批評。");

export default function Matches() {
  return (
    <Directory title="試合日程・結果">
      <p className="leading-7 text-slate-300">2026/27 プレミアリーグ · {matchesDate} 確認。日付は英国時間、スコアはホーム側が左です。今後の日程は変更される場合があります。</p>
      <nav className="my-6 flex flex-wrap gap-4 text-blue-200 underline">
        <a href="#fixtures">予定</a><a href="#results">結果・スタッツ・批評</a>
        <a href={fixturesSource}>公式発表 ↗</a>
        <a href="https://www.skysports.com/chelsea-scores-fixtures">Sky Sports 最新日程 ↗</a>
      </nav>
      {[false, true].map(done => {
        const list = matches.filter(m => Boolean(m[3]?.includes("–")) === done);
        if (done) list.reverse();
        return (
          <section key={String(done)} id={done ? "results" : "fixtures"} className="mb-10">
            <h2 className="mb-4 text-2xl font-bold">{done ? "結果" : "予定"} · {list.length}試合</h2>
            <ul className="grid items-start gap-3 md:grid-cols-2">
              {list.map(([date, opponent, venue, info]) => (
                <li id={"match-" + date} key={date} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <a href={`https://www.skysports.com/chelsea-scores-fixtures/${date.slice(0, 7)}-01`} className="text-sm text-blue-200 underline">{date} ↗</a>
                  <span className="ml-3 text-sm text-slate-300">{venue === "H" ? "ホーム" : "アウェイ"}</span>
                  <p className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center font-bold">
                    <span>{venue === "H" ? "Chelsea" : opponent}</span>
                    <span className="text-blue-300">{done ? info : "vs"}</span>
                    <span>{venue === "H" ? opponent : "Chelsea"}</span>
                  </p>
                  {done && <Report date={date} />}
                  {!done && <p className="mt-3 text-center text-sm text-slate-300">{info ? "日本時間 " + kickoff(date, info) : "開始時刻は公式情報をご確認ください"}</p>}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </Directory>
  );
}
