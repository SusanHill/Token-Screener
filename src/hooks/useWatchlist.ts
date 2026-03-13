"use client";

import { useEffect, useMemo, useState } from "react";
import { readWatchlist, writeWatchlist } from "@/store/watchlist";

export function useWatchlist() {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    setItems(readWatchlist());
  }, []);

  const itemSet = useMemo(() => new Set(items), [items]);

  function toggle(id: string) {
    setItems((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      writeWatchlist(next);
      return next;
    });
  }

  return { items, itemSet, toggle };
}
