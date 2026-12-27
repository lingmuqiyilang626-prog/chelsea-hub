import Link from "next/link";
import current from "@/data/coaching.json";
import { coachingHistory } from "@/data/coaching-history";
import { matches, standings, leagueDate, tableSource } from "@/data/league";

const commentary: Record<string, string> = {
  "Xabi Alonso": "レバークーゼンでリーグ無敗。これで少なくとも、最初の引き分けの翌朝に何と書かれるかは決まった。「前途多難」。",
  "Sebas Parrilla": "U14からアロンソと組んでいる。大人を教えるほうが楽だろう、というのは大人の側の見解だ。",
  "Alberto Encinas": "監督が替わっても仕事を続けた経験がある。西ロンドンの採用面接なら、この一行で次に進める。",
  "Beñat Labaien": "相手を分析し、自分で采配も振るった。パブの我々との違いは、後半が始まる前に指示を出す点だ。",
  "Calum McFarlane": "暫定監督を二度。もう「いつもの臨時の方」で通じてしまうのが、いかにも我がクラブらしい。",
  "Ben Roberts": "GK部門を丸ごと預かる。十人が順にミスをして、十一人目だけがスロー再生される職業である。",
  "Austin MacPhee": "相手の配置を読み、走路を設計し、キックを選ぶ。スタンドからの専門的な助言は今季も「中へ入れろ」だ。",
  "Ismael Camenforte López": "身体づくりの専門家。クリスマスに七面鳥を詰め込む国で、リーグはその翌日に試合を詰め込む。",
  "Bernardo Cueva": "数字を練習に持ち込む人だ。こちらの統計では、席を立ってパイを買いに行った時の得点率が群を抜く。",
  "Willie Isa": "ラグビーリーグから選手の適応を助けに来た。まずは、肩が触れただけで芝に横たわる同僚に慣れていただきたい。"
};

const sources: Record<string, string> = current.sources;
const linkStyle = "inline-block py-2 text-sm text-blue-200 underline underline-offset-4";

export function CurrentStaff() {
  const index = standings.findIndex(row => row[0] === "Chelsea");
  const [, played, wins, draws, losses, goals, against, , points] = standings[index];
  const cleanSheets = matches.filter(([, , venue, score]) =>
    score?.includes("–") && score.split("–")[venue === "H" ? 1 : 0] === "0"
  ).length;

  return (
    <section id="current" className="scroll-mt-6">
      <h2 className="text-2xl font-bold">{current.season} 男子トップチーム</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">監督・コーチ・支援担当 {current.members.length}名 · 陣容の確認日 {current.checked}</p>
      <div className="my-6 rounded-2xl border border-blue-400/30 bg-white/5 p-5">
        <h3 className="font-bold">プレミアリーグ · チーム成績</h3>
        <dl className="my-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["順位", index + 1 + "位"], ["勝点", points], ["勝・分・敗", wins + "・" + draws + "・" + losses],
            ["得点・失点", goals + "・" + against], ["無失点", cleanSheets + "試合"], ["勝率", played ? (wins / played * 100).toFixed(1) + "%" : "—"],
          ].map(([title, value]) => (
            <div key={title}><dt className="text-sm text-slate-300">{title}</dt><dd className="mt-1 text-2xl font-bold text-blue-300">{value}</dd></div>
          ))}
        </dl>
        <p className="text-sm leading-6 text-slate-300">{leagueDate}時点、全{played}試合の集計です。担当者個人の成績とは区別しています。毎朝の確認後に更新します。</p>
        <div className="flex flex-wrap gap-x-5">
          <Link className={linkStyle} href="/matches#results">試合別の結果</Link>
          <Link className={linkStyle} href="/standings">順位表</Link>
          <a href={tableSource} className={linkStyle}>Sky Sports ↗</a>
          <a href={sources["陣容・役職"]} className={linkStyle}>スタッフ一覧の出典 ↗</a>
        </div>
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        {current.members.map(person => (
          <article key={person.name} id={person.name.replaceAll(" ", "-")} className="scroll-mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
            <p className="text-sm font-bold text-blue-300">{person.role}</p>
            <h3 className="mt-2 text-2xl font-bold">{person.name}</h3>
            <p className="mb-4 text-sm text-slate-400">{person.kana}</p>
            <p className="leading-7">{person.feature}</p>
            <p className="my-4 border-l-2 border-blue-400 pl-3 text-sm leading-6 text-slate-200">{person.achievement}</p>
            {commentary[person.name] && (
              <p className="mb-4 text-sm leading-7 text-slate-300">
                <strong className="mr-2 text-blue-200">スタンド評</strong>{commentary[person.name]}
              </p>
            )}
            <details className="border-t border-white/10">
              <summary className="cursor-pointer py-3 font-bold">過去5シーズンの経歴</summary>
              <dl className="text-sm">
                {coachingHistory.map(({year}, i) => (
                  <div key={year} className="grid grid-cols-[5rem_1fr] border-t border-white/10 py-3">
                    <dt className="font-bold text-blue-200">{year}</dt><dd>{person.history[i]}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <div className="flex flex-wrap gap-x-4">
              {person.links.map(key => <a className={linkStyle} key={key} href={sources[key]}>{key} ↗</a>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function History() {
  return (
    <section id="history" className="my-12 scroll-mt-6">
      <h2 className="text-2xl font-bold">過去5季の指導体制と実績</h2>
      <p className="mt-3 leading-7 text-slate-300">順位・勝敗は各季のプレミアリーグ全38試合の合計です。途中交代を含む監督と、資料で確認できた主なコーチを掲載しています。</p>
      <div className="flex flex-wrap gap-x-5">
        <a href="https://www.footballhistory.org/club/chelsea-statistics.html" className={linkStyle}>歴代順位・勝点 ↗</a>
        <a href="https://www.statmuse.com/fc/club/chelsea-34/history" className={linkStyle}>シーズン別成績 ↗</a>
      </div>
      {[...coachingHistory].reverse().map(s => (
        <article id={"season-" + s.year.slice(0, 4)} key={s.year} className="mt-6 scroll-mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-2xl font-bold">{s.year}</h3>
            <p className="font-bold text-blue-300">{s.rank}位 · 勝点{s.points} · {s.record[0]}勝{s.record[1]}分{s.record[2]}敗</p>
          </div>
          <p className="my-5 leading-7">{s.result}</p>
          <div className="grid gap-6 border-y border-white/10 py-5 md:grid-cols-2">
            <div>
              <h4 className="mb-3 font-bold text-blue-300">監督と指揮期間</h4>
              {s.managers.map(([name, english, period, note]) => (
                <div className="mb-4" key={period}>
                  <p className="text-sm text-slate-300">{period}</p>
                  <h5 className="font-bold">{name} <span className="text-xs font-normal">{english}</span></h5>
                  <p className="mt-1 text-sm leading-6 text-slate-200">{note}</p>
                </div>
              ))}
            </div>
            <div>
              <h4 className="mb-3 font-bold text-blue-300">主なコーチと担当</h4>
              {s.coaches.map(([name, note]) => (
                <div className="mb-4" key={name}>
                  <h5 className="font-bold">{name}</h5>
                  <p className="mt-1 text-sm leading-6 text-slate-200">{note}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4">
            {s.links.map(([label, url]) => <a key={url} href={url} className={linkStyle}>{label} ↗</a>)}
          </div>
        </article>
      ))}
    </section>
  );
}
