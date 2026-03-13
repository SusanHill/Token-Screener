import { Protocol } from "@/lib/types";

export function ProtocolBadge({ protocol }: { protocol: Protocol }) {
  const styles =
    protocol === "brc-20"
      ? "border-cyan-400/30 bg-cyan-500/10 text-cyan-300"
      : "border-amber-400/30 bg-amber-500/10 text-amber-300";

  return <span className={`rounded-full border px-2 py-1 text-xs uppercase tracking-wide ${styles}`}>{protocol}</span>;
}
