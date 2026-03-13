# BRC-20 / Runes Token Screener

## Goal

Build a DexScreener-style web app for Bitcoin tokens (BRC-20 and Runes). Price charts, volumes, top holders, fresh deploys, whale alerts. Pure data aggregation frontend — no contracts, no custody. The go-to screen for Bitcoin token trading intelligence.

---

## Tech Stack

- **Frontend**: React + Next.js (App Router)
- **Styling**: Tailwind CSS
- **Charts**: Lightweight-charts (TradingView-style candlestick) + Recharts (bar/pie)
- **Data sources**: Hiro API (BRC-20), Ordiscan API, Magic Eden API, GeniiData API, mempool.space
- **Backend**: Next.js API routes (aggregation + caching)
- **Cache**: In-memory or Redis
- **WebSocket**: mempool.space WS for real-time blocks
- **No database for MVP** — all data from APIs + cache

---

## Pages & Routes

```
/                          → Home: trending tokens, gainers/losers, new deploys
/token/:protocol/:ticker   → Token detail page (chart, holders, activity)
/explore                   → Browse all tokens with filters
/whales                    → Whale tracker: large transfers
/deploys                   → New token deploys feed
/watchlist                 → User's saved tokens (localStorage)
```

---

## Feature Spec

### 1. Home Page

**Top bar:**
- Search: by ticker, inscription ID
- Toggle: BRC-20 | Runes | All
- Global stats: total BRC-20 tokens, total Runes tokens, 24h volume

**Trending tokens** (top section):
- Table with top 20 by 24h volume
- Columns: # | Token (icon + ticker) | Price (sats) | Price (USD) | 24h % | 7d % | 24h Volume | Market Cap | Sparkline (7d mini chart)
- Click row → token detail page

**Top Gainers / Losers** (side panels):
- Top 5 gainers (highest 24h %)
- Top 5 losers (lowest 24h %)
- Compact cards: ticker, price, change %

**New Deploys** (bottom section):
- Last 10 newly deployed tokens
- Ticker, deploy time, max supply, mint limit, mint progress %
- "View" button

### 2. Token Detail Page (`/token/:protocol/:ticker`)

**Header:**
- Token ticker + icon
- Protocol badge: BRC-20 or Runes
- Current price (sats + USD)
- 24h change (% + absolute)
- 24h high / low
- Market cap
- Fully diluted valuation
- 24h volume

**Price Chart:**
- TradingView-style candlestick chart (lightweight-charts library)
- Timeframes: 1H, 4H, 1D, 1W
- Volume bars overlay
- Crosshair with price/time tooltip

**Token Info Panel:**
```
Deploy Date:        2025-03-01
Max Supply:         21,000,000
Mint Limit:         1,000
Minted:             18,500,000 (88.1%)
Holders:            4,523
Transactions:       12,847
Deploy Inscription: #12345678
```

**Holder Distribution:**
- Top 20 holders table: Rank | Address (truncated) | Balance | % of Supply
- Pie chart: top 10 vs rest
- Concentration metric: "Top 10 holders own X%"

**Activity Feed:**
- Recent transfers/trades: Time | Type (mint/transfer/sale) | From | To | Amount | Price
- Filter by type
- Pagination

**Mint Progress** (if not fully minted):
- Progress bar: minted / max supply
- Estimated time to fully minted (based on current mint rate)
- Daily mint chart (bar chart)

### 3. Explore Page (`/explore`)

Full token directory:
- Table with all tokens
- Columns: same as trending table
- Filters:
  - Protocol: BRC-20, Runes
  - Status: Minting, Fully Minted
  - Market cap range
  - Volume range
  - Age: deployed today, this week, this month
- Sort by any column
- Pagination (50 per page)

### 4. Whale Tracker (`/whales`)

Large transfers feed:
- Threshold: transfers > 1,000,000 tokens or > 0.1 BTC value
- Table: Time | Token | Amount | From | To | Value (BTC) | Type (accumulation/distribution)
- Highlight: "New wallet" if receiver has no prior history
- Filter by token, by time range
- Whale wallet profiles: click address → see all large holdings

### 5. New Deploys Feed (`/deploys`)

Real-time feed of new token deployments:
- Auto-updating list (polling every 30 seconds)
- Each entry: Ticker | Time | Max Supply | Mint Limit | Mint Progress | Creator Address
- Quick actions: "View Token", "Copy Ticker"
- Filter: BRC-20 only, Runes only
- Highlight: tokens minting fast (> 10% in first hour)

### 6. Watchlist (`/watchlist`)

- User adds tokens to watchlist (star icon on any token)
- Stored in localStorage
- Same table format as trending but only saved tokens
- Quick price check dashboard

---

## API Reference

### Hiro API (BRC-20 data)

```
Base: https://api.hiro.so/ordinals/v1

GET /brc-20/tokens?limit=50&offset=0&order_by=volume_24h
→ { results: [{ ticker, max_supply, mint_limit, minted_supply, deploy_timestamp, ... }] }

GET /brc-20/tokens/{ticker}
→ { ticker, max_supply, mint_limit, minted_supply, holders_count, deploy_inscription_id, ... }

GET /brc-20/tokens/{ticker}/holders?limit=20
→ { results: [{ address, overall_balance }] }

GET /brc-20/activity?ticker={ticker}&limit=50
→ { results: [{ operation, ticker, address, amount, tx_id, timestamp, ... }] }
```

### GeniiData API (prices, charts)

```
Base: https://api.geniidata.com/api/1/brc20

GET /token?tick={ticker}
→ { price_sats, price_usd, volume_24h, market_cap, change_24h, ... }

GET /token/chart?tick={ticker}&interval=1h&limit=168
→ { data: [{ time, open, high, low, close, volume }] }
```

### Magic Eden API (marketplace data)

```
Base: https://api-mainnet.magiceden.dev/v2/ord/btc

GET /brc20/tokens?sortBy=volume&direction=desc&limit=50
→ [{ tick, floorPrice, volume24h, marketCap, holders, ... }]

GET /brc20/tokens/{ticker}/activities?limit=50
→ [{ type, price, amount, seller, buyer, timestamp }]
```

### mempool.space (blocks, transactions)

```
WebSocket: wss://mempool.space/api/v1/ws
→ subscribe to new blocks for real-time updates

GET /api/tx/{txid}
→ transaction details
```

---

## Data Aggregation Strategy

```
Priority order for each data point:

Price data:     GeniiData → Magic Eden → calculate from recent sales
Volume:         GeniiData → Magic Eden
Holders:        Hiro API
Token info:     Hiro API
Activity:       Hiro API + Magic Eden
Chart data:     GeniiData (OHLCV)

Refresh intervals:
  Prices & volume:  60 seconds
  Holder data:      5 minutes
  Token info:       10 minutes
  New deploys:      30 seconds
  Whale transfers:  60 seconds
```

---

## UI Components

```
<TokenTable />            — main sortable table (reusable across pages)
<TokenRow />              — single row with sparkline
<CandlestickChart />      — lightweight-charts wrapper
<VolumeChart />           — bar chart overlay
<HolderTable />           — top holders with %
<HolderPieChart />        — distribution pie
<ActivityFeed />          — transfers/sales list
<MintProgress />          — progress bar + stats
<WhaleAlert />            — single whale transfer card
<DeployCard />            — new token deploy entry
<SearchBar />             — global search with autocomplete
<ProtocolBadge />         — BRC-20 / Runes badge
<PriceChange />           — colored % change display
<Sparkline />             — tiny 7d price chart for table rows
<WatchlistStar />         — toggle star button
<FilterPanel />           — sidebar filters
<GlobalStats />           — top bar with aggregate numbers
```

---

## MVP Scope

1. Home page: trending tokens table + global stats
2. Token detail page: price chart + info + holders
3. Explore page with filters and sort
4. New deploys feed
5. Search by ticker
6. Watchlist (localStorage)

## Post-MVP

- Whale tracker with alerts
- Real-time WebSocket price updates
- Runes protocol support (in addition to BRC-20)
- Portfolio tracking (connect wallet → show your tokens + PnL)
- Alerts: price above/below threshold
- Token comparison tool (side by side)
- Social signals integration (Twitter mention count)
- API for other developers

---

## File Structure

```
src/
├── app/
│   ├── page.tsx                          # Home
│   ├── token/[protocol]/[ticker]/
│   │   └── page.tsx                      # Token detail
│   ├── explore/page.tsx                  # Browse all
│   ├── whales/page.tsx                   # Whale tracker
│   ├── deploys/page.tsx                  # New deploys
│   ├── watchlist/page.tsx                # Saved tokens
│   └── api/
│       ├── tokens/route.ts              # aggregated token list
│       ├── tokens/[ticker]/route.ts     # aggregated token detail
│       ├── tokens/[ticker]/chart/route.ts
│       ├── tokens/[ticker]/holders/route.ts
│       ├── whales/route.ts              # large transfers
│       └── deploys/route.ts             # new deployments
├── components/
│   ├── TokenTable.tsx
│   ├── TokenRow.tsx
│   ├── CandlestickChart.tsx
│   ├── HolderTable.tsx
│   ├── HolderPieChart.tsx
│   ├── ActivityFeed.tsx
│   ├── MintProgress.tsx
│   ├── WhaleAlert.tsx
│   ├── DeployCard.tsx
│   ├── SearchBar.tsx
│   ├── ProtocolBadge.tsx
│   ├── PriceChange.tsx
│   ├── Sparkline.tsx
│   ├── WatchlistStar.tsx
│   ├── FilterPanel.tsx
│   └── GlobalStats.tsx
├── lib/
│   ├── hiro.ts                          # Hiro API wrapper
│   ├── geniidata.ts                     # GeniiData API wrapper
│   ├── magiceden.ts                     # Magic Eden API wrapper
│   ├── mempool.ts                       # mempool.space API + WS
│   ├── aggregator.ts                    # merge data from multiple sources
│   ├── cache.ts                         # caching layer
│   ├── format.ts                        # number/price/address formatters
│   └── constants.ts                     # thresholds, intervals
├── hooks/
│   ├── useTokenList.ts
│   ├── useTokenDetail.ts
│   ├── useChart.ts
│   ├── useWatchlist.ts
│   └── useWhales.ts
└── store/
    └── watchlist.ts                     # localStorage persistence
```

---

## Important Notes for Codex

- **Read-only** — no wallet connection required for browsing (only for portfolio in post-MVP)
- Install `lightweight-charts` for TradingView-style charts: `npm install lightweight-charts`
- API rate limits are the main challenge — cache aggressively, batch requests where possible
- Price in sats is the primary unit (BRC-20 tokens are priced in sats), USD is secondary
- Sparklines in table rows: use a tiny canvas or SVG, not a full chart library instance per row
- Handle tokens with no price data gracefully (show "N/A", don't break the table)
- Number formatting: use commas for large numbers, abbreviate (1.2M, 3.5B) in compact views
- Dark theme — this is a trading tool, dark mode is expected
- Desktop-first but tables should be horizontally scrollable on mobile
- New deploys and whale feeds should auto-update without page refresh (polling or WS)
