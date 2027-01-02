---
title: 'Order flow and Depth on crypto charts'
description: 'How to read the live combined Order flow table (Bid, Sold, Price, Bought, Ask, Delta) and on-chart Depth bars on pnfTrading.'
date: 2027-01-01
sidebar:
  order: 4
  label: '7.4 Order flow and Depth'
lastUpdated: 2027-01-02
---

If you are new to order book data, here is the simple way to think about the two tools:

- **Depth** draws **horizontal bars along the right edge of the chart** showing **resting buy (`Bid`) and sell (`Ask`) limit orders** currently sitting in the order book at each price level.
- **Order flow** opens a **live price ladder table** (on the right on desktop, sliding up from the bottom on mobile) that combines **resting orders** (`Bid`, `Ask`) with **executed aggressive trades** (`Sold`, `Bought`, `Delta`) collected since you opened it.

Unlike [Footprint](/en/indicators/footprint/) or [Volume-by-Price](/en/indicators/volume-by-price/), which display **historical traded volume**, **Depth** and **Order flow** show **live resting liquidity and real-time trade flow around the current price**.

## Quick example from a live chart

![BTCUSDT 30m P&F chart with both Depth and the right-hand Order flow panel open on desktop](/assets/guide/indicators/orderflow/orderflow-panel-desktop.webp)

Looking at the **`Order flow`** table for **`BTCUSDT` 30m** above (`Box: 157`):

- **Current price:** the blue label on the price axis is **`49,584.62`**, and the highlighted blue row in the table is **`49,455`**.
- **Start time (`since 18:28`):** aggressive executed trades started accumulating at **18:28**, not for the full trading day.
- **`TOTAL DELTA: +$118K` (positive):** since 18:28, aggressive buyers have outpaced aggressive sellers (at the `49,455` row, **`Bought`** is **`$134K`** versus **`Sold`** at **`$15K`**, rounding to **`+$118K`**).
- **`BID / ASK RATIO: 0.77 (43% / 57%)` (below 1):** within the shared range **`48,349 – 50,682`** covered by all 3 exchanges, resting sell orders (`Ask`) outweigh resting buy orders (`Bid`).
- **Largest visible resting bars:** on the sell side (`Ask`), the biggest bar is **`$16M`** at **`50,083`** (followed nearby by `$13M` at `49,612`); on the buy side (`Bid`), the biggest is **`$13M`** at **`49,455`** (followed by `$7.6M` at `49,298`).

## Where to turn them on and which symbols work

The **`Order flow`** and **`Depth`** buttons sit on the top toolbar next to **`Paper trade`** (on mobile, swipe the toolbar to the right to reach them).

- **Closed by default:** both start closed on page load, and their open state is not saved across reloads.
- **Supported charts:** available on **crypto charts** (spot or linear perpetual pairs) quoted in **`USDT`**, **`USDC`**, or **`FDUSD`**.
- **Auto-hide:** when you switch to a non-crypto chart or turn on **Replay**, both buttons hide automatically; **`Depth`** appears only on P&F and candlestick charts.
- **Multi-window:** both follow the **currently active** window only; switching to another crypto coin resets `since`, and selecting a non-crypto window shows `Crypto chart required`.

Hover tooltips on the toolbar: `Order flow` (*Live combined order book & executed flow*) and `Depth` (*Live order book depth bars on the chart*).

## Reading the `Depth` overlay on the chart

![BTCUSDT 30m P&F chart with Depth enabled on desktop showing green Bid bars, red Ask bars, and per-exchange coverage legend](/assets/guide/indicators/orderflow/orderflow-depth-desktop.webp)

- **Teal/green bars (`Bid`):** resting buy orders waiting at that price level.
- **Red bars (`Ask`):** resting sell orders waiting at that price level.
- **Darker bars with a bright edge:** price levels with resting volume **noticeably larger than surrounding levels** visible on screen.
- **Blank rows:** outside what the exchanges report in their order books — left blank, never drawn as `0`.
- **No overlap with the latest column:** enabling `Depth` leaves open space on the right edge for the bars. Box size does not change, so P&F **`X` and `O` boxes stay square**.
- **Coverage legend (`Resting orders visible around current price`):** lists each exchange's visible order book range around the current price. In the screenshot above: `Binance spot: 20% below to 14% above`, `Bybit spot: 12% below to 12% above`, and `OKX spot: 2.5% below to 2.2% above`.
- While loading, the legend displays `Loading depth…`; if no exchange responds, it shows `No exchange data`.

### On mobile

<img
  src="/assets/guide/indicators/orderflow/orderflow-depth-mobile.webp"
  alt="BTCUSDT 30m P&F chart with Depth enabled on mobile showing square X/O boxes, clear space past the newest column, and readable coverage legend"
  width="520"
  height="1125"
  loading="lazy"
  style="max-width: 340px; width: 100%; height: auto;"
/>

On mobile, `Depth` bars automatically shrink so the latest `X`/`O` column stays uncovered and the coverage legend remains readable.

## How `Depth` differs from a depth heatmap

A market depth heatmap plots the order book **over time**: time runs across, price runs up, and a
stronger color means more resting size there. That lets you trace when a block of orders appeared, how
long it stayed, and whether it was filled or pulled.

The pnfTrading `Depth` bars show only the **current state**: one bar per price level, updated live, with
no picture of what was there before. The `Order flow` table does accumulate executed trades (`Sold`,
`Bought`) from the moment you open it, but its `Bid` and `Ask` columns are still the orders resting right
now. The app does not currently have a heatmap.

## Reading the `Order flow` table

On desktop, the `Order flow` panel docks on the right side of the chart with 6 columns (shown in the quick example above):

| Item | Plain-English meaning |
| --- | --- |
| **`Bid`** | Resting buy orders waiting at this price level (with a light green bar) |
| **`Sold`** | Aggressive sell volume executed since you opened the table (`since ...`) |
| **`Price`** | Price level for the row (current price row is highlighted in blue) |
| **`Bought`** | Aggressive buy volume executed since you opened the table (`since ...`) |
| **`Ask`** | Resting sell orders waiting at this price level (with a light red bar) |
| **`Delta`** | `Bought − Sold` at this price level (positive green: more aggressive buying; negative red: more aggressive selling) |

### Header controls and summary metrics

- **`since HH:MM`:** start time for `Sold`, `Bought`, `Delta`, and `TOTAL DELTA`, counted only since you opened the panel.
- **`USD` / `<COIN>`** (e.g. `USD` / `BTC`): toggle display values between US dollars and base coin units.
- **`Combined from ...`:** lists the exchanges included in the feed (e.g. `Combined from Binance spot, Bybit spot, and OKX spot`).
- **`TOTAL DELTA`:** cumulative `Bought − Sold` across all price levels since `since HH:MM`.
- **`BID / ASK RATIO`:** ratio of resting bids to resting asks with a split bar (`bid% / ask%`). Calculated **only within the shared price range covered by every exchange with loaded data** (shown right underneath). While deeper books are loading, this may briefly show `Loading depth…`.
- **Exchange status chips:** colored dot and exchange name (e.g. `Binance spot`); hover to see its state (`Live`, `Connecting`, `Refused`, `Error`, or `Offline`). If no data arrives, the panel shows `No exchange data` with a `Retry` button.
- **Price step (`Box:` / `Step:`):** on **P&F** charts, rows match the chart box boundaries (`Box: 157`, `Box: 1%`, `Box: StockCharts`, or `Box: Chartcraft`); on other charts (such as candlesticks), the app picks a clean round step (e.g. `Step: 10`).
- **`Center`:** scrolls the ladder back to the current price after browsing far levels.

### What are rows with a dot (`•`)?

Exchanges publish different order book depths (for example, `OKX` typically covers a narrower range than `Binance` and `Bybit`). Rows covered by only a **subset** of exchanges show a **small dot (`•`)** beside the `Bid` or `Ask` value.

- **Default footer note:** *Rows with a dot are outside some exchanges' order book depth. Hover or tap a row for details.*
- **Hover or click/tap a dotted row:** the footer explains which exchanges still have orders at that price, e.g. *Only Binance spot and Bybit spot have orders this far from price*.

![Order flow panel after clicking a dotted row, with the footer explaining Only Binance spot and Bybit spot have orders this far from price](/assets/guide/indicators/orderflow/orderflow-partial-dot-desktop.webp)

### On mobile

<img
  src="/assets/guide/indicators/orderflow/orderflow-sheet-mobile.webp"
  alt="Order flow bottom sheet on mobile displaying PRICE, BID, ASK, DELTA columns and the 3–4 MB/min data notice"
  width="520"
  height="1125"
  loading="lazy"
  style="max-width: 340px; width: 100%; height: auto;"
/>

On mobile, `Order flow` opens as a **bottom sheet sliding up over the chart** (without shrinking the chart behind it), trimmed to 4 key columns (**`PRICE`**, **`BID`**, **`ASK`**, **`DELTA`**) so rows stay clean and easy to read.

## Combined exchanges and settings

- Order book data is **pulled directly from the exchanges** by your browser — no pnfTrading relay server sits in between.
- **Default:** both tools combine **3 major exchanges** — **`Binance`**, **`Bybit`**, and **`OKX`** (**spot** markets for spot pairs like `BTCUSDT`, perpetual markets for `.PERP` symbols).
- **Customizing exchanges:** when **`CryptosAgg markets`** is available on the chart (**`Chart Settings`** → **`Settings`**), you can toggle extra venues (`Bitget`, `Hyperliquid`, `Deribit`, `Coinbase`, `Bitget spot`, `MEXC`) and press **`Use recommended`** anytime to reset.
- Even on a single-exchange chart, `Order flow` and `Depth` still show **combined** multi-exchange data — check the `Combined from ...` line. Turning on both tools shares one data feed.

## Data usage and automatic pause

- Live order book updates use **about `3–4 MB` of data per minute**. On mobile, both tools show *Uses about 3–4 MB of data per minute for live order book updates.* Close them when you are done on metered mobile data.
- If the browser tab stays **hidden for more than 60 seconds**, the feed disconnects automatically to save bandwidth and battery. Returning to the tab reconnects and starts a fresh `since HH:MM`.

## Combining with Point & Figure charts

1. **Read P&F structure first:** identify the column trend, pattern, 45° trendline, or supply/demand zone around the latest `X`/`O` columns.
2. **Check `Depth` for resting liquidity:** look for `Bid` or `Ask` bars noticeably larger than surrounding levels near a breakout or support/resistance zone, and check `Resting orders visible around current price` to see whether all three exchanges cover that price.
3. **Watch `Order flow` for execution:** track `Sold`, `Bought`, and `Delta` as price approaches the level to see whether aggressive orders are pushing through or slowing down.

## Risk disclaimer

> **Resting orders can be cancelled, pulled, or moved at any moment** — especially right before price reaches them. A large `Depth` bar or a skewed `Bid / Ask ratio` does **not** guarantee support, resistance, or a reversal.
>
> `Order flow` and `Depth` are informational tools only — **not buy/sell signals** and **not investment advice**.

## See also

- [Footprint chart: reading bid, ask, delta and POC](/en/indicators/footprint/) — historical buy/sell volume inside each candle.
- [Volume-by-Price on Point & Figure charts](/en/indicators/volume-by-price/) — volume distribution across the whole P&F chart.
- [Chỉ báo (Vietnamese)](/charts/indicators/) — other indicators in `Chart Settings`.
- [Chart nhiều cửa sổ (Vietnamese)](/charts/multi-window/) — how active windows behave in multi-window layouts.
