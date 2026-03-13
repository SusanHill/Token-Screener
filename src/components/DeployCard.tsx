import Link from "next/link";
import { formatDateTime, formatNumber } from "@/lib/format";
import { DeployItem } from "@/lib/types";
import { ProtocolBadge } from "@/components/ProtocolBadge";

export function DeployCard({ item }: { item: DeployItem }) {
  const progress = Math.min((item.mintedSupply / item.maxSupply) * 100, 100);

  return (
    <div className="rounded-3xl border border-line bg-panel/80 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold">{item.ticker}</h3>
            <ProtocolBadge protocol={item.protocol} />
            {item.hot ? <span className="rounded-full bg-rose-500/15 px-2 py-1 text-xs text-rose-300">Fast mint</span> : null}
          </div>
          <p className="mt-1 text-sm text-muted">{formatDateTime(item.time)}</p>
        </div>
        <Link href={`/token/${item.protocol}/${item.ticker}`} className="rounded-full border border-line px-3 py-2 text-xs text-text">
          View Token
        </Link>
      </div>
      <div className="mt-4 grid gap-3 text-sm text-muted md:grid-cols-3">
        <p>Max Supply: <span className="text-text">{formatNumber(item.maxSupply)}</span></p>
        <p>Mint Limit: <span className="text-text">{formatNumber(item.mintLimit)}</span></p>
        <p>Creator: <span className="text-text">{item.creator.slice(0, 10)}...</span></p>
      </div>
      <div className="mt-4">
        <div className="mb-2 flex justify-between text-xs text-muted">
          <span>Mint progress</span>
          <span>{progress.toFixed(1)}%</span>
        </div>
        <div className="h-2 rounded-full bg-panelAlt">
          <div className="h-2 rounded-full bg-accent" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
