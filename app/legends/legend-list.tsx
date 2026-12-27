"use client";

import { useState } from "react";
import { legends } from "@/data/legends";

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\s・’']/g, "");
}

export function LegendList() {
  const [query, setQuery] = useState("");
  const [position, setPosition] = useState("すべて");
  const matches = legends.filter(([name, kana, role]) =>
    (position === "すべて" || role === position) &&
    normalize(name + kana).includes(normalize(query))
  );

  return (
    <>
      <div className="my-6 flex flex-wrap gap-3">
        <input type="search" value={query} onChange={event => setQuery(event.target.value)}
          aria-label="歴代選手名" placeholder="英字・カタカナで検索"
          className="min-h-12 min-w-0 grow rounded-xl border border-white/20 bg-slate-900 px-4" />
        <div className="flex flex-wrap gap-1" role="group" aria-label="ポジション">
          {["すべて", "GK", "DF", "MF", "FW"].map(role => (
            <button key={role} onClick={() => setPosition(role)} aria-pressed={position === role}
              className="min-h-11 min-w-11 rounded-lg bg-white/10 px-2 text-sm font-bold aria-pressed:bg-blue-600">{role}</button>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="mb-5 text-sm text-slate-300">表示中 {matches.length}名 / 掲載 {legends.length}名</p>
      {!matches.length && <button className="min-h-12 text-blue-200 underline" onClick={() => { setQuery(""); setPosition("すべて"); }}>該当なし · 検索条件をリセット</button>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map(([name, kana, role, games, bio, source]) => (
          <article id={name.replaceAll(" ", "-")} key={name} className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="flex justify-between font-bold text-blue-300">{role}<span>通算 {games} 試合出場</span></p>
            <h2 className="mt-6 text-2xl font-bold">{name}</h2>
            <p className="text-sm text-slate-400">{kana}</p>
            <p className="my-5 grow leading-7">{bio}</p>
            <a className="py-3 text-sm text-blue-300 underline" href={`https://www.chelseafc.com/en/${source}`}>Chelsea FC 公式記事 ↗</a>
          </article>
        ))}
      </div>
    </>
  );
}
