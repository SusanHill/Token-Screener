import { Suspense } from "react";
import { FilterPanel } from "@/components/FilterPanel";
import { SearchBar } from "@/components/SearchBar";
import { TokenTable } from "@/components/TokenTable";
import { getTokenList } from "@/lib/aggregator";
import { Protocol } from "@/lib/types";

export default async function ExplorePage({
  searchParams
}: {
  searchParams: Promise<{ protocol?: string; status?: string; search?: string }>;
}) {
  const params = await searchParams;
  const protocol = (params.protocol as Protocol | "all" | undefined) ?? "all";
  const status = (params.status as "minting" | "minted" | "all" | undefined) ?? "all";
  const search = params.search ?? "";
  const tokens = await getTokenList({ protocol, status, search });

  return (
    <main className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <FilterPanel protocol={protocol} status={status} search={search} />
      <section className="space-y-4">
        <div className="rounded-3xl border border-line bg-panel/80 p-5">
          <h2 className="text-2xl font-semibold">Explore Tokens</h2>
          <p className="mt-1 text-sm text-muted">Search, filter, and sort the aggregated Bitcoin token directory.</p>
          <div className="mt-4 max-w-xl">
            <Suspense fallback={<div className="h-12 rounded-2xl border border-line bg-panelAlt" />}>
              <SearchBar />
            </Suspense>
          </div>
        </div>
        <TokenTable tokens={tokens} />
      </section>
    </main>
  );
}
