import { LeagueDashboard } from "@/components/league-dashboard";
import { stats } from "@/data/league";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { getPlayers } from "@/data/players";
import { sections } from "@/data/navigation";

export const metadata = pageMeta("/", "Chelsea Hub｜チェルシーFC 選手・記録図鑑",
  "チェルシーFCの選手プロフィール、歴代記録、クラブ史を日本語で紹介する非公式ファンサイト。選手比較やマイベストイレブンも楽しめます。");

export default async function Home() {
  const players = await getPlayers();
  const groups = [
    ["first_team", "トップチーム"],
    ["loan", "ローン中"],
    ["departed", "退団済み"],
  ];
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="hero bg-[radial-gradient(ellipse_at_top_right,#164fc4,#071956_52%,#020617)]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.2fr_1fr] lg:py-16">
          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.25em] text-blue-200">KEEP THE BLUE FLAG FLYING HIGH</p>
            <h1 className="text-3xl leading-tight font-bold sm:text-5xl">チェルシーを愛している。<br />実に厄介なことに。</h1>
            <form action="/search" className="mt-8 flex gap-2" role="search">
              <input type="search" name="q" aria-label="サイト内を検索" placeholder="選手・歴代主将・記録を検索" className="min-w-0 flex-1 rounded-xl border border-white/20 bg-slate-950/70 px-3 py-4" />
              <button className="rounded-xl bg-blue-600 px-5 font-bold hover:bg-blue-500">検索</button>
            </form>
          </div>
          <div className="rounded-3xl border border-white/20 bg-white/10 p-5 sm:p-7">
            <Link href="/players?status=all" className="flex items-center justify-between pb-5 text-xl font-bold">
              選手図鑑 <span>全{players.length}名 →</span>
            </Link>
            {groups.map(([key, label]) => (
              <Link key={key} href={key === "first_team" ? "/players" : `/players?status=${key}`}
                className="flex justify-between border-t border-white/15 py-4 hover:text-blue-200">
                {label}<span className="font-bold tabular-nums">{players.filter(p => p.status === key).length}名 →</span>
              </Link>
            ))}
            <p className="text-xs text-blue-200">名簿確認日 {players[0]?.rosterDate}</p>
          </div>
        </div>
      </section>
      <LeagueDashboard leader={players.find(p => p.slug === stats[0][0])?.name ?? "—"} />
      <nav className="mx-auto max-w-6xl space-y-10 px-5 py-10" aria-label="コンテンツ">
        {sections.map((section, index) => (
          <section key={section.title}>
            <h2 className="mb-5 flex items-center gap-3 text-2xl font-bold">
              <span aria-hidden="true" className="rounded-lg bg-blue-950 px-3 py-2 text-sm text-blue-300">0{index + 1}</span>
              {section.title}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {section.items.map(([title, href, description]) => (
                <Link key={href} href={href}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-blue-400 hover:bg-blue-950">
                  <h3 className="flex justify-between gap-2 text-lg font-bold">
                    {title}<span aria-hidden="true" className="text-blue-300">→</span>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </nav>
    </main>
  );
}
