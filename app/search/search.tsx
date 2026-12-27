"use client";

import Link from "next/link";
import { replaceFilters, useCatalogSearch } from "@/components/catalog-navigation";

export type Result = { name: string; category: string; detail: string; href: string };

function normalize(text: string) {
  return text.normalize("NFKC").toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f’'・]/g, "").replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
}

export function Search({ results }: { results: Result[] }) {
  const params = new URLSearchParams(useCatalogSearch());
  const q = params.get("q") ?? "";
  const categories = [...new Set(results.map(r => r.category))];
  const category = categories.find(c => c === params.get("category")) ?? "";
  const words = normalize(q).trim().split(/\s+/).filter(Boolean);
  const matches = results.filter(r => {
    if (category && r.category !== category) return false;
    if (!words.length) return category || r.category === "ページ";
    const text = normalize([r.name, r.category, r.detail].join(" "));
    return words.every(word => text.includes(word));
  });

  function update(key: string, value: string) {
    if (value) params.set(key, value);
    else params.delete(key);
    replaceFilters(params.toString());
  }

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <input type="search" aria-label="キーワード" value={q} placeholder="例：Palmer 2024、ランパード、移籍"
          className="min-w-0 rounded-xl border border-white/15 bg-slate-900 p-3"
          onChange={e => update("q", e.target.value)} />
        <select className="rounded-xl border border-white/15 bg-slate-900 p-3" aria-label="カテゴリー"
          value={category} onChange={e => update("category", e.target.value)}>
          <option value="">全カテゴリー</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="my-4 flex items-center justify-between text-sm">
        <p role="status">{!words.length && !category ? "ページ一覧" : "検索結果"} · {matches.length}件</p>
        <button className="min-h-11 text-blue-200 underline" onClick={() => replaceFilters("")}>条件をリセット</button>
      </div>
      {!matches.length && <p>キーワードを短くするか、カテゴリーを変更してください。</p>}
      <ul className="grid gap-3 sm:grid-cols-2">
        {matches.map(r => (
          <li key={[r.category, r.href, r.name, r.detail].join("|")}>
            <Link href={r.href} className="block h-full rounded-xl border border-white/10 bg-white/5 p-5 hover:border-blue-400">
              <span className="text-sm font-bold text-blue-300">{r.category}</span>
              <h2 className="my-1 text-lg font-bold">{r.name}</h2>
              <p className="text-sm leading-6 text-slate-300">{r.detail}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
