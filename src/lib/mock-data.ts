import { ActivityItem, ChartPoint, DeployItem, GlobalStats, Holder, Protocol, Timeframe, TokenDetail, TokenSummary } from "@/lib/types";

const now = Date.now();

function chart(base: number, volatility: number, points: number, stepHours: number): ChartPoint[] {
  return Array.from({ length: points }, (_, index) => {
    const time = Math.floor((now - (points - index) * stepHours * 3600 * 1000) / 1000);
    const wave = Math.sin(index / 2.5) * volatility;
    const open = base + wave;
    const close = open + Math.cos(index / 3) * (volatility * 0.8);
    const high = Math.max(open, close) + volatility * 0.6;
    const low = Math.min(open, close) - volatility * 0.6;
    return {
      time,
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume: Math.round((base * 120 + index * 450) * (1 + Math.abs(wave / 100)))
    };
  });
}

function holders(maxSupply: number): Holder[] {
  return Array.from({ length: 20 }, (_, index) => {
    const share = Number((7 / (index + 2)).toFixed(2));
    return {
      rank: index + 1,
      address: `bc1q${Math.random().toString(36).slice(2, 16)}${index}`,
      balance: Math.round(maxSupply * (share / 100)),
      share
    };
  });
}

function activity(ticker: string): ActivityItem[] {
  return Array.from({ length: 14 }, (_, index) => ({
    id: `${ticker}-${index}`,
    timestamp: new Date(now - index * 45 * 60 * 1000).toISOString(),
    type: (["mint", "transfer", "sale"] as const)[index % 3],
    from: `bc1qfrom${ticker.toLowerCase()}${index}`,
    to: `bc1qto${ticker.toLowerCase()}${index}`,
    amount: 25000 * (index + 1),
    priceSats: index % 3 === 2 ? 15 + index * 0.3 : null
  }));
}

const baseTokens: TokenSummary[] = [
  {
    ticker: "ORDI",
    protocol: "brc-20",
    icon: "O",
    inscriptionId: "8745231",
    priceSats: 188.4,
    priceUsd: 123.11,
    change24h: 8.4,
    change7d: 17.2,
    volume24h: 4200000,
    marketCap: 96000000,
    fdv: 99000000,
    holders: 64521,
    deployDate: "2025-02-17T10:20:00.000Z",
    maxSupply: 21000000,
    mintedSupply: 21000000,
    mintLimit: 1000,
    transactions: 184321,
    sparkline: [110, 120, 125, 133, 128, 141, 149],
    status: "minted"
  },
  {
    ticker: "SATS",
    protocol: "brc-20",
    icon: "S",
    inscriptionId: "9912031",
    priceSats: 2.13,
    priceUsd: 1.39,
    change24h: -3.8,
    change7d: 6.1,
    volume24h: 3100000,
    marketCap: 71000000,
    fdv: 73000000,
    holders: 88210,
    deployDate: "2025-03-01T10:20:00.000Z",
    maxSupply: 2100000000000,
    mintedSupply: 2100000000000,
    mintLimit: 100000000,
    transactions: 246921,
    sparkline: [2.5, 2.4, 2.33, 2.29, 2.18, 2.12, 2.13],
    status: "minted"
  },
  {
    ticker: "NOVA",
    protocol: "runes",
    icon: "N",
    inscriptionId: "7723512",
    priceSats: 44.7,
    priceUsd: 29.19,
    change24h: 22.6,
    change7d: 31.5,
    volume24h: 1850000,
    marketCap: 25300000,
    fdv: 33500000,
    holders: 9201,
    deployDate: "2026-03-08T10:20:00.000Z",
    maxSupply: 42000000,
    mintedSupply: 31700000,
    mintLimit: 4200,
    transactions: 28391,
    sparkline: [21, 24, 29, 31, 36, 40, 45],
    status: "minting"
  },
  {
    ticker: "PUPS",
    protocol: "runes",
    icon: "P",
    inscriptionId: "7723513",
    priceSats: 28.9,
    priceUsd: 18.87,
    change24h: -9.7,
    change7d: -16.4,
    volume24h: 1620000,
    marketCap: 19000000,
    fdv: 19000000,
    holders: 7012,
    deployDate: "2025-12-28T10:20:00.000Z",
    maxSupply: 50000000,
    mintedSupply: 50000000,
    mintLimit: 5000,
    transactions: 19283,
    sparkline: [44, 41, 38, 35, 34, 31, 29],
    status: "minted"
  },
  {
    ticker: "TRAC",
    protocol: "brc-20",
    icon: "T",
    inscriptionId: "6651322",
    priceSats: 70.1,
    priceUsd: 45.77,
    change24h: 3.2,
    change7d: 11.7,
    volume24h: 1180000,
    marketCap: 15200000,
    fdv: 17200000,
    holders: 18291,
    deployDate: "2025-07-14T10:20:00.000Z",
    maxSupply: 210000000,
    mintedSupply: 184000000,
    mintLimit: 10000,
    transactions: 46321,
    sparkline: [61, 62, 64, 66, 67, 68, 70],
    status: "minting"
  }
];

export const mockTokens: TokenSummary[] = Array.from({ length: 16 }, (_, index) => {
  const seed = baseTokens[index % baseTokens.length];
  return {
    ...seed,
    ticker: index < baseTokens.length ? seed.ticker : `${seed.ticker}${index}`,
    inscriptionId: `${Number(seed.inscriptionId) + index}`,
    change24h: Number((seed.change24h + (index - 4) * 1.1).toFixed(2)),
    change7d: Number((seed.change7d + (index - 3) * 1.3).toFixed(2)),
    volume24h: seed.volume24h + index * 115000,
    marketCap: seed.marketCap + index * 1400000,
    fdv: seed.fdv + index * 1500000,
    holders: seed.holders + index * 320,
    mintedSupply: Math.min(seed.maxSupply, seed.mintedSupply + index * 100000),
    transactions: seed.transactions + index * 1700,
    sparkline: seed.sparkline.map((point, offset) => Number((point + index * (offset % 2 === 0 ? 0.7 : -0.4)).toFixed(2)))
  };
});

export const mockDeploys: DeployItem[] = mockTokens.slice(0, 10).map((token, index) => ({
  ticker: token.ticker,
  protocol: token.protocol,
  time: new Date(now - index * 20 * 60 * 1000).toISOString(),
  maxSupply: token.maxSupply,
  mintLimit: token.mintLimit,
  mintedSupply: token.mintedSupply,
  creator: `bc1qcreator${index}${token.ticker.toLowerCase()}`,
  hot: index < 3
}));

export const mockStats: GlobalStats = {
  brc20Count: 18432,
  runesCount: 6243,
  volume24h: mockTokens.reduce((sum, token) => sum + token.volume24h, 0)
};

export function getTokenDetail(protocol: Protocol, ticker: string): TokenDetail | undefined {
  const token = mockTokens.find((item) => item.protocol === protocol && item.ticker.toLowerCase() === ticker.toLowerCase());
  if (!token) return undefined;

  const base = token.priceSats ?? 25;
  const frames: Record<Timeframe, ChartPoint[]> = {
    "1H": chart(base, Math.max(base * 0.02, 1), 24, 1),
    "4H": chart(base, Math.max(base * 0.04, 1.5), 28, 4),
    "1D": chart(base, Math.max(base * 0.08, 2), 30, 24),
    "1W": chart(base, Math.max(base * 0.12, 2.8), 20, 24 * 7)
  };

  return {
    ...token,
    high24h: token.priceSats ? token.priceSats * 1.08 : null,
    low24h: token.priceSats ? token.priceSats * 0.93 : null,
    deployInscription: `#${token.inscriptionId}`,
    holdersTop: holders(token.maxSupply),
    activity: activity(token.ticker),
    dailyMint: Array.from({ length: 7 }, (_, index) => ({
      date: new Date(now - (6 - index) * 86400000).toISOString().slice(5, 10),
      amount: Math.round((token.mintLimit * 2.1 + index * token.mintLimit * 0.35) * (token.status === "minting" ? 1 : 0.2))
    })),
    chart: frames
  };
}
