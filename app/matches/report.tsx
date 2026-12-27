import records from "@/data/reports.json";
import labels from "@/data/metrics.json";

const reports: Record<string, typeof records[keyof typeof records]> = records;

export function Report({ date }: { date: string }) {
  const report = reports[date];
  if (!report) return <p className="mt-4 text-center text-sm text-slate-400">詳細スタッツと批評は確認中です。</p>;
  const { stats, venue, opponent, review, source, checked } = report;
  const teams = venue === "H" ? ["Chelsea", opponent] : [opponent, "Chelsea"];
  const metrics = Object.keys(labels) as (keyof typeof labels)[];
  return (
    <div className="mt-4 border-t border-white/10 pt-4">
      <h3 className="font-bold text-blue-200">スタンド評</h3>
      <p className="my-2 text-sm leading-7 text-slate-100">{review}</p>
      <details>
        <summary className="cursor-pointer py-3 font-bold text-blue-200">詳細スタッツ · {metrics.length}項目</summary>
        <table className="w-full table-fixed text-center text-sm tabular-nums">
          <caption className="sr-only">{date} 両チームの試合統計</caption>
          <thead><tr>
            <th scope="col" className="w-1/4 break-words py-2">{teams[0]}</th>
            <th scope="col" className="text-slate-400">指標</th>
            <th scope="col" className="w-1/4 break-words py-2">{teams[1]}</th>
          </tr></thead>
          <tbody>{metrics.map(key => {
            const [left, right] = stats[key];
            const format = (n: number) => labels[key].includes("率") ? n + "%" : key.includes("xG") ? n.toFixed(2) : n;
            const share = left + right ? left / (left + right) * 100 : 0;
            return (
              <tr key={key} className="border-t border-white/10">
                <td>{format(left)}</td>
                <th scope="row" className="py-2 text-xs font-normal text-slate-200">
                  {labels[key]}
                  <span aria-hidden className="mt-1 flex h-1 overflow-hidden rounded-full bg-white/10">
                    <span className="bg-blue-400" style={{width: share + "%"}} />
                    {right > 0 && <span className="grow bg-amber-300" />}
                  </span>
                </th>
                <td>{format(right)}</td>
              </tr>
            );
          })}</tbody>
        </table>
        <p className="my-3 text-xs leading-5 text-slate-300">青はホーム、黄はアウェイ。棒は両者の合計に占める割合です。xGは各シュートが得点になる確率を合計した値です。</p>
        <a href={source} className="text-sm text-blue-200 underline">Sky Sports 試合統計 ↗ · {checked} 確認</a>
      </details>
    </div>
  );
}
