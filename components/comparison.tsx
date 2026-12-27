"use client";

import Link from "next/link";
import type { Player } from "@/data/players";
import { replaceFilters, useCatalogSearch } from "./catalog-navigation";

const fields: [string, (player: Player) => string | number | null][] = [
  ["所属区分", p => p.statusLabel],
  ["移籍先", p => p.destination],
  ["背番号", p => p.squadNumber],
  ["ポジション", p => p.position],
  ["国籍", p => p.nationality],
  ["生年月日", p => p.dateOfBirth],
  ["身長", p => p.heightCm ? `${p.heightCm} cm` : null],
  ["加入日", p => p.joinedAt],
  ["契約満了", p => p.contractUntil],
  ["名簿確認日", p => p.rosterDate],
  ["情報確認日", p => p.checkedAt],
];

export function Comparison({ players }: { players: Player[] }) {
  const params = new URLSearchParams(useCatalogSearch());
  const left = players.find(p => p.slug === params.get("left"));
  const right = players.find(p => p.slug === params.get("right") && p !== left);
  const differences = !!left && !!right && params.get("diff") === "1";
  const visibleFields = fields.filter(([, read]) => !differences || !left || !right || read(left) !== read(right));
  const pair = [left, right];
  const options = [...players].sort((a, b) => a.name.localeCompare(b.name, "en"));

  function choose(a?: string, b?: string, diff = differences) {
    const next = new URLSearchParams();
    if (a) next.set("left", a);
    if (b) next.set("right", b);
    if (a && b && diff) next.set("diff", "1");
    replaceFilters(next.toString());
  }

  return (
    <>
      <p className="text-slate-300">全{players.length}名から2人を選択。比較結果はこのページのURLで共有できます。</p>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        {pair.map((player, index) => (
          <label key={index} className="min-w-0 text-sm font-semibold text-blue-200">
            {index + 1}人目
            <select
              className="mt-2 block min-h-12 w-full rounded-xl border border-white/20 bg-slate-900 px-3 text-base text-white"
              value={player?.slug ?? ""}
              onChange={event => index === 0 ? choose(event.target.value, right?.slug) : choose(left?.slug, event.target.value)}
            >
              <option value="">選手を選択</option>
              {options.map(p => (
                <option key={p.slug} value={p.slug} disabled={pair[1 - index] === p}>{p.name} · {p.statusLabel}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className="mb-5 flex gap-5 text-sm text-blue-200">
        <button className="min-h-11 rounded-lg bg-white/10 px-4 disabled:opacity-40" disabled={!left && !right} onClick={() => choose(right?.slug, left?.slug)}>左右を入れ替え</button>
        <button disabled={!left && !right} className="disabled:opacity-40" onClick={() => choose()}>リセット</button>
      </div>
      {left && right && (
        <div className="mb-5 flex flex-wrap items-center gap-4 rounded-xl bg-white/5 p-4">
          <label className="flex min-h-11 items-center gap-2 font-semibold">
            <input className="size-5" type="checkbox" checked={differences}
              onChange={e => choose(left.slug, right.slug, e.target.checked)} />
            違いだけ表示
          </label>
          <span>身長差　{left.heightCm && right.heightCm ? Math.abs(left.heightCm - right.heightCm) + " cm" : "—"}</span>
          <span>年齢差　{left.dateOfBirth && right.dateOfBirth
            ? "約" + (Math.abs(Date.parse(left.dateOfBirth) - Date.parse(right.dateOfBirth)) / 31556952000).toFixed(1) + "年"
            : "—"}</span>
        </div>
      )}
      {(left || right) && (
        <>
          <table className="w-full table-fixed text-center text-sm wrap-anywhere sm:text-base">
            <caption className="sr-only">選手プロフィール比較</caption>
            <thead className="bg-blue-900">
              <tr>
                <th className="w-1/4 py-4" scope="col">項目</th>
                {pair.map((p, i) => <th key={i} scope="col" className="px-1 py-4">
                  {p ? <Link className="underline underline-offset-4" href={`/players/${p.slug}`}>{p.name}</Link> : "未選択"}
                </th>)}
              </tr>
            </thead>
            <tbody>
              {!visibleFields.length && <tr><td colSpan={3} className="py-5">表示項目に違いはありません。</td></tr>}
              {visibleFields.map(([label, read]) => (
                <tr key={label} className="border-b border-white/10 odd:bg-white/5">
                  <th scope="row" className="px-1 py-4 text-blue-200">{label}</th>
                  {pair.map((p, i) => <td className="px-1" key={i}>{p ? read(p) ?? "—" : "—"}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm text-slate-400">「—」は未選択・未掲載・該当なし。選手名から詳細と出典を確認できます。</p>
        </>
      )}
    </>
  );
}
