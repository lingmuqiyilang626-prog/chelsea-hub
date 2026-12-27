"use client";

import Link from "next/link";
import { useState } from "react";

const labels = { goals: "得点", assists: "アシスト", apps: "出場", minutes: "出場分" };
type Metric = keyof typeof labels;
type Row = { slug: string; name: string } & Record<Metric, number>;

export function StatTable({ rows }: { rows: Row[] }) {
  const [metric, setMetric] = useState<Metric>("goals");
  return (
    <>
      <p className="mt-6 text-sm">項目を押すと多い順に並び替えます。</p>
      <table className="my-5 w-full text-center text-xs tabular-nums sm:text-base">
        <thead><tr><th className="text-left">選手名</th>
          {(Object.keys(labels) as Metric[]).map(k => (
            <th key={k} aria-sort={metric === k ? "descending" : "none"}>
              <button className="min-h-12 min-w-11 whitespace-nowrap text-blue-200" onClick={() => setMetric(k)}>{labels[k]}{metric === k && "↓"}</button>
            </th>
          ))}
        </tr></thead>
        <tbody>
          {[...rows].sort((a,b) => b[metric] - a[metric]).map(r => (
            <tr className="border-t border-white/10" key={r.slug}>
              <th scope="row" className="py-4 text-left"><Link className="underline" href={`/players/${r.slug}`}>{r.name}</Link></th>
              <td>{r.goals}</td><td>{r.assists}</td><td>{r.apps}</td><td>{r.minutes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
