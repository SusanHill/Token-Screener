import { Suspense } from "react";
import { DeployCard } from "@/components/DeployCard";
import { GlobalStats } from "@/components/GlobalStats";
import { PriceChange } from "@/components/PriceChange";
import { SearchBar } from "@/components/SearchBar";
import { TokenTable } from "@/components/TokenTable";
import { getDeployFeed, getGlobalStats, getTokenList } from "@/lib/aggregator";
import { formatCurrency, formatSats } from "@/lib/format";

export default async function HomePage() {
  const [stats, tokens, deploys] = await Promise.all([getGlobalStats(), getTokenList(), getDeployFeed()]);
  const trending = tokens.slice(0, 20);
  const gainers = [...tokens].sort((a, b) => b.change24h - a.change24h).slice(0, 5);
  const losers = [...tokens].sort((a, b) => a.change24h - b.change24h).slice(0, 5);

  return (
    <main className="space-y-6">
      <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border border-line bg-panel/80 p-5">
          <p className="text-xs uppercase tracking-[0.35em] text-accent">Market terminal</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight">Track BRC-20 and Runes flows before the crowd does.</h2>
          <p className="mt-3 max-w-2xl text-sm text-muted">
            Volume leaders, fresh deploys, holder concentration, and local watchlist in one screen.
          </p>
          <div className="mt-5 max-w-xl">
            <Suspense fallback={<div className="h-12 rounded-2xl border border-line bg-panelAlt" />}>
              <SearchBar />
            </Suspense>
          </div>
        </div>
        <GlobalStats stats={stats} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.7fr_0.9fr]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Trending Tokens</h2>
            <p className="text-sm text-muted">Top 20 by 24h volume</p>
          </div>
          <TokenTable tokens={trending} />
        </div>
        <div className="grid gap-4">
          <div className="rounded-3xl border border-line bg-panel/80 p-4">
            <h3 className="text-lg font-semibold">Top Gainers</h3>
            <div className="mt-4 space-y-3">
              {gainers.map((token) => (
                <div key={token.ticker} className="rounded-2xl border border-line bg-panelAlt p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{token.ticker}</p>
                      <p className="text-xs text-muted">{formatSats(token.priceSats)} · {formatCurrency(token.priceUsd)}</p>
                    </div>
                    <PriceChange value={token.change24h} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-panel/80 p-4">
            <h3 className="text-lg font-semibold">Top Losers</h3>
            <div className="mt-4 space-y-3">
              {losers.map((token) => (
                <div key={token.ticker} className="rounded-2xl border border-line bg-panelAlt p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{token.ticker}</p>
                      <p className="text-xs text-muted">{formatSats(token.priceSats)} · {formatCurrency(token.priceUsd)}</p>
                    </div>
                    <PriceChange value={token.change24h} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">New Deploys</h2>
          <p className="text-sm text-muted">Latest 10 token launches</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {deploys.map((item) => (
            <DeployCard key={`${item.protocol}-${item.ticker}`} item={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
