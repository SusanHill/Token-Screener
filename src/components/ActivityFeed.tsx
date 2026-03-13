import { formatAddress, formatDateTime, formatNumber, formatSats } from "@/lib/format";
import { ActivityItem } from "@/lib/types";

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  return (
    <div className="rounded-3xl border border-line bg-panel/80 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Activity Feed</h3>
        <span className="text-xs uppercase tracking-[0.25em] text-muted">Latest 14</span>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-[0.25em] text-muted">
            <tr>
              <th className="py-2">Time</th>
              <th className="py-2">Type</th>
              <th className="py-2">From</th>
              <th className="py-2">To</th>
              <th className="py-2">Amount</th>
              <th className="py-2">Price</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-line/60">
                <td className="py-3">{formatDateTime(item.timestamp)}</td>
                <td className="py-3 uppercase text-accent">{item.type}</td>
                <td className="py-3 text-muted">{formatAddress(item.from)}</td>
                <td className="py-3 text-muted">{formatAddress(item.to)}</td>
                <td className="py-3">{formatNumber(item.amount)}</td>
                <td className="py-3">{formatSats(item.priceSats)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
