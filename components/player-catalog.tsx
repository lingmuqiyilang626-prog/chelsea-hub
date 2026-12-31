"use client";

import { normalize } from "@/lib/search";
import { playerKana } from "@/data/player-kana";
import Link from "next/link";
import { replaceFilters, useCatalogSearch } from "@/components/catalog-navigation";
import { FavoriteButton, useFavorites } from "@/components/favorites";
import { PlayerCard } from "@/components/player-card";
import type { Player, PositionGroup } from "@/data/players";

type PlayerCatalogProps = {
  players: Player[];
};

type PositionFilter = "all" | PositionGroup;

const sortOptions = [
  ["", "標準順"],
  ["number", "背番号が小さい順"],
  ["name", "名前順（A–Z）"],
  ["young", "年齢が若い順"],
  ["height", "身長が高い順"],
];

const statuses = ["first_team", "loan", "departed", "all"] as const;

const positionFilters: Array<{ label: string; value: PositionFilter }> = [
  { label: "すべて", value: "all" },
  { label: "GK", value: "goalkeeper" },
  { label: "DF", value: "defender" },
  { label: "MF", value: "midfielder" },
  { label: "FW", value: "forward" },
];

export function PlayerCatalog({ players }: PlayerCatalogProps) {
  const params = new URLSearchParams(useCatalogSearch());
  const favorites = useFavorites();
  const favoriteCount = players.filter(player => favorites.has(player.slug)).length;
  const favoritesOnly = params.get("status") === "favorites";
  const status = favoritesOnly ? "favorites" : statuses.find(key => key === params.get("status")) ?? "first_team";
  const query = params.get("q") ?? "";
  const positionFilter = positionFilters.find(
    filter => filter.value === params.get("position")
  )?.value ?? "all";

  const sort = sortOptions.find(([value]) => value === params.get("sort"))?.[0] ?? "";
  const filters = new URLSearchParams();
  if (status !== "first_team") filters.set("status", status);
  if (positionFilter !== "all") filters.set("position", positionFilter);
  if (query) filters.set("q", query);
  if (sort) filters.set("sort", sort);
  const search = filters.size ? `?${filters}` : "";

  const normalizedQuery = normalize(query).trim();

  const words = normalizedQuery.split(/\s+/).filter(Boolean);
  const filteredPlayers = players.filter((player) => {
    if (favoritesOnly) {
      if (!favorites.has(player.slug)) return false;
    } else if (status !== "all" && status !== player.status) return false;
    const text = normalize([player.name, playerKana[player.slug], player.destination].join(" "));
    const matchesName = words.every(word => text.includes(word))
      || (player.squadNumber !== null && String(player.squadNumber) === normalizedQuery.replace(/^#/, ""));
    const matchesPosition =
      positionFilter === "all" || player.positionGroup === positionFilter;

    return matchesName && matchesPosition;
  });


  if (sort) {
    filteredPlayers.sort((a, b) => {
      if (sort === "number") return (a.squadNumber ?? Infinity) - (b.squadNumber ?? Infinity);
      if (sort === "young") return (b.dateOfBirth ?? "").localeCompare(a.dateOfBirth ?? "");
      if (sort === "height") return (b.heightCm ?? 0) - (a.heightCm ?? 0);
      return a.name.localeCompare(b.name, "en");
    });
  }

  function updateFilters(key?: "status" | "position" | "q" | "sort", value = "") {
    const next = new URLSearchParams(params);
    if (!key) {
      for (const name of ["status", "position", "q", "sort"]) next.delete(name);
    } else if (!value || (key === "status" && value === "first_team") ||
               (key === "position" && value === "all")) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    replaceFilters(next.toString());
  }

  return (
    <div className="mt-6 sm:mt-12">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
        <fieldset className="mb-4 min-w-0 sm:mb-6">
          <legend className="text-sm font-semibold text-slate-200">表示する選手</legend>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {statuses.map(key => (
              <button type="button" key={key} aria-pressed={status === key}
                onClick={() => updateFilters("status", key)}
                className={`min-h-11 rounded-lg px-1 py-2 sm:px-4 text-sm font-semibold ${status === key ? "bg-blue-600" : "bg-white/10 hover:bg-white/20"}`}>
                {{first_team: "トップチーム", loan: "ローン中", departed: "退団済み", all: "全選手"}[key]}
                {" "}{players.filter(p => key === "all" || p.status === key).length}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-pressed={favoritesOnly}
            onClick={() => updateFilters("status", favoritesOnly ? "all" : "favorites")}
            className="mt-2 min-h-11 w-full rounded-lg bg-white/10 px-4 text-sm font-semibold text-amber-200 hover:bg-white/20 aria-pressed:bg-amber-300 aria-pressed:text-slate-950 sm:w-auto"
          >
            ★ お気に入り {favoriteCount}
          </button>
          <p className="mt-2 text-xs text-slate-300">☆ で登録すると、このブラウザに保存されます。</p>
        </fieldset>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <label
              htmlFor="player-search"
              className="text-sm font-semibold text-slate-200"
            >
              選手名・背番号・移籍先で検索
            </label>
            <input
              id="player-search"
              type="search"
              value={query}
              onChange={(event) => updateFilters("q", event.target.value)}
              placeholder="例: パーマー、Palmer、10、コモ"
              className="mt-2 block w-full rounded-lg border border-white/15 bg-slate-950 px-4 py-3 text-base text-white placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
            />
          </div>

          <fieldset className="min-w-0">
            <legend className="text-sm font-semibold text-slate-200">
              ポジション
            </legend>
            <div className="mt-2 grid grid-cols-[1.4fr_repeat(4,1fr)] gap-1 sm:flex sm:flex-wrap sm:gap-2">
              {positionFilters.map((filter) => {
                const isSelected = positionFilter === filter.value;

                return (
                  <button
                    key={filter.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => updateFilters("position", filter.value)}
                    className={`min-h-11 rounded-lg px-1 py-2 sm:px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
                      isSelected
                        ? "bg-blue-600 text-white"
                        : "bg-white/10 text-slate-200 hover:bg-white/15"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <label className="flex w-full items-center gap-3 text-sm sm:w-auto">
            並び替え
            <select
              value={sort}
              onChange={event => updateFilters("sort", event.target.value)}
              className="min-h-11 flex-1 rounded-lg border border-white/20 bg-slate-900 px-2 text-base"
            >
              {sortOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <p className="text-sm text-slate-300" aria-live="polite">
            表示中 {filteredPlayers.length}名 / 全{players.length}名
          </p>
          <button
            type="button"
            onClick={() => updateFilters()}
            disabled={!search}
            className="min-h-11 rounded-lg border border-white/15 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            条件をリセット
          </button>
        </div>
      </div>

      {filteredPlayers.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPlayers.map((player) => (
            <div key={player.slug} className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-blue-200">
                  {player.squadNumber !== null ? "#" + player.squadNumber + " · " : ""}
                  {player.statusLabel}{player.destination && " · " + player.destination}
                </p>
                <FavoriteButton
                  compact
                  name={player.name}
                  slug={player.slug}
                  active={favorites.has(player.slug)}
                />
              </div>
              <PlayerCard player={player} search={search} />
              <Link
                href={`/compare?left=${player.slug}`}
                aria-label={`${player.name}を比較する`}
                className="mt-auto rounded-lg border border-white/15 py-3 text-center text-sm font-semibold text-blue-200 hover:bg-white/10"
              >
                この選手を比較する
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="mt-8 rounded-2xl border border-dashed border-white/20 bg-white/5 px-6 py-12 text-center text-slate-300"
          role="status"
        >
          {favoritesOnly && !favoriteCount ? (
            <>
              <p>お気に入りはまだありません。</p>
              <button
                type="button"
                className="mt-3 min-h-11 px-4 font-semibold text-blue-300 underline"
                onClick={() => replaceFilters("status=all")}
              >
                全選手から探す
              </button>
            </>
          ) : "条件に一致する選手が見つかりませんでした。"}
        </div>
      )}
    </div>
  );
}
