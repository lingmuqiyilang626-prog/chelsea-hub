"use client";

import Link from "next/link";
import { useState } from "react";

export type RecordRow = {
  name: string;
  slug?: string;
  number: number;
  label: string;
  period: string;
  source: string;
};

export function NumberList({ records }: { records: RecordRow[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const term = query.normalize("NFKC").trim().replace(/^#/, "").toLowerCase();
  const matches = records.filter(row =>
    (!filter || row.label === filter) &&
    (String(row.number) === term || row.name.toLowerCase().includes(term))
  );
  return (
    <>
      <div className="my-6 flex flex-wrap gap-3">
        <input type="search" aria-label="背番号または選手名" placeholder="例：10、Hazard" value={query}
          onChange={e => setQuery(e.target.value)} className="min-w-0 grow rounded-xl bg-slate-800 p-3" />
        <select aria-label="資料の種類" value={filter} onChange={e => setFilter(e.target.value)} className="rounded-xl bg-slate-800 p-3">
          <option value="">すべての資料</option>
          {[...new Set(records.map(row => row.label))].map(label => <option key={label}>{label}</option>)}
        </select>
      </div>
      <p role="status" className="mb-4 text-slate-300">{matches.length}件の記録</p>
      {!matches.length && <button className="py-3 text-blue-200 underline" onClick={() => { setQuery(""); setFilter(""); }}>条件をリセット</button>}
      <ul className="grid gap-3 md:grid-cols-2">
        {matches.map((row, i) => (
          <li id={matches[i - 1]?.number !== row.number ? "number-" + row.number : undefined} key={JSON.stringify([row.number, row.name, row.period])} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
            <span className="w-14 shrink-0 text-center text-3xl font-black text-blue-300">#{row.number}</span>
            <div>
              <h2 className="text-lg font-bold">{row.slug ? <Link href={`/players/${row.slug}`} className="hover:underline">{row.name} →</Link> : row.name}</h2>
              <p className="my-1 text-sm text-slate-300">{row.period}</p>
              <a href={row.source} className="text-sm text-blue-200 underline">{row.label}の出典 ↗</a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
