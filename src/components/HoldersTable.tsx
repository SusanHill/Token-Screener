import { formatAddress, formatNumber, formatPercent } from "@/lib/format";
import { Holder } from "@/lib/types";

export function HoldersTable({ holders }: { holders: Holder[] }) {
  return (
    <div className="rounded-3xl border border-line bg-panel/80 p-4">
      <h3 className="text-lg font-semibold">Top Holders</h3>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-[0.25em] text-muted">
            <tr>
              <th className="py-2">Rank</th>
              <th className="py-2">Address</th>
              <th className="py-2">Balance</th>
              <th className="py-2">% Supply</th>
            </tr>
          </thead>
          <tbody>
            {holders.map((holder) => (
              <tr key={holder.rank} className="border-t border-line/60">
                <td className="py-3">{holder.rank}</td>
                <td className="py-3 text-muted">{formatAddress(holder.address)}</td>
                <td className="py-3">{formatNumber(holder.balance)}</td>
                <td className="py-3">{formatPercent(holder.share)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
