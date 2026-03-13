import { remember } from "@/lib/cache";
import { getTokenDetail, mockDeploys, mockStats, mockTokens } from "@/lib/mock-data";
import { DeployItem, GlobalStats, Protocol, TokenDetail, TokenSummary } from "@/lib/types";

type ListOptions = {
  protocol?: Protocol | "all";
  search?: string;
  status?: "minting" | "minted" | "all";
  sort?: keyof TokenSummary;
  order?: "asc" | "desc";
};

export async function getTokenList(options: ListOptions = {}): Promise<TokenSummary[]> {
  return remember(`tokens:${JSON.stringify(options)}`, 60_000, async () => {
    let items = [...mockTokens];

    if (options.protocol && options.protocol !== "all") {
      items = items.filter((item) => item.protocol === options.protocol);
    }

    if (options.status && options.status !== "all") {
      items = items.filter((item) => item.status === options.status);
    }

    if (options.search) {
      const query = options.search.toLowerCase();
      items = items.filter((item) => item.ticker.toLowerCase().includes(query) || item.inscriptionId.includes(query));
    }

    const sortKey = options.sort ?? "volume24h";
    const direction = options.order === "asc" ? 1 : -1;

    items.sort((left, right) => {
      const a = left[sortKey];
      const b = right[sortKey];
      if (typeof a === "number" && typeof b === "number") {
        return (a - b) * direction;
      }
      return String(a).localeCompare(String(b)) * direction;
    });

    return items;
  });
}

export async function getGlobalStats(): Promise<GlobalStats> {
  return remember("global-stats", 60_000, async () => mockStats);
}

export async function getDeployFeed(protocol?: Protocol | "all"): Promise<DeployItem[]> {
  return remember(`deploys:${protocol ?? "all"}`, 30_000, async () => {
    if (!protocol || protocol === "all") return mockDeploys;
    return mockDeploys.filter((item) => item.protocol === protocol);
  });
}

export async function getToken(protocol: Protocol, ticker: string): Promise<TokenDetail | undefined> {
  return remember(`token:${protocol}:${ticker}`, 60_000, async () => getTokenDetail(protocol, ticker));
}
