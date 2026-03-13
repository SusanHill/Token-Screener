"use client";

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { Holder } from "@/lib/types";

export function HolderPieChart({ holders }: { holders: Holder[] }) {
  const top10 = holders.slice(0, 10).reduce((sum, holder) => sum + holder.share, 0);
  const data = [
    { name: "Top 10", value: Number(top10.toFixed(2)) },
    { name: "Rest", value: Number((100 - top10).toFixed(2)) }
  ];

  return (
    <div className="rounded-3xl border border-line bg-panel/80 p-4">
      <h3 className="text-lg font-semibold">Holder Distribution</h3>
      <p className="mt-1 text-sm text-muted">Top 10 holders own {top10.toFixed(2)}% of supply</p>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={55} outerRadius={90}>
              <Cell fill="#2dd4bf" />
              <Cell fill="#1c3550" />
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
