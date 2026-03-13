export type Protocol = "brc-20" | "runes";

export type Timeframe = "1H" | "4H" | "1D" | "1W";

export type TokenSummary = {
  ticker: string;
  protocol: Protocol;
  icon: string;
  inscriptionId: string;
  priceSats: number | null;
  priceUsd: number | null;
  change24h: number;
  change7d: number;
  volume24h: number;
  marketCap: number;
  fdv: number;
  holders: number;
  deployDate: string;
  maxSupply: number;
  mintedSupply: number;
  mintLimit: number;
  transactions: number;
  sparkline: number[];
  status: "minting" | "minted";
};

export type ChartPoint = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export type Holder = {
  rank: number;
  address: string;
  balance: number;
  share: number;
};

export type ActivityItem = {
  id: string;
  timestamp: string;
  type: "mint" | "transfer" | "sale";
  from: string;
  to: string;
  amount: number;
  priceSats: number | null;
};

export type DeployItem = {
  ticker: string;
  protocol: Protocol;
  time: string;
  maxSupply: number;
  mintLimit: number;
  mintedSupply: number;
  creator: string;
  hot: boolean;
};

export type GlobalStats = {
  brc20Count: number;
  runesCount: number;
  volume24h: number;
};

export type TokenDetail = TokenSummary & {
  high24h: number | null;
  low24h: number | null;
  deployInscription: string;
  holdersTop: Holder[];
  activity: ActivityItem[];
  dailyMint: { date: string; amount: number }[];
  chart: Record<Timeframe, ChartPoint[]>;
};
