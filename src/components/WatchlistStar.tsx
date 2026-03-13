"use client";

import { useWatchlist } from "@/hooks/useWatchlist";

export function WatchlistStar({ id }: { id: string }) {
  const { itemSet, toggle } = useWatchlist();
  const active = itemSet.has(id);

  return (
    <button
      type="button"
      aria-label="Toggle watchlist"
      onClick={() => toggle(id)}
      className={`rounded-full border px-2 py-1 text-xs ${active ? "border-amber-300 bg-amber-400/15 text-amber-200" : "border-line bg-panelAlt text-muted"}`}
    >
      {active ? "★" : "☆"}
    </button>
  );
}
