"use client";

import Link from "next/link";
import { useCatalogSearch, replaceFilters } from "@/components/catalog-navigation";

import { goals, games } from "@/data/rankings";

export function Rankings() {
  const appearances = new URLSearchParams(useCatalogSearch()).get("stat") === "games";
  const rows = appearances ? games : goals;
  const source = appearances ? "line-of-duty--rank-chelsea-s-leading-appearance-makers" : "chelsea-fcs-all-time-record-goalscorers";
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 grid grid-cols-2 gap-2">
        {["歴代得点", "歴代出場数"].map((label, index) => (
          <button key={label} aria-pressed={Number(appearances) === index}
            className="min-h-12 rounded-xl bg-white/10 font-bold aria-pressed:bg-blue-600"
            onClick={() => replaceFilters(index ? "stat=games" : "")}>{label}</button>
        ))}
      </div>
      <table className="w-full text-left text-sm sm:text-base">
        <caption className="sr-only">歴代{appearances ? "出場数" : "得点"}上位10名</caption>
        <thead className="text-slate-300"><tr><th className="w-14 py-3">順位</th><th>選手名</th><th className="text-right">{appearances ? "試合" : "得点"}</th></tr></thead>
        <tbody>
          {rows.map(([name, value]) => {
            const rank = rows.findIndex(([, n]) => n === value) + 1;
            return (
              <tr key={name} className="border-t border-white/10">
                <td className={rank <= 3 ? "font-bold text-amber-300" : "text-slate-300"}>{rank}位</td>
                <th scope="row" className="py-3">
                  {name}
                  <div className="mt-1.5 h-1.5 rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-blue-400" style={{ width: value / rows[0][1] * 100 + "%" }} />
                  </div>
                </th>
                <td className="w-16 text-right text-xl font-bold tabular-nums">{value}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="mt-6 flex flex-wrap justify-between gap-4 text-blue-200 underline">
        <a href={`https://www.chelseafc.com/en/news/article/${source}`}>クラブ公式の{appearances ? "出場" : "得点"}記録 ↗</a>
        <Link href="/legends">歴代選手図鑑 →</Link>
      </div>
    </div>
  );
}
