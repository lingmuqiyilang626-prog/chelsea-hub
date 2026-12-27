"use client";

import { useState } from "react";
import Link from "next/link";
import { facts } from "@/data/facts";

export function Quiz() {
  const [round, setRound] = useState(() => facts.map((_, i) => i));
  const [answers, setAnswers] = useState<number[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const missed = round.slice(0, answers.length).filter((id, i) => facts[id][3] !== answers[i]);

  function restart(ids: number[]) {
    setRound(ids);
    setAnswers([]);
    setChoice(null);
  }

  if (answers.length === round.length) {
    return (
      <section className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-6" aria-live="polite">
        <h2 className="text-3xl font-bold">{round.length}問中 {round.length - missed.length}問正解</h2>
        <p className="my-4">{missed.length ? "間違えた問題を振り返りましょう。" : "全問正解です！"}</p>
        {missed.map(i => (
          <Link key={i} href={`/facts#fact-${i + 1}`} className="block border-t border-white/10 py-3">
            {facts[i][1]} <span className="text-blue-300">{facts[i][2][facts[i][3]]} →</span>
          </Link>
        ))}
        <div className="mt-5 flex flex-wrap gap-3">
          {!!missed.length && <button className="rounded-xl bg-blue-700 px-4 py-3 text-white" onClick={() => restart(missed)}>間違えた問題だけ再挑戦</button>}
          <button className="rounded-xl bg-white/10 px-4 py-3" onClick={() => restart(facts.map((_, i) => i))}>全問やり直す</button>
          <Link href="/facts" className="py-3 text-blue-200 underline">豆知識図鑑へ</Link>
        </div>
      </section>
    );
  }

  const [category, question, options, answer, detail] = facts[round[answers.length]];
  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-8">
      <p className="font-bold text-blue-300">第{answers.length + 1}問 / 全{round.length}問 · {category}</p>
      <progress aria-label="回答済み" className="my-4 h-2 w-full accent-blue-500" value={answers.length + Number(choice !== null)} max={round.length} />
      <h2 aria-live="polite" className="text-xl font-bold leading-8">{question}</h2>
      <div className="my-6 grid gap-3">
        {options.map((option, i) => (
          <button disabled={choice !== null} key={option} onClick={() => setChoice(i)}
            className={`rounded-xl border p-4 text-left font-semibold ${choice !== null && i === answer ? "border-blue-400 bg-blue-700 text-white" : "border-white/15 bg-white/5 enabled:hover:border-blue-400"}`}>
            {String.fromCharCode(65 + i)}　{option}{choice === i && "（選択）"}
          </button>
        ))}
      </div>
      {choice !== null && (
        <div role="status">
          <p className="text-lg font-bold">{choice === answer ? "正解！" : "不正解"}　正解は{options[answer]}</p>
          <p className="my-3 leading-7">{detail}</p>
          <button className="w-full rounded-xl bg-blue-700 p-4 font-semibold text-white"
            onClick={() => { setAnswers([...answers, choice]); setChoice(null); }}>
            {answers.length + 1 === round.length ? "結果を見る" : "次の問題へ"}
          </button>
        </div>
      )}
    </section>
  );
}
