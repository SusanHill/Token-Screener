import Link from "next/link";

type FilterPanelProps = {
  protocol?: string;
  status?: string;
  search?: string;
};

export function FilterPanel({ protocol = "all", status = "all", search = "" }: FilterPanelProps) {
  const protocols = ["all", "brc-20", "runes"];
  const statuses = ["all", "minting", "minted"];

  return (
    <aside className="rounded-3xl border border-line bg-panel/80 p-4">
      <h3 className="text-lg font-semibold">Filters</h3>
      <div className="mt-4 space-y-4">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.25em] text-muted">Protocol</p>
          <div className="flex flex-wrap gap-2">
            {protocols.map((item) => (
              <Link
                key={item}
                href={`/explore?protocol=${item}&status=${status}${search ? `&search=${search}` : ""}`}
                className={`rounded-full border px-3 py-2 text-sm ${protocol === item ? "border-accent bg-accent/10 text-text" : "border-line text-muted"}`}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.25em] text-muted">Status</p>
          <div className="flex flex-wrap gap-2">
            {statuses.map((item) => (
              <Link
                key={item}
                href={`/explore?protocol=${protocol}&status=${item}${search ? `&search=${search}` : ""}`}
                className={`rounded-full border px-3 py-2 text-sm ${status === item ? "border-accent bg-accent/10 text-text" : "border-line text-muted"}`}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
