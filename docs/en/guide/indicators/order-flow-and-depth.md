---
title: 'Order flow and Depth on crypto charts'
description: 'How to read the live combined Order flow table (Bid, Sold, Price, Bought, Ask, Delta) and on-chart Depth bars on pnfTrading.'
date: 2027-01-01
sidebar:
  order: 4
  label: '7.4 Order flow and Depth'
lastUpdated: 2027-01-01
---

If you are new to order book data, here is the simple way to think about the two tools:

- **Depth** draws **horizontal bars along the right edge of the chart** showing **resting buy (`Bid`) and sell (`Ask`) limit orders** currently sitting in the order book at each price level.
- **Order flow** opens a **live price ladder table** (docked on the right on desktop, sliding up from the bottom on mobile) that combines **resting orders** (`Bid`, `Ask`) with **executed aggressive trades** (`Sold`, `Bought`, `Delta`) collected since you opened it.

Unlike [Footprint](/en/indicators/footprint/) or [Volume-by-Price](/en/indicators/volume-by-price/), which display **historical traded volume**, **Depth** and **Order flow** show **live resting liquidity and real-time trade flow around the current price**.

## Where to turn them on and which symbols work

The **`Order flow`** and **`Depth`** buttons sit on the top toolbar next to the Paper trade button.

- **Closed by default:** both start closed on page load, and their open state is not saved across reloads.
- **Access:** open to **everyone**, including guests who are not logged in.
- **Supported crypto markets:** appears only on **crypto charts** using `CRYPTOSAGG`, `CRYPTO`, `BINANCE`, `BYBIT`, `OKX`, `MEXC`, or `GATE`/`GATEIO` for spot or linear perpetual pairs quoted in `USDT`, `USDC`, or `FDUSD`.
- **Automatically hidden on:** Vietnamese stocks, US stocks, Forex/CFD (including metals or FX pairs listed on crypto exchanges such as `XAUUSD`), inverse/coin-margined contracts, dated futures, options, and **Replay mode**.
- **Chart types:**
  - **`Order flow`** works on any supported crypto chart type.
  - **`Depth`** appears only on **Point & Figure (P&F)** and **Candlestick** charts.
- **Mobile (`≤ 768 px`):** the top toolbar scrolls horizontally — swipe it to reach `Order flow` and `Depth`.
- **Multi-window:** both follow the **currently active** window only. Switching to a different crypto coin closes the previous source and resets `since`. Selecting a non-crypto window displays `Crypto chart required` in the Order flow panel.

Hover tooltips on the toolbar:

- `Order flow`: *Live combined order book & executed flow*
- `Depth`: *Live order book depth bars on the chart*

## Reading the `Depth` overlay on the chart

![BTCUSDT 30m P&F chart with Depth enabled on desktop showing green Bid bars, red Ask bars, and per-exchange coverage legend](/assets/guide/indicators/orderflow/orderflow-depth-desktop.webp)

- **Teal/green bars (`Bid`):** resting buy liquidity waiting at that price level.
- **Red bars (`Ask`):** resting sell liquidity waiting at that price level.
- **Darker bars with a bright edge:** standout liquidity ("walls") at or above **3× the median** of visible non-empty cells.
- **Blank rows:** outside what the exchanges report in their order books — left blank, never drawn as `0`.
- **No overlap with the latest column:** enabling `Depth` reserves a clear strip on the right edge (longest bar plus a small gap). Box size does not change, so P&F **`X` and `O` boxes stay square**.
- **Coverage legend (`Resting orders visible around current price`):** lists each exchange's visible order book range around current price. In the screenshot above: `Binance spot: 20% below to 14% above`, `Bybit spot: 12% below to 12% above`, and `OKX spot: 2.5% below to 2.2% above`.
- While initializing, the legend displays `Loading depth…`; if no exchange responds, it shows `No exchange data`.

### Mobile view (`390 px`)

<img
  src="/assets/guide/indicators/orderflow/orderflow-depth-mobile.webp"
  alt="BTCUSDT 30m P&F chart with Depth enabled at 390px showing square X/O boxes, clear space past the newest column, and readable coverage legend"
  width="390"
  height="844"
  loading="lazy"
  style="max-width: 340px; width: 100%; height: auto;"
/>

On narrow panes (`< 768 px`), `Depth` bars are capped at `80 px` (or `18%` of plot width; up to `160 px` on desktop) so the latest `X`/`O` column stays uncovered and the legend stays readable.

## Reading the `Order flow` table

![BTCUSDT 30m P&F chart with both Depth and the right-hand Order flow dock open on desktop](/assets/guide/indicators/orderflow/orderflow-panel-desktop.webp)

On desktop, the `Order flow` panel docks on the right (`320 px` wide) with 6 columns:

| Item | Plain-English meaning |
| --- | --- |
| **`Bid`** | Resting buy orders waiting at this price level (with a light green bar) |
| **`Sold`** | Aggressive sell volume executed since you opened the table (`since ...`) |
| **`Price`** | Price level for the row (current price row is highlighted in blue) |
| **`Bought`** | Aggressive buy volume executed since you opened the table (`since ...`) |
| **`Ask`** | Resting sell orders waiting at this price level (with a light red bar) |
| **`Delta`** | `Bought − Sold` at this price level (positive green: more aggressive buying; negative red: more aggressive selling) |

### Header controls and summary metrics

- **`since HH:MM`:** start time for `Sold`, `Bought`, `Delta`, and `TOTAL DELTA`. Executed flow is counted **only since you opened the panel**, not for the full trading day.
- **`USD` / `<COIN>`** (e.g. `USD` / `BTC`): toggle values between US dollars and base coin units.
- **`Combined from ...`:** lists the exchanges included in the feed (e.g. `Combined from Binance spot, Bybit spot, and OKX spot`).
- **`TOTAL DELTA`:** cumulative `Bought − Sold` across all price levels since `since HH:MM`.
- **`BID / ASK RATIO`:** ratio of resting bids to resting asks with a split bar (`bid% / ask%`). Calculated **only within the price range shared by every exchange with a loaded book** (shown right underneath, e.g. `48,349 – 50,682 (shared across 3 exchanges)`). While deeper books are still loading (up to ~10 seconds), this shows `Loading depth…`.
- **Exchange status chips:** colored dot and exchange name (e.g. `Binance spot`); hover to see the state (`Live`, `Connecting`, `Refused`, `Error`, or `Offline`). If all exchanges fail or no data arrives within 10 seconds, the panel shows `No exchange data` with a `Retry` button.
- **Price step (`Box:` / `Step:`):**
  - On **P&F** charts, rows match the exact chart box boundaries (`Box: 157`, `Box: 1%`, `Box: StockCharts`, or `Box: Chartcraft`).
  - On **non-P&F** charts (such as candlesticks), the app picks a round `1/2/5 × 10^k` step from the visible range (e.g. `Step: 10`).
- **`Center`:** scrolls the ladder back to the current price after you browse far levels.

### What are rows with a dot (`•`)?

Exchanges publish very different order book depths (for example, `OKX` typically covers roughly ±2% around price, while `Binance` and `Bybit` reach much farther). Rows that are only covered by a **subset** of exchanges display a **small dot (`•`)** beside the `Bid` or `Ask` value.

- **Footer hint:** *Rows with a dot are outside some exchanges' order book depth. Hover or tap a row for details.*
- **Hover or click/tap a dotted row:** the footer explains which exchanges cover that level, e.g. *Only Binance spot and Bybit spot have orders this far from price*.

![Order flow dock after clicking a dotted row, with the footer explaining Only Binance spot and Bybit spot have orders this far from price](/assets/guide/indicators/orderflow/orderflow-partial-dot-desktop.webp)

> **Memory limit note:** executed trades are stored in up to `20,000` fine price bins. If that limit is exceeded, the oldest far-price levels are trimmed and the footer shows *Oldest far-price trade levels were trimmed to stay within memory limits.*

### Mobile sheet (`390 px`)

<img
  src="/assets/guide/indicators/orderflow/orderflow-sheet-mobile.webp"
  alt="Order flow bottom sheet on a 390px phone screen displaying PRICE, BID, ASK, DELTA columns and the 3–4 MB/min data notice"
  width="390"
  height="844"
  loading="lazy"
  style="max-width: 340px; width: 100%; height: auto;"
/>

Below `768 px`, `Order flow` opens as a **bottom sheet overlay** (max `55vh`, without shrinking the chart behind it), trimmed to 4 columns (**`PRICE`**, **`BID`**, **`ASK`**, **`DELTA`**). The scrollable body snaps to an exact multiple of the row height so no rows are sliced in half.

## Combined exchanges and settings

- Your browser connects **directly** to the exchanges' public WebSocket feeds — no pnfTrading relay server is involved.
- **Default:** when you have not customized the exchange picker, both tools combine **3 exchanges**: **`Binance`**, **`Bybit`**, and **`OKX`** (perpetual markets for `.PERP` symbols, **spot** markets for spot pairs like `BTCUSDT`).
- **Customizing exchanges (shown on `CRYPTOSAGG` charts):** open **`Chart Settings`** → **`Settings`** → **`CryptosAgg markets`** to toggle additional venues (`Bitget`, `Hyperliquid`, `Deribit`, `Coinbase`, `Bitget spot`, and `MEXC`). Use **`Use recommended`** anytime to reset to the recommended list.
- Even when viewing a single-exchange chart such as `BINANCE` or `BYBIT`, `Order flow` and `Depth` still show **combined** multi-exchange data — check the `Combined from ...` line.
- Turning on both `Order flow` and `Depth` shares **one** underlying source so you do not open duplicate order book connections.

## Data usage and automatic pause

- Live order book updates use **about `3–4 MB` of data per minute**. On mobile, both tools display *Uses about 3–4 MB of data per minute for live order book updates.* Close them when you are done on metered mobile data.
- If the browser tab stays **hidden for more than 60 seconds**, the source detaches to save bandwidth and battery. Returning to the tab reconnects automatically and resets `since HH:MM`.

## Combining with Point & Figure charts

1. **Read P&F structure first:** identify the column trend, pattern, 45° trendline, or supply/demand zone around the latest `X`/`O` columns.
2. **Check `Depth` for resting liquidity:** look for large `Bid` or `Ask` walls near a breakout or support/resistance zone, and check `Resting orders visible around current price` so you know whether all three exchanges cover that level.
3. **Watch `Order flow` for execution:** check `Sold`, `Bought`, and `Delta` as price approaches the level to see whether aggressive orders are pushing through or slowing down.

## Risk disclaimer

> **Resting orders can be cancelled, pulled, or moved at any moment** — especially right before price reaches them. A large `Depth` bar or a skewed `Bid / Ask ratio` does **not** guarantee support, resistance, or a reversal.
>
> `Order flow` and `Depth` are informational tools only — **not buy/sell signals** and **not investment advice**.

## See also

- [Footprint chart: reading bid, ask, delta and POC](/en/indicators/footprint/) — historical buy/sell volume inside each candle.
- [Volume-by-Price on Point & Figure charts](/en/indicators/volume-by-price/) — volume distribution across the whole P&F chart.
- [Chỉ báo (Vietnamese)](/charts/indicators/) — other indicators in `Chart Settings`.
- [Chart nhiều cửa sổ (Vietnamese)](/charts/multi-window/) — how active windows behave in multi-window layouts.
