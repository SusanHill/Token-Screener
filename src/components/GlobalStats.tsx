import { formatCompact } from "@/lib/format";
import { GlobalStats as GlobalStatsType } from "@/lib/types";

export function GlobalStats({ stats }: { stats: GlobalStatsType }) {
  const items = [
    { label: "BRC-20 Tokens", value: formatCompact(stats.brc20Count) },
    { label: "Runes Tokens", value: formatCompact(stats.runesCount) },
    { label: "24h Volume", value: `$${formatCompact(stats.volume24h)}` }
  ];

  return (
    <div className="grid gap-3 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="rounded-3xl border border-line bg-panel/80 p-4">
          <p className="text-xs uppercase tracking-[0.25em] text-muted">{item.label}</p>
          <p className="mt-2 text-2xl font-semibold text-text">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
