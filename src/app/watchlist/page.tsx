"use client";

import { useEffect, useState } from "react";
import { TokenTable } from "@/components/TokenTable";
import { mockTokens } from "@/lib/mock-data";
import { TokenSummary } from "@/lib/types";
import { readWatchlist } from "@/store/watchlist";

export default function WatchlistPage() {
  const [tokens, setTokens] = useState<TokenSummary[]>([]);

  useEffect(() => {
    const ids = new Set(readWatchlist());
    setTokens(mockTokens.filter((item) => ids.has(`${item.protocol}:${item.ticker}`)));
  }, []);

  return (
    <main className="space-y-4">
      <div className="rounded-3xl border border-line bg-panel/80 p-5">
        <h2 className="text-2xl font-semibold">Watchlist</h2>
        <p className="mt-1 text-sm text-muted">Saved locally in browser storage.</p>
      </div>
      {tokens.length ? (
        <TokenTable tokens={tokens} />
      ) : (
        <div className="rounded-3xl border border-dashed border-line bg-panel/60 p-10 text-center text-muted">
          No saved tokens yet. Use the star icon in the tables to build the watchlist.
        </div>
      )}
    </main>
  );
}
