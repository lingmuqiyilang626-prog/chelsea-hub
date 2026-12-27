import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Directory } from "@/components/directory";
import { getTransfers, eventLabels } from "@/data/transfers";
import { getPlayers } from "@/data/players";

export const metadata = pageMeta("/transfers", "移籍タイムライン",
  "チェルシーの選手ごとに加入・期限付き移籍・復帰・退団の主な経歴を公式出典付きで紹介。");

export default async function Transfers() {
  const [events, players] = await Promise.all([getTransfers(), getPlayers()]);
  const people = players.filter(p => events.some(e => e.person_slug === p.slug))
    .sort((a, b) => a.name.localeCompare(b.name));
  return (
    <Directory title="移籍タイムライン">
      <p className="text-slate-300">公式資料から確認した{people.length}名の主な経歴を、選手ごとに古い順で掲載しています。</p>
      <nav className="my-6 flex flex-wrap gap-2" aria-label="移籍履歴の選手">
        {people.map(p => <a key={p.slug} href={"#" + p.slug} className="rounded-xl bg-white/10 px-3 py-3 text-sm">{p.name}</a>)}
      </nav>
      <div className="grid items-start gap-4 md:grid-cols-2">
        {people.map(p => (
          <article key={p.slug} id={p.slug} className="scroll-mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="mb-5 text-xl font-bold"><Link href={`/players/${p.slug}#career-heading`}>{p.name} →</Link></h2>
            <ol className="ml-2 border-l border-blue-400/60">
              {events.filter(e => e.person_slug === p.slug).map(e => (
                <li key={e.sequence_no} className="relative pb-5 pl-5 before:absolute before:top-1 before:-left-1.5 before:size-3 before:rounded-full before:bg-blue-400">
                  <p className="text-sm font-semibold text-blue-200">{e.period_label} · {eventLabels[e.event_type]}</p>
                  <p className="my-2">{e.detail}</p>
                  <a className="text-sm text-slate-300 underline" href={e.source_url}>公式出典 ↗（{e.checked_at}確認）</a>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </Directory>
  );
}
