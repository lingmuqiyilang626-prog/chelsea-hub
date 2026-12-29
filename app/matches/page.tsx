import { Report } from "./report";
import { Directory } from "@/components/directory";
import { fixturesSource, kickoff, matches, matchesDate } from "@/data/league";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/matches", "試合日程・結果", "2026/27プレミアリーグのチェルシー全38試合の予定と確認済みの結果、両チームの詳細スタッツと試合批評。");

const colors = {
  勝: "bg-emerald-400/15 text-emerald-200",
  分: "bg-slate-400/15 text-slate-200",
  敗: "bg-rose-400/15 text-rose-200",
};

function RecentForm() {
  const recent = matches.flatMap(([date, opponent, venue, score]) => {
    if (!score?.includes("–")) return [];
    const [home, away] = score.split("–").map(Number);
    const margin = venue === "H" ? home - away : away - home;
    const result: keyof typeof colors = margin > 0 ? "勝" : margin < 0 ? "敗" : "分";
    return [{ date, opponent, result }];
  }).slice(-5).reverse();
  if (!recent.length) return null;

  return (
    <section className="mb-8 rounded-xl border border-white/10 bg-white/5 p-4">
      <h2 className="font-bold">
        直近{recent.length}試合 · {(["勝", "分", "敗"] as const).map(label =>
          recent.filter(match => match.result === label).length + label
        ).join("")}
      </h2>
      <p className="my-2 text-sm text-slate-300">新しい順 · 選ぶと試合結果へ移動します</p>
      <ul className="grid grid-cols-5 gap-1 sm:gap-3">
        {recent.map(({ date, opponent, result }) => (
          <li key={date} className="min-w-0">
            <a href={`#match-${date}`} aria-label={`${date} ${opponent}戦 ${result}`}
              className={`block rounded-lg py-2 text-center hover:underline ${colors[result]}`}>
              <span className="block font-bold">{result}</span>
              <span className="text-xs">{date.slice(5).replace("-", "/")}</span>
              <span className="hidden text-sm md:block">{opponent}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Matches() {
  return (
    <Directory title="試合日程・結果">
      <p className="leading-7 text-slate-300">2026/27 プレミアリーグ · {matchesDate} 確認。日付は英国時間、スコアはホーム側が左です。今後の日程は変更される場合があります。</p>
      <nav className="my-6 flex flex-wrap gap-4 text-blue-200 underline">
        <a href="#fixtures">予定</a><a href="#results">結果・スタッツ・批評</a>
        <a href={fixturesSource}>公式発表 ↗</a>
        <a href="https://www.skysports.com/chelsea-scores-fixtures">Sky Sports 最新日程 ↗</a>
      </nav>
      <RecentForm />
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
