"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const filterChange = "catalog-filter-change";

function subscribe(refresh: () => void) {
  window.addEventListener("popstate", refresh);
  window.addEventListener(filterChange, refresh);
  return () => {
    window.removeEventListener("popstate", refresh);
    window.removeEventListener(filterChange, refresh);
  };
}

// Keep the default directory in the static HTML and read the URL after hydration.
export function useCatalogSearch() {
  return useSyncExternalStore(subscribe, () => window.location.search, () => "");
}

export function replaceFilters(search: string) {
  const url = new URL(window.location.href);
  url.search = search;
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(filterChange));
}

export function CatalogBackLink() {
  const params = new URLSearchParams(useCatalogSearch());
  const filters = new URLSearchParams();
  for (const key of ["status", "position", "q", "sort"]) {
    const value = params.get(key);
    if (value) filters.set(key, value);
  }
  return (
    <Link
      href={filters.size ? `/players?${filters}` : "/players"}
      className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-300 hover:text-blue-200 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
    >
      ← 選手一覧へ戻る
    </Link>
  );
}
