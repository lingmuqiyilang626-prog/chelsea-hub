import { playerKana } from "@/data/player-kana";
import coaching from "@/data/coaching.json";
import { coachingHistory } from "@/data/coaching-history";
import { matches, stats } from "@/data/league";
import { pageMeta } from "@/lib/seo";
import { Directory } from "@/components/directory";
import { facts } from "@/data/facts";
import { getPlayers } from "@/data/players";
import { getSeasons } from "@/data/seasons";
import { getTransfers, eventLabels } from "@/data/transfers";
import { sections } from "@/data/navigation";
import { staff } from "@/data/staff";
import { legends } from "@/data/legends";
import { captains } from "@/data/captains";
import { managers } from "@/data/managers";
import { kits } from "@/data/kits";
import { goals, games } from "@/data/rankings";
import { events, honours } from "@/data/club";
import { getNumberRecords } from "@/data/numbers";
import { Search, type Result } from "./search";

export const metadata = pageMeta("/search", "サイト内検索",
  "チェルシーの選手、スタッフ、移籍、歴代記録をカテゴリー別に検索できます。");

export default async function SearchPage() {
  const [players, seasons, transfers, records] = await Promise.all([
    getPlayers(), getSeasons(), getTransfers(), getNumberRecords(),
  ]);
  const results: Result[] = [];
  function add(category: string, name: string, detail: string, href: string) {
    results.push({ category, name, detail, href });
  }
  for (const { items } of sections) {
    for (const [name, href, detail] of items) add("ページ", name, detail, href);
  }
  for (const p of players) {
    add("選手", p.name, [playerKana[p.slug], p.squadNumber && "#" + p.squadNumber, p.position, p.nationality, p.statusLabel, p.destination].filter(Boolean).join(" · "), "/players/" + p.slug);
  }
  for (const [name, kana, role, , bio] of legends)
    add("歴代選手", name, kana + " · " + role + " · " + bio, "/legends#" + name.replaceAll(" ", "-"));
  for (const [name, kana, story] of captains)
    add("主将", name, kana + " · " + story, "/captains#" + name.replaceAll(" ", "-"));
  for (const [year, name, kana, story] of managers)
    add("監督", name, [kana, year, story].join(" · "), "/managers#" + name.replaceAll(" ", "-"));
  for (const p of coaching.members)
    add("スタッフ", p.name, [p.kana, p.role, p.feature, p.achievement].join(" · "), "/staff#" + p.name.replaceAll(" ", "-"));
  for (const s of coachingHistory) {
    const href = "/staff#season-" + s.year.slice(0, 4);
    for (const [name, english, period, note] of s.managers)
      add("スタッフ", name, [s.year, english, period, note].join(" · "), href);
    for (const [name, note] of s.coaches)
      add("スタッフ", name, s.year + " · " + note, href);
  }
  for (const p of staff)
    add("スタッフ", p.name, [p.kana, p.role, p.team, p.note].join(" · "), "/staff#" + p.name.replaceAll(" ", "-"));
  for (const [date, opponent, venue, info] of matches)
    add("試合", opponent, [date, venue, info].join(" · "), "/matches#match-" + date);
  for (const [slug, apps, minutes, goals, assists] of stats) {
    const player = players.find(p => p.slug === slug);
    if (player) add("スタッツ", player.name, `${apps}試合 · ${minutes}分 · ${goals}得点 · ${assists}アシスト`, "/stats");
  }
  for (const s of seasons) {
    for (const [number, name] of s.members)
      add("スカッド", name, s.year + (number ? " · #" + number : ""), "/seasons#s" + s.year.slice(0, 4));
  }
  for (const e of transfers) {
    const p = players.find(player => player.slug === e.person_slug);
    if (p) add("移籍", p.name, [e.period_label, eventLabels[e.event_type], e.detail].join(" · "), "/transfers#" + p.slug);
  }
  for (const r of records)
    add("背番号", r.name, "#" + r.number + " · " + r.period, "/numbers#number-" + r.number);
  for (const [name, n] of games) add("ランキング", name, n + "試合出場", "/rankings?stat=games");
  for (const [name, n] of goals) add("ランキング", name, n + "得点", "/rankings");
  for (const [year, title, story] of kits)
    add("ユニフォーム", year + " " + title, story, "/kits#kit" + year.slice(0, 4));
  for (const [year, story] of events) add("クラブ史", String(year), String(story), "/club#history");
  for (const [name, years] of honours) add("タイトル", name, years.join(" · "), "/club#honours");
  add("クラブ史", "スタンフォード・ブリッジ", "Stamford Bridge · Fulham Broadway · スタジアム", "/club#stadium");
  facts.forEach(([, question, choices, answer, detail], i) => add("豆知識", question, choices[answer] + " · " + detail, "/facts#fact-" + (i + 1)));
  return <Directory title="サイト内検索"><Search results={results} /></Directory>;
}
