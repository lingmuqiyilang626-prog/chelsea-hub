"use client";

import { useRef, useState, useSyncExternalStore } from "react";

import { normalize } from "@/lib/search";
import { exportLineup } from "./export";

const shapes = [
  { name: "4-3-3", rows: [["GK"], ["LB", "CB", "CB", "RB"], ["CM", "DM", "CM"], ["LW", "ST", "RW"]] },
  { name: "4-4-2", rows: [["GK"], ["LB", "CB", "CB", "RB"], ["LM", "CM", "CM", "RM"], ["ST", "ST"]] },
  { name: "4-2-3-1", rows: [["GK"], ["LB", "CB", "CB", "RB"], ["DM", "DM"], ["LW", "AM", "RW"], ["ST"]] },
  { name: "3-4-3", rows: [["GK"], ["CB", "CB", "CB"], ["LWB", "CM", "CM", "RWB"], ["LW", "ST", "RW"]] },
];

const presets = [
  { title: "攻撃重視", shape: "4-3-3", names: ["Petr Čech", "Ashley Cole", "Ron Harris", "John Terry", "César Azpilicueta", "Frank Lampard", "N’Golo Kanté", "Dennis Wise", "Eden Hazard", "Didier Drogba", "Gianfranco Zola"] },
  { title: "2トップ", shape: "4-4-2", names: ["Peter Bonetti", "Ashley Cole", "John Terry", "Ron Harris", "César Azpilicueta", "Eden Hazard", "Frank Lampard", "N’Golo Kanté", "Gianfranco Zola", "Bobby Tambling", "Didier Drogba"] },
  { title: "中盤重視", shape: "4-2-3-1", names: ["Petr Čech", "Ashley Cole", "John Terry", "Ron Harris", "César Azpilicueta", "Dennis Wise", "N’Golo Kanté", "Eden Hazard", "Frank Lampard", "Gianfranco Zola", "Bobby Tambling"] },
];

type Candidate = { id: string; name: string; role: string; group: string; kana: string; squadNumber: number | null };
type Team = { shape: string; ids: string[] };
const baseKey = "chelsea-hub:lineup:v1";
const empty = (): Team => ({ shape: "4-3-3", ids: Array(11).fill("") });

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener("lineup-saved", refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener("lineup-saved", refresh);
  };
}

function snapshot(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function restore(raw: string | null, pool: Candidate[]) {
  if (!raw) return empty();
  try {
    const team: Team = JSON.parse(raw);
    if (shapes.some(s => s.name === team.shape) && Array.isArray(team.ids) && team.ids.length === 11) {
      return {
        shape: team.shape,
        ids: team.ids.map((id, i) =>
          pool.some(p => p.id === id) && team.ids.indexOf(id) === i ? id : ""
        ),
      };
    }
  } catch { /* Ignore invalid local data. */ }
  return empty();
}

export function Lineup({ pool }: { pool: Candidate[] }) {
  const [active, setActive] = useState(0);
  const key = active ? baseKey + ":" + active : baseKey;
  const raw = useSyncExternalStore(subscribe, () => snapshot(key), () => null);
  const [drafts, setDrafts] = useState<(Team | null)[]>([null, null, null]);
  const draft = drafts[active];
  function setDraft(next: Team | null) {
    setDrafts(previous => previous.map((item, i) => i === active ? next : item));
  }
  const [message, setMessage] = useState("");
  const [slot, setSlot] = useState(0);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const team = draft ?? restore(raw, pool);
  const shape = shapes.find(s => s.name === team.shape) ?? shapes[0];
  const positions = shape.rows.flat();
  const selected = team.ids.map(id => pool.find(p => p.id === id));
  const count = selected.filter(Boolean).length;
  const term = normalize(query).replace(/\s+/g, "");
  const number = term.match(/^#?(\d+)$/)?.[1];
  const matches = pool.filter(p => {
    if (role && p.role !== role) return false;
    if (number) return p.squadNumber?.toString() === number;
    return normalize([p.name, p.kana, p.group].join(" ")).replace(/\s+/g, "").includes(term);
  });

  function edit(next: Team) {
    setDraft(next);
    setMessage("");
  }

  function applyPreset(preset: typeof presets[number]) {
    const ids = preset.names.map(name => pool.find(p => p.id.startsWith("legend:") && p.name === name)?.id);
    if (!ids.every((id): id is string => !!id) || new Set(ids).size !== 11) {
      setMessage("この編成例の選手が見つかりません。");
      return;
    }
    if (draft && !window.confirm("この枠の未保存の変更を編成例に置き換えますか？")) return;
    edit({ shape: preset.shape, ids });
  }

  function assign(id: string) {
    const ids = [...team.ids];
    const previous = ids.indexOf(id);
    if (id && previous >= 0) ids[previous] = ids[slot];
    ids[slot] = id;
    edit({ ...team, ids });
    dialog.current?.close();
  }

  function save() {
    try {
      if (count) localStorage.setItem(key, JSON.stringify(team));
      else localStorage.removeItem(key);
      window.dispatchEvent(new Event("lineup-saved"));
      setDraft(null);
      setMessage(count ? "このブラウザに保存しました。" : "保存した編成を削除しました。");
    } catch {
      setMessage("保存できません。ブラウザの設定と空き容量をご確認ください。");
    }
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="grid grid-cols-3 gap-2 lg:col-span-2" role="group" aria-label="保存枠">
        {drafts.map((item, i) => (
          <button key={i} aria-pressed={active === i} onClick={() => { setActive(i); setMessage(""); }}
            className="min-h-12 rounded-xl bg-white/10 text-sm font-semibold aria-pressed:bg-blue-600">
            編成 {i + 1}{item && " *"}
          </button>
        ))}
      </div>
      <details className="rounded-xl border border-white/15 bg-white/5 px-4 lg:col-span-2">
        <summary className="cursor-pointer py-4 font-bold">歴代ベストイレブンを呼び出す</summary>
        <p className="text-sm text-slate-300">Chelsea Hub独自の編成例です。保存するまで登録済みの編成は変わりません。</p>
        <div className="my-4 grid gap-2 sm:grid-cols-3">
          {presets.map(p => <button key={p.title} onClick={() => applyPreset(p)}
            className="min-h-12 rounded-xl bg-blue-700 font-semibold text-white">{p.title} · {p.shape}</button>)}
        </div>
      </details>
      <section aria-label="ピッチ" className="relative isolate flex min-h-[30rem] flex-col-reverse justify-around overflow-hidden rounded-2xl border border-white/30 bg-[repeating-linear-gradient(0deg,#085743_0_10%,#07513e_10%_20%)] px-2 py-4 sm:min-h-[38rem]">
        <div aria-hidden="true" className="absolute inset-3 -z-10 border border-white/30">
          <div className="absolute inset-x-0 top-1/2 border-t border-white/30" />
          <div className="absolute top-1/2 left-1/2 size-24 -translate-1/2 rounded-full border border-white/30" />
          <div className="mx-auto h-[15%] w-1/2 border border-t-0 border-white/30" />
          <div className="absolute inset-x-1/4 bottom-0 h-[15%] border border-b-0 border-white/30" />
        </div>
        {shape.rows.map((row, line) => (
          <div key={line} className="flex justify-around gap-1">
            {row.map((position, column) => {
              const index = shape.rows.slice(0, line).flat().length + column;
              const player = selected[index];
              return (
                <button key={index} type="button" aria-label={`${index + 1}番枠 ${position} ${player?.name ?? "選手を追加"}`}
                  title={player?.name}
                  className="flex min-h-20 min-w-0 max-w-32 flex-1 flex-col items-center justify-center gap-1 rounded-lg hover:bg-white/10 focus-visible:outline-2"
                  onClick={() => {
                    setSlot(index);
                    setQuery("");
                    setRole("");
                    dialog.current?.showModal();
                  }}>
                  <span className={`grid size-11 place-items-center rounded-full border-2 text-xs font-bold shadow-md ${player ? "border-white bg-blue-700" : "border-dashed border-white/70 bg-black/30"}`}>{position}</span>
                  <span className="max-w-full truncate rounded bg-slate-950/85 px-1.5 py-1 text-xs font-bold sm:text-sm">{player?.name.split(" ").at(-1) ?? "＋"}</span>
                </button>
              );
            })}
          </div>
        ))}
      </section>
      <section className="rounded-2xl border border-white/15 bg-white/5 p-5">
        <h2 className="flex justify-between font-bold">フォーメーション <span className="text-blue-300">{count} / 11</span></h2>
        <div className="my-4 grid grid-cols-2 gap-2">
          {shapes.map(s => (
            <button key={s.name} aria-pressed={shape === s} onClick={() => edit({ ...team, shape: s.name })}
              className="min-h-11 rounded-lg bg-white/10 font-semibold aria-pressed:bg-blue-600">{s.name}</button>
          ))}
        </div>
        <p className="text-sm leading-6 text-slate-300">ピッチの枠を押して選手を選択。配置済みの選手を選ぶと位置が入れ替わります。</p>
        <button disabled={!draft} onClick={save} className="mt-5 min-h-12 w-full rounded-xl bg-blue-600 font-bold disabled:opacity-50">
          {count || !raw ? "編成を保存" : "保存した編成を削除"}
        </button>
        <button className="mt-3 min-h-12 w-full rounded-xl border border-blue-400 text-blue-100 disabled:opacity-40"
          disabled={!count} onClick={() => {
            try { exportLineup(shape.name, shape.rows, selected.map(p => p?.name)); }
            catch { setMessage("画像を作成できませんでした。"); }
          }}>PNG画像をダウンロード</button>
        <div className="flex justify-between text-sm text-blue-200">
          <button disabled={!draft} className="min-h-12 disabled:opacity-40" onClick={() => { setDraft(null); setMessage(""); }}>変更を取り消す</button>
          <button className="min-h-12 disabled:opacity-40" disabled={!count} onClick={() => edit({ ...empty(), shape: team.shape })}>全員外す</button>
        </div>
        <p className="text-xs leading-5 text-slate-400">このブラウザに3件まで保存できます。保存は選択中の枠だけを上書きします。＊は未保存です。</p>
        <p role="status" className="mt-2 text-sm text-amber-200">{message || (draft ? "未保存の変更があります。" : "")}</p>
        <ol className="mt-3 divide-y divide-white/10 text-sm">
          {selected.map((p, i) => p && <li key={p.id} className="flex gap-3 py-2"><span className="w-10 text-blue-300">{positions[i]}</span>{p.name}</li>)}
        </ol>
      </section>
      <dialog ref={dialog} aria-labelledby="pick-title" className="m-auto w-[min(92vw,30rem)] rounded-2xl border border-white/20 bg-slate-900 p-4 text-white backdrop:bg-black/70">
        <div className="flex items-center justify-between">
          <h2 id="pick-title" className="font-bold">{positions[slot]} · 選手を選択</h2>
          <button className="min-h-11 px-2" onClick={() => dialog.current?.close()}>閉じる</button>
        </div>
        {selected[slot] && <button className="min-h-11 text-amber-200" onClick={() => assign("")}>{selected[slot]?.name} を外す</button>}
        <input className="my-2 w-full rounded-lg bg-slate-800 p-3" aria-label="選手を検索" type="search" placeholder="例：パーマー、#10、チェフ" value={query} onChange={e => setQuery(e.target.value)} />
        <div className="mb-2 flex gap-1">
          {["", "GK", "DF", "MF", "FW"].map(r => <button key={r} className="min-h-11 flex-1 rounded-lg text-sm aria-pressed:bg-blue-600" aria-pressed={role === r} onClick={() => setRole(r)}>{r || "全員"}</button>)}
        </div>
        <div key={slot + query + role} className="h-[42dvh] overflow-y-auto">
          {!matches.length && <p className="py-4">該当する選手がいません。</p>}
          {matches.map(p => (
            <button key={p.id} onClick={() => assign(p.id)} className="block w-full border-t border-white/10 px-2 py-3 text-left hover:bg-white/10">
              {p.squadNumber !== null && `#${p.squadNumber} `}{p.name}
              <span className="block text-xs text-blue-200">{p.kana && `${p.kana} · `}{p.role} · {p.group} {team.ids.includes(p.id) && "· 配置済み"}</span>
            </button>
          ))}
        </div>
      </dialog>
    </div>
  );
}
