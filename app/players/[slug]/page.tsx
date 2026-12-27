import { PlayerPortrait } from "@/components/player-portrait";
import { pageMeta } from "@/lib/seo";
import { ProfileFavorite } from "@/components/favorites";
import { CatalogBackLink } from "@/components/catalog-navigation";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getTransfers, eventLabels } from "@/data/transfers";
import { SquadNumberHistory } from "@/components/squad-number-history";
import { getPlayerBySlug, getPlayerSlugs } from "@/data/players";

type PlayerPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getPlayerSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PlayerPageProps): Promise<Metadata> {
  const { slug } = await params;
  const player = await getPlayerBySlug(slug);

  if (!player) {
    return { title: "選手が見つかりません" };
  }

  return pageMeta(`/players/${slug}`, player.name,
    player.summary || `${player.name}の選手プロフィール。所属区分、ポジション、背番号などを確認できます。`);
}

export default async function PlayerPage({ params }: PlayerPageProps) {
  const { slug } = await params;
  const player = await getPlayerBySlug(slug);

  if (!player) {
    notFound();
  }

  const details = [
    { label: "ポジション", value: player.position },
    { label: "国籍", value: player.nationality },
    { label: "背番号", value: player.squadNumber },
    { label: "生年月日", value: player.dateOfBirth },
    {
      label: "身長",
      value: player.heightCm === null ? null : `${player.heightCm} cm`,
    },
    { label: "加入日", value: player.joinedAt },
    { label: "契約期限", value: player.contractUntil },
  ].filter((detail) => detail.value !== null);

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <article className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <CatalogBackLink />

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="relative flex overflow-hidden min-h-72 items-center justify-center rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_right,_#2563eb,_#001489_48%,_#020617)] sm:min-h-96">
            <PlayerPortrait slug={player.slug} initials={player.initials} large />
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 sm:p-9">
            <p className="font-semibold uppercase tracking-widest text-blue-300">
              {player.position}
            </p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
              {player.name}
            </h1>
            <ProfileFavorite slug={player.slug} name={player.name} />
            <p className="mt-4 font-semibold text-blue-200">
              {player.statusLabel}{player.destination && (player.status === "loan" ? " · 貸出先 " : " · 退団時の移籍先 ") + player.destination}
            </p>
            <a href={player.rosterSource} className="text-sm text-slate-300 underline underline-offset-4">
              所属区分の出典（{player.rosterDate}確認）
            </a>
            {player.summary && (
              <p className="mt-6 leading-8 text-slate-300">{player.summary}</p>
            )}

            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {details.map((detail, index) => (
                <div
                  key={detail.label}
                  className={`bg-slate-950/80 p-4 ${
                    details.length % 2 === 1 && index === details.length - 1
                      ? "sm:col-span-2"
                      : ""
                  }`}
                >
                  <dt className="text-sm text-slate-400">{detail.label}</dt>
                  <dd className="mt-1 font-semibold text-white">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              公式プロフィールで確認できた情報のみ掲載しています。
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm text-slate-400">
                情報確認日：{player.checkedAt}
              </p>
              <a
                href={player.status === "departed" ? player.rosterSource : player.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
              >
                {player.status === "departed" ? "Chelsea FC公式移籍情報" : "Chelsea FC公式プロフィール"}
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
            </div>
          </div>
        </div>

        <TransferHistory slug={player.slug} />
        <SquadNumberHistory entries={player.squadNumberHistory} />
      </article>
    </main>
  );
}

async function TransferHistory({ slug }: { slug: string }) {
  const data = (await getTransfers()).filter(event => event.person_slug === slug);
  if (!data?.length) return null;

  return (
    <section aria-labelledby="career-heading" className="mt-10 border-t border-white/10 pt-8">
      <h2 id="career-heading" className="text-2xl font-bold">所属・移籍履歴</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        クラブが公表した主な経歴を古い順に掲載しています。時期は公式情報で確認できた範囲です。
      </p>
      <ol className="mt-6 ml-2 border-l border-blue-400/60">
        {data.map((event) => (
          <li key={event.sequence_no} className="relative grid gap-2 pb-7 pl-6 before:absolute before:top-1 before:-left-1.5 before:size-3 before:rounded-full before:bg-blue-400 sm:grid-cols-[10rem_1fr]">
            <span className="text-sm font-semibold text-blue-200">{event.period_label}</span>
            <div>
              <span className="text-xs font-semibold text-slate-300">{eventLabels[event.event_type]}</span>
              <p className="mt-1 font-semibold">{event.detail}</p>
              <p className="mt-2 text-sm text-slate-400">
                <a href={event.source_url} className="text-blue-300 underline underline-offset-4 hover:text-white">
                  Chelsea FC公式
                  <span className="sr-only">（{event.detail}の出典）</span>
                </a>
                {" · "}確認日 <time dateTime={event.checked_at}>{event.checked_at}</time>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
