import Link from "next/link";
import { formatCompact, formatCurrency, formatSats } from "@/lib/format";
import { TokenSummary } from "@/lib/types";
import { PriceChange } from "@/components/PriceChange";
import { ProtocolBadge } from "@/components/ProtocolBadge";
import { Sparkline } from "@/components/Sparkline";
import { WatchlistStar } from "@/components/WatchlistStar";

export function TokenTable({ tokens }: { tokens: TokenSummary[] }) {
  return (
    <div className="scrollbar-thin overflow-x-auto rounded-3xl border border-line bg-panel/80">
      <table className="min-w-full text-sm">
        <thead className="text-left text-xs uppercase tracking-[0.25em] text-muted">
          <tr className="border-b border-line">
            <th className="px-4 py-4">#</th>
            <th className="px-4 py-4">Token</th>
            <th className="px-4 py-4">Price</th>
            <th className="px-4 py-4">24h</th>
            <th className="px-4 py-4">7d</th>
            <th className="px-4 py-4">Volume</th>
            <th className="px-4 py-4">Market Cap</th>
            <th className="px-4 py-4">Trend</th>
            <th className="px-4 py-4"></th>
          </tr>
        </thead>
        <tbody>
          {tokens.map((token, index) => (
            <tr key={`${token.protocol}-${token.ticker}`} className="border-b border-line/70 last:border-none">
              <td className="px-4 py-4 text-muted">{index + 1}</td>
              <td className="px-4 py-4">
                <Link href={`/token/${token.protocol}/${token.ticker}`} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-panelAlt text-sm font-semibold">
                    {token.icon}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{token.ticker}</span>
                      <ProtocolBadge protocol={token.protocol} />
                    </div>
                    <p className="text-xs text-muted">#{token.inscriptionId}</p>
                  </div>
                </Link>
              </td>
              <td className="px-4 py-4">
                <p>{formatSats(token.priceSats)}</p>
                <p className="text-xs text-muted">{formatCurrency(token.priceUsd)}</p>
              </td>
              <td className="px-4 py-4"><PriceChange value={token.change24h} /></td>
              <td className="px-4 py-4"><PriceChange value={token.change7d} /></td>
              <td className="px-4 py-4">${formatCompact(token.volume24h)}</td>
              <td className="px-4 py-4">${formatCompact(token.marketCap)}</td>
              <td className="px-4 py-4"><Sparkline points={token.sparkline} /></td>
              <td className="px-4 py-4">
                <WatchlistStar id={`${token.protocol}:${token.ticker}`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
