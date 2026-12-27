"use client";

import { useMemo, useSyncExternalStore } from "react";

const storageKey = "chelsea-hub:favorites";
const changeEvent = "chelsea-hub:favorites-changed";

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener(changeEvent, refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener(changeEvent, refresh);
  };
}

function snapshot() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function parse(raw: string | null): Set<string> {
  try {
    const values: unknown = JSON.parse(raw ?? "[]");
    if (Array.isArray(values)) {
      return new Set(values.filter(value => typeof value === "string"));
    }
  } catch {
    // A malformed entry can be replaced on the next save.
  }
  return new Set();
}

export function useFavorites() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  return useMemo(() => parse(raw), [raw]);
}

function toggle(slug: string) {
  const next = parse(snapshot());
  if (next.has(slug)) next.delete(slug);
  else next.add(slug);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...next]));
    window.dispatchEvent(new Event(changeEvent));
  } catch {
    window.alert("お気に入りを保存できませんでした。ブラウザの保存設定と空き容量をご確認ください。");
  }
}

type Props = { slug: string; name: string };

export function FavoriteButton({ slug, name, active, compact = false }: Props & {
  active: boolean;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={`${name}のお気に入り`}
      aria-pressed={active}
      title={active ? "お気に入りから解除" : "お気に入りに登録"}
      onClick={() => toggle(slug)}
      className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-xl border text-sm font-semibold focus-visible:outline-2 focus-visible:outline-blue-300 ${compact ? "" : "mt-4 px-4"} ${active ? "border-amber-300/50 bg-amber-300/10 text-amber-300" : "border-white/15 text-slate-200 hover:bg-white/10"}`}
    >
      <span aria-hidden="true" className="text-xl">{active ? "★" : "☆"}</span>
      {!compact && (active ? "お気に入り登録済み" : "お気に入りに登録")}
    </button>
  );
}

export function ProfileFavorite(props: Props) {
  const favorites = useFavorites();
  return <FavoriteButton {...props} active={favorites.has(props.slug)} />;
}
