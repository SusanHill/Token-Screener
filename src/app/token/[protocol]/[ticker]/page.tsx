import { notFound } from "next/navigation";
import { ActivityFeed } from "@/components/ActivityFeed";
import { CandlestickChart } from "@/components/CandlestickChart";
import { HolderPieChart } from "@/components/HolderPieChart";
import { HoldersTable } from "@/components/HoldersTable";
import { MintProgress } from "@/components/MintProgress";
import { PriceChange } from "@/components/PriceChange";
import { ProtocolBadge } from "@/components/ProtocolBadge";
import { getToken } from "@/lib/aggregator";
import { formatCompact, formatCurrency, formatNumber, formatSats } from "@/lib/format";
import { Protocol, Timeframe } from "@/lib/types";

const activeTimeframe: Timeframe = "1D";

export default async function TokenDetailPage({
  params
}: {
  params: Promise<{ protocol: Protocol; ticker: string }>;
}) {
  const { protocol, ticker } = await params;
  const token = await getToken(protocol, ticker);

  if (!token) notFound();

  const infoItems = [
    ["Deploy Date", new Date(token.deployDate).toLocaleDateString("en-US")],
    ["Max Supply", formatNumber(token.maxSupply)],
    ["Mint Limit", formatNumber(token.mintLimit)],
    ["Minted", `${formatNumber(token.mintedSupply)} (${((token.mintedSupply / token.maxSupply) * 100).toFixed(1)}%)`],
    ["Holders", formatNumber(token.holders)],
    ["Transactions", formatNumber(token.transactions)],
    ["Deploy Inscription", token.deployInscription]
  ];

  return (
    <main className="space-y-6">
      <section className="rounded-3xl border border-line bg-panel/80 p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-panelAlt text-xl font-semibold">{token.icon}</span>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-3xl font-semibold">{token.ticker}</h2>
                  <ProtocolBadge protocol={token.protocol} />
                </div>
                <p className="mt-1 text-sm text-muted">Inscription #{token.inscriptionId}</p>
              </div>
            </div>
          </div>
          <div className="grid gap-4 text-sm md:grid-cols-3">
            <div>
              <p className="text-muted">Current Price</p>
              <p className="mt-1 text-xl font-semibold">{formatSats(token.priceSats)}</p>
              <p className="text-xs text-muted">{formatCurrency(token.priceUsd)}</p>
            </div>
            <div>
              <p className="text-muted">24h Change</p>
              <p className="mt-1 text-xl font-semibold"><PriceChange value={token.change24h} /></p>
              <p className="text-xs text-muted">
                High {formatSats(token.high24h)} / Low {formatSats(token.low24h)}
              </p>
            </div>
            <div>
              <p className="text-muted">Liquidity Metrics</p>
              <p className="mt-1 text-xl font-semibold">${formatCompact(token.marketCap)}</p>
              <p className="text-xs text-muted">FDV ${formatCompact(token.fdv)} · Vol ${formatCompact(token.volume24h)}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <div className="space-y-4">
          <div className="rounded-3xl border border-line bg-panel/80 p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Price Chart</h3>
                <p className="text-sm text-muted">Timeframe {activeTimeframe}</p>
              </div>
              <div className="flex gap-2">
                {(["1H", "4H", "1D", "1W"] as Timeframe[]).map((timeframe) => (
                  <span
                    key={timeframe}
                    className={`rounded-full border px-3 py-2 text-xs ${timeframe === activeTimeframe ? "border-accent bg-accent/10 text-text" : "border-line text-muted"}`}
                  >
                    {timeframe}
                  </span>
                ))}
              </div>
            </div>
            <CandlestickChart data={token.chart[activeTimeframe]} />
          </div>
          <ActivityFeed items={token.activity} />
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl border border-line bg-panel/80 p-4">
            <h3 className="text-lg font-semibold">Token Info</h3>
            <div className="mt-4 space-y-3 text-sm">
              {infoItems.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-line/50 pb-3 last:border-none last:pb-0">
                  <span className="text-muted">{label}</span>
                  <span className="text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>
          <HolderPieChart holders={token.holdersTop} />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <HoldersTable holders={token.holdersTop} />
        {token.status === "minting" ? (
          <MintProgress mintedSupply={token.mintedSupply} maxSupply={token.maxSupply} dailyMint={token.dailyMint} />
        ) : (
          <div className="rounded-3xl border border-line bg-panel/80 p-6">
            <h3 className="text-lg font-semibold">Mint Status</h3>
            <p className="mt-3 text-sm text-muted">This token is fully minted. No remaining supply is available.</p>
          </div>
        )}
      </section>
    </main>
  );
}
