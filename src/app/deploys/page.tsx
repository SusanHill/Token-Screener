import { DeployCard } from "@/components/DeployCard";
import { getDeployFeed } from "@/lib/aggregator";

export default async function DeploysPage() {
  const deploys = await getDeployFeed();

  return (
    <main className="space-y-4">
      <div className="rounded-3xl border border-line bg-panel/80 p-5">
        <h2 className="text-2xl font-semibold">New Deploys Feed</h2>
        <p className="mt-1 text-sm text-muted">Polling-friendly feed structure for the latest Bitcoin token deployments.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {deploys.map((item) => (
          <DeployCard key={`${item.protocol}-${item.ticker}`} item={item} />
        ))}
      </div>
    </main>
  );
}
