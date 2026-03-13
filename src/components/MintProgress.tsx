"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function MintProgress({
  mintedSupply,
  maxSupply,
  dailyMint
}: {
  mintedSupply: number;
  maxSupply: number;
  dailyMint: { date: string; amount: number }[];
}) {
  const progress = Math.min((mintedSupply / maxSupply) * 100, 100);

  return (
    <div className="rounded-3xl border border-line bg-panel/80 p-4">
      <h3 className="text-lg font-semibold">Mint Progress</h3>
      <div className="mt-4">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-muted">Minted / Max Supply</span>
          <span>{progress.toFixed(1)}%</span>
        </div>
        <div className="h-3 rounded-full bg-panelAlt">
          <div className="h-3 rounded-full bg-accent" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <div className="mt-6 h-60">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dailyMint}>
            <CartesianGrid stroke="#1c3550" vertical={false} />
            <XAxis dataKey="date" stroke="#7f97b2" />
            <YAxis stroke="#7f97b2" />
            <Tooltip />
            <Bar dataKey="amount" fill="#2dd4bf" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
