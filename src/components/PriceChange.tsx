import { formatPercent } from "@/lib/format";

export function PriceChange({ value }: { value: number }) {
  const tone = value >= 0 ? "text-emerald-400" : "text-rose-400";
  return <span className={tone}>{formatPercent(value)}</span>;
}
