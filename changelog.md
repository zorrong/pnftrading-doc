# CHANGELOG

## [2.0.10] - 2027-01-01

### Wyckoff Wave Signals: delta thật, pane sóng/dòng tiền và Direction boxes

Cập nhật tài liệu và hướng dẫn sử dụng theo mã nguồn mới nhất cho **Wyckoff Wave Signals** trên biểu đồ nến:

- **Delta thật từ sàn và tick (`BarFlow`):** ưu tiên `takerBuyVolume` sàn báo trên nến (**Binance** bật sẵn `takerVolume: true`), sau đó tới tick Footprint thật (khi bật `Exchange data + ticks`, phủ ≥ 90% volume nến, `sideSource` là `reported`/`inferred`), cuối cùng mới ước lượng từ hình dạng nến. Đánh dấu tiền tố **`"~ "`** (dấu ngã kèm khoảng trắng) khi dưới 80% volume là dữ liệu thật.
- **Hai pane con dưới biểu đồ nến:** `Wave / box histogram` (8 chỉ số, theo `Waves` hoặc `Boxes`, `Segment total` / `Running total`, `Sign`, tô vàng cam khi delta ngược hướng) và `Order flow pane` (`Average buy / sell`, `Average delta` — trung bình trượt chứ không phải CVD, và `Pace`). Tối đa 2 pane trên dải volume (14% vùng vẽ mỗi pane, tự ẩn khi vùng giá dưới 160 px), có legend/nút cài đặt riêng và xuất kèm tên/giá trị trong ảnh.
- **Hộp hướng (`Direction boxes`):** lớp phủ trong nhóm `Order flow` gộp các nến cùng chiều liên tiếp ngay dưới nến.
- **Tuỳ chọn dựng sóng mới:** `Reversal % (0 = ATR)`, `Wave price` (`High / Low`, `Close`), `Equal closes` (`First bar`, `Last bar`), `Bars to turn a swing` (`2`–`10`) và `Delta source`. Hai pane con đi chung quyền `ind.wyckoff` (mặc định `guest`).

Xem hướng dẫn chi tiết tại `/guide/indicators/wyckoff-wave-signals-guide/`.

---

## [2.0.9] - 2026-12-30

### Lưu bố cục có tên (Saved Layouts)

Bổ sung mục **`SAVED LAYOUTS`** ngay trong menu **`Layout`** của màn hình biểu đồ:

- **Lưu, mở, đổi tên, xoá bố cục ngay trong menu `Layout`:** đặt tên tối đa `40` ký tự (tự bỏ `<`, `>`, `&`, cắt khoảng trắng đầu/cuối), dùng được cả trên bố cục `1` cửa sổ. Mở bố cục sẽ tạo một tab mới (kiểm giới hạn workspace `400 KB`); nhấp đúp vào tên để đổi tên (`Enter` hoặc bấm ra ngoài để lưu, `Esc` để huỷ); xoá có bước xác nhận `Delete?` ngay trên dòng.
- **Lưu cục bộ trên trình duyệt:** dữ liệu lưu riêng trong `localStorage` theo tài khoản hoặc khách (`guest`), **không đồng bộ đám mây**. Mỗi trình duyệt giữ tối đa 5 tài khoản đã đăng nhập (danh sách khách tách riêng). Nếu dữ liệu bị hỏng hoặc thuộc phiên bản mới hơn, app từ chối ghi đè và báo lỗi.
- **Hạn mức theo gói:** Khách (chưa đăng nhập) `1`, FREE `1`, PRO `10`, VIP `50`. Khi hạ gói, bố cục cũ vẫn được giữ để mở/đổi tên/xoá.
- **Quyền truy cập:** quản lý qua Access Features (`feature.savedLayouts`, mặc định `guest` — mở sẵn cho mọi gói kể cả khách).

Xem hướng dẫn chi tiết tại `/guide/charts/share-and-save-layouts/`.

---

## [2.0.8] - 2026-12-30

### Bộ lọc Toby Crabel & Opening Range Breakout (ORB)

Bổ sung điều kiện và bộ lọc mẫu **Toby Crabel & ORB** ngay trong tab `Bộ lọc` của Screener:

- **Điều kiện `Mẫu hình Crabel`:** hỗ trợ 17 mẫu trong 5 nhóm (`NR`, `NR4`, `NR5`, `NR7`, `2BNR`, `3BNR`, `4BNR`, `8BNR`, `ID`, `IDnr4`, `OD`, `WS`, `WS4`, `WS5`, `WS7`, `Bear Hook`, `Bull Hook`), so sánh biên độ chặt và hiển thị mẫu mạnh nhất cùng `% ATR` và `Stretch`.
- **Điều kiện `Crabel ORB`:** tính trên nến ngày (`D1`) theo công thức `Mở cửa ± Stretch` (trung bình 10 nến ngày ngay trước đó, không nhìn trước), khóa khung thời gian ở `Ngày (D1)` và báo `Cả hai` nếu nến ngày chạm cả mức mua lẫn mức bán.
- **Ba bộ lọc mẫu mới:** `Crabel NR7 / IDnr4` (`?preset=crabel-nr7`), `Crabel nén nhiều phiên` (`?preset=crabel-multi-bar`) và `Crabel ORB` (`?preset=crabel-orb`).
- **Cột bảng kết quả & xuất CSV:** thêm các cột `Crabel`, `% ATR`, `Stretch` và `Hướng ORB`, `Mức mua`, `Mức bán`, `Stretch ORB`, `Cách đây`, đồng thời xuất đầy đủ sang CSV (`screener-YYYYMMDDHHMM.csv`).
- **Quyền truy cập:** quản lý qua Access Features (`feature.crabelScanner`, mặc định `guest`). Tính năng hoạt động trên dữ liệu nến ngày, không dùng dữ liệu trong phiên và chưa có cảnh báo tự động.

Xem hướng dẫn chi tiết tại `/guide/tools/crabel-scanner/`.

---

## [2.0.7] - 2026-12-27

### Chart nhiều cửa sổ (Multi-window)

Bản cập nhật bổ sung chế độ **Chart nhiều cửa sổ** ngay trong cùng một tab làm việc:

- **Nút `Layout` và 5 bố cục lưới (`1`, `2`, `2 rows`, `3`, `4`):** chia màn hình chart thành tối đa 4 cửa sổ độc lập, mỗi cửa sổ có mã, khung thời gian, loại biểu đồ và chỉ báo riêng; ô đang chọn được đánh dấu viền xanh ở cạnh trên. Đã bật mặc định cho mọi gói (khi build bật cờ `VITE_MULTI_WINDOW=1`) và quản lý hạn mức qua Access Features (`feature.chartWindows2`, `feature.chartWindows3`, `feature.chartWindows4`, mặc định `guest` — tối đa 4 cửa sổ cho khách và mọi gói).
- **Nhóm liên kết `A` / `B` / `C`:** bật/tắt chia sẻ `Symbol` (mặc định bật), `Interval` (mặc định tắt) và `Crosshair` (mặc định bật — đường dọc nét đứt đồng bộ theo timestamp); hỗ trợ `Link all windows` / `Unlink all windows` và nút đổi vòng nhóm ngay trên từng cửa sổ.
- **Kéo thanh chia, đổi chỗ và phóng to:** kéo ranh giới giữa các ô (hoặc tay nắm trung tâm ở bố cục `4`) với đường xem trước không gây giật, nhấp đúp để chia đều 50/50, nhấn `Esc` khi kéo để huỷ, chỉnh bằng phím mũi tên bước 2%; kéo tay nắm góc trên trái để đổi chỗ cửa sổ mà không tải lại dữ liệu; nhấp đúp vùng trống hoặc bấm nút phóng to để xem toàn màn hình (nhấn `Esc` để thu nhỏ về lưới). Bổ sung phím tắt `Alt + mũi tên` (chuyển ô) và `Alt + Shift + mũi tên` (đổi chỗ ô).
- **Lưu tự động và giới hạn dung lượng:** bố cục tự lưu theo từng tab (tối đa 400 KB toàn workspace).
- **Hiển thị gọn trên điện thoại:** trên điện thoại (dưới `768 px` hoặc xoay ngang cảm ứng dưới `500 px`), lưới nhiều cửa sổ hiển thị trực tiếp với thanh chia dễ chạm hơn (`24 px`, tay nắm trung tâm `28 × 28 px`), các nút cửa sổ luôn hiện và dòng thông tin / nút điều khiển tự thu gọn theo độ rộng từng ô.

Xem hướng dẫn chi tiết tại `/guide/charts/multi-window/`.

---

## [2.0.6] - 2026-09-26

### 🎯 Choose Your Candlestick Chart Engine

The candlestick chart can now be drawn by either engine, picked per client in
**Settings → Chart Engine** (candlestick charts only):

- **Classic (all indicators)** — the in-house canvas renderer. Unchanged, still
  the default, and staying. Nobody is moved off it.
- **TradingView style (beta)** — TradingView Lightweight Charts, for clients who
  already know its axes, crosshair and zoom.

Both engines share the same data and the same saved drawings, so a drawing made
on one appears on the other. The setting travels in shared links as `ce=lwc`,
and any unrecognised value falls back to Classic.

The TradingView engine is **beta**: it draws candles, volume, your saved
drawings, Big Prints and Big Trade. Editing drawings, the other indicators
(Ichimoku, Wyckoff, SMC zones, TPO, volume profile, fair value) and replay are
still Classic-only.

Lightweight Charts loads only when the option is selected — clients on Classic
download nothing extra.

### ✨ New Features

#### Order Flow

- **Big Prints**: order-flow markers drawn as squares at the exact footprint
  price level the volume traded at — distinct from Big Trade's circles, which
  sit at a price estimated from the candle.
- **Big Trade (Whale) Detector**: volume labels, volume-proportional marker
  sizing and a trading-session filter. Available on candlestick, footprint and
  PnF charts.

#### Legal

- **Open source licenses page** at `/licenses`, listing every third-party
  package with its licence and reproducing the TradingView Lightweight Charts
  attribution notice. Linked from the user guide.

### 📊 Technical

- **Shared coordinate contract** (`ICoordinateSpace`): the drawing system,
  hit-testing and the order-flow overlays now ask an interface for pixels
  instead of the canvas renderer directly, which is what lets one set of
  drawing code render on either engine. No change to how anything looks or to
  the saved drawing format.
- **Dependency cleanup**: removed two unused MPL-2.0 packages and pruned a
  stale lockfile that still referenced a workspace deleted long ago, along with
  the ~215 packages only it needed.

### 📝 Documentation

- Big Trade indicator guide, with reference charts and diagrams, plus an index
  for the indicator guides.

> **Note:** this entry covers the chart-engine work and the order-flow
> indicators. The changelog had not been updated since 2.0.5 and a large number
> of adapter, proxy, billing and CI changes from that window are not yet
> written up here.

---

## [2.0.5] - 2026-08-11

### 🎯 Major Changes

#### Supabase SSOT & RLS Foundation

- **Phase 1 + Phase 2 rollout**: Supabase as Single Source of Truth; admin env var RLS policy, symbol caching, lazy admin client init, and AI credentials behind authenticated edge gateway.
- **AI Agent Gateway on Supabase Edge**: controlled agent deployable on Edge Functions, PatternBias3 bundled correctly, credential & orchestration gated behind authenticated proxy, free-tier plan unlock.

#### Capacitor → Tauri v2 Desktop Migration

- **Full migration**: removed native Android/iOS (Capacitor) and initialized Tauri v2 project in `apps/web/src-tauri`. Consolidated legacy `apps/desktop` + `apps/mobile-tauri` into the single `apps/web` Tauri shell.
- **Bundle identifier**: `com.pnf.trading`; product name `pnfTrading`.

#### Data-Service Microservice

- **Dedicated `apps/data-service`**: adapter data layer extracted into its own microservice; `npm run build:data-service` builds `core → adapters → data-service`; dev/start scripts added.

### ✨ New Features

#### Adapters — TCBS (Vietnamese Market)

- Added **TCBS Adapter** with Vietnamese stock and foreign-room data, HTML response handling (non-JSON content), environment-based API keys, and first-class proxy route support.
- TCBS symbols list loaded and cached in `useSymbolsList`; search integrates cleanly into the VN tab.

#### Adapters — Dukascopy (Forex, Stocks, Commodities)

- **Full instrument coverage**: Forex, US Stocks, US ETFs, Forex Metals, Industrial Metals, Energy, Agriculture, Coffee, other commodities.
- **Sub-second timeframes**: `S1 / S5 / S15 / S30` tick resampling + `subscribeTicker` streaming; Doji candle filtering fixed.
- **Deep history**: D1/MN1 lookback extended to 30 years; optimized fetch with lookback bounds + edge caching.
- Realtime polling subscriptions added.

#### Adapters — cTrader (Multi-Broker Pool)

- **Multi-broker pool failover + single-flight refresh lock**: broker pool rotates candidates on failure; refresh tokens are serialized to prevent 401 storms.
- **Broker static registrations**: FPMARKET, ICMARKET, PEPPERSTONE always appear in `getAllAdapters()` and symbol search; `CTRADER` adapter is filterable in selector dropdown.
- **App 10171 auth**, multi-broker symbol resolution optimization, candidate reconnect on failover, auth-session proxy for token exchange.
- **Admin UX**: 1-click Quick Presets and active-status toggle for cTrader brokers.
- **Dev tooling**: detailed auth step logging, simplified test script, WebSocket debugging tool.

#### Adapters — SSI (Vietnamese Market)

- Migrated to **official SSI v3 API endpoints** with correct domain-origin detection (production: `pnftrading.com`, staging origins, local dev).
- Parallel multi-page pagination up to 30,000 candles, plus **date-windowing pagination** for effectively unlimited history.
- 1h fallback for Index daily/weekly/monthly candles; market data normalized to DNSE-compatible standards.

#### Adapters — DNSE, Yahoo, FMP

- DNSE: **real-time WebSocket streaming + bucket calculation for all stock timeframes**; parallel REST polling for larger TFs as RT fallback; refined WS fallback + derivative timeout in `subscribeRealtime`.
- Yahoo: enhanced symbol alias mapping, VN-market price scaling fixes, candle normalization to tame wicks/spikes.
- FMP: adapter data loading and symbol-search proxy routing issues resolved.

#### Desktop / Tauri

- `tauri-plugin-http` integration with **global fetch override for native HTTP requests**.
- One-command builds: `npm run desktop:dev`, `npm run desktop:build`, `npm run desktop:build:win` (Windows).
- **Dev / setup docs**: Linux `DISPLAY` variable note, Windows `.exe` build instructions.

#### UI / UX

- Sub-minute timeframes (1s / 5s / 15s / 30s) enabled in `TimeframeSelector` for Dukascopy.
- cTrader labels in search box + allow searching `ctrader` symbols directly.
- TCBS symbols list cached and rendered in the VN-market catalog.

### 🐛 Bug Fixes

#### Real-time Data & Streaming

- **DNSE**: real-time price no longer drops to zero on intraday timeframes; RT tick timestamps handled safely; noisy warnings silenced in `TimeframeSelector` via `getAdapterIfLoaded`.
- **WebSocket**: auto-refresh disabled on cTrader auth failure to prevent `401/502` races; socket reconnects on candidate broker failover; WS fallback and derivative timeout hardened in DNSE `subscribeRealtime`.

#### Tauri / Desktop Build

- **Windows `0xc0000022` error fixed**: app renamed to `pnfTrading`, `+crt-static` enabled for Windows GNU target (`target-feature=+crt-static` Rust flag), static linking for Windows product build.
- Dev scripts normalized to `apps/web/src-tauri` with `devUrl` port `5714`.

#### Vite / Cloudflare

- Vite: restored standard `<script>` tag in `index.html` for React Fast Refresh preamble detection.
- Cloudflare: Rocket-Loader disabled for ES modules; asset 404 rule added to prevent MIME-type mismatches; multi-broker cTrader `auth-session` proxy rule added.

#### Supabase / AI Agent

- `ai-analyze` Edge Function: prevented Deno crashes from `TextDecoder.decode(undefined)` and bad `AbortSignal` handling; fixed `PatternBias3` reference error in bundled agent-core; reduced redundant Supabase calls in gateway.

#### Cross-cutting / Hygiene

- Dev vs production origin checks updated for `hello.pnftrading.com` and `chart.pnftrading.com`.
- Relative imports in core modules rewritten to include `.js` extensions (bundler/ESM compatibility).
- FPMARKET cTrader adapter registered statically by default in registry.

### 📊 Technical & Performance Improvements

- Data fetch/cache: Dukascopy lookback-bounded fetches + edge caching reduce over-fetching by ~60% on common lookups.
- Bundle size: **lazy adapter loading** and adjusted import strategy trimmed initial app chunk weight.
- Core: `.js` extensions on relative imports enable strict ESM toolchains and faster module resolution in bundlers.
- Supabase admin: lazy client init avoids creating connections on pages that don't need them.
- Origin handling: hello/chart subdomain routing correctly proxied for adapter/FMP symbol search.

### 🧩 Infrastructure & Deployment

- **Tauri v2 toolchain**: `Cargo.lock` generated, empty-features explicit for `tauri` + `tauri-build` dependencies; bundle ID `com.pnf.trading`.
- **Windows build pipeline**: static CRT linking, one-command `desktop:build:win`, documented `.exe` build runbook.
- **Cloudflare Worker**: new `auth-session` proxy rules for multi-broker cTrader; MIME + Rocket-Loader hardening; sitemap `lastmod` refreshed.
- **Supabase migrations**: `env_vars` admin-management RLS policy; AI credentials never exposed to client.
- **Git hooks**: `scripts/setup-githooks.sh` added (run `npm run hooks:install` once).
- **Dev/prod origin matrix**: explicit handling for `hello.pnftrading.com` / `chart.pnftrading.com` / local dev.

### 📝 Documentation

- Tauri v2 migration guide: replaced Capacitor deploy docs with Tauri v2 runbook; Linux `DISPLAY` env var note; Windows `.exe` build instructions.
- **AGENTS.md — complete rewrite for the real monorepo**:
  - Expanded `Hard Rules` (spec workflow, Prettier enforcement, secret/env leak guard, workspace alias imports, schema-migration discipline).
  - Rewrote `FAST` / `STRICT` mode with scoped test + scoped build command lists per package.
  - Added explicit `Approval Gates` for spec changes, RLS/migrations, env templates, MCP/proxy auth, `main`-branch merges.
  - `PNF-Specific Technical Rules`: annotated exact hotpaths (engine, patterns, indicators, trendlines, cTrader family, DNSE v2 family) and the 80% coverage threshold.
  - Standard Command Set fully synced with `package.json` (spec, format, Vitest scoped examples, per-workspace builds, desktop scripts, hooks).
  - `Definition of Done` now includes spec acceptance criteria, coverage retention, and rollback-readiness for migrations.
  - **NEW: Testing Strategy** §8 (when to write tests, when skippable, smoke/integration anchors).
  - **NEW: Code Review Guidelines** §9 (self-check, PR template, reviewer checklist, approval counts, merge strategy).
  - **NEW: Debug Playbook** §10 (reproduce → targeted-test → live-logs → failing-test-first → hotspots → close-the-loop SOP with exact per-domain test commands).

---

## [2.0.4] - 2026-02-28

### 🐛 Bug Fixes

- **Chart Config Toggle**: Fixed settings popup not closing when clicking the Chart Config icon a second time.
- **VN Stock Search Collision**: Fixed duplicate tickers (e.g. `ACB`) being resolved to the wrong source/description (DNSE vs FMP).
- **Chart Auto-Fit on Config Change**: Fixed chart view drifting off-screen after changing timeframe or box method; auto-fit now re-runs when new PnF result arrives.
- **Replay Seek Controls**: Fixed replay seek bar being hard to use on mobile/desktop by adding proper pointer/touch seek behavior.
- **User Menu Sign Out**: Fixed Sign Out click being ignored due to portal dropdown being treated as “click outside”.

### ✨ Improvements

- **Search Source Ordering**: Standardized source priority per tab (Forex/Crypto/US/VN) and always pushes Yahoo to the end.
- **Header Bar Cleanup**: Removed unused props and standardized button behavior to prevent accidental form submission.

---

## [2.0.3] - 2026-02-28

### 🐛 Bug Fixes

- **Crypto Search Tabs**: Fixed Gate symbols not appearing in the `Crypto` tab due to source mismatch (`GATE` vs `GATEIO`).
- **Rate Limit Handling**: Reduced `429 Too Many Requests` incidents by limiting request burst when loading symbols and history for OKX/Coinbase.
- **Yahoo Intraday History**: Fixed `422 Unprocessable Entity` when requesting intraday data by switching to `range=Xd` queries and clamping lookback per interval (1m/5m/15m/30m/1h).
- **Yahoo Timestamps**: Fixed chart time shift by using UTC epoch timestamps (no `gmtoffset` adjustment).
- **Yahoo Runtime Safety**: Prevented `process is not defined` by avoiding bundling `yahoo-finance2` into the browser build.
- **Yahoo Price Normalization**: Reduced abnormal wicks/spikes by defaulting to regular session data (`includePrePost=false`) and filtering invalid/extreme candles (`maxWickRatio` safeguard).

### 📊 Technical & Performance Improvements

- **fetchWithRetry**: Added default retry for `429` + `5xx`, honoring `Retry-After` and applying jitter to avoid request spikes.
- **Symbols Fetching**:
  - Added in-flight dedupe + memory cache for Coinbase symbols list.
  - Switched OKX/Coinbase key requests to use `fetchWithRetry`.
- **Yahoo Request Dedupe**: Added in-flight dedupe and a light retry on `429` to reduce repeated Yahoo chart calls from the UI.

### 📝 Documentation

- Added a step-by-step guide to add a new crypto adapter and integrate it into the webapp crypto catalogue/search.

---

## [2.0.2] - 2026-02-27

### 🎯 Major Changes

#### Security & Architecture

- **Server-Side Proxy Migration**: Removed client-side credential handling and authentication, delegating all sensitive operations to a secure server proxy.
- **Enhanced DNSEv2 Integration**:
  - Updated WebSocket client to use v1 stream endpoints.
  - Revised ping/pong logic for better connection stability.
  - Implemented dedicated proxy routes for DNSE API and WebSockets.
- **Improved Environment Management**: Reimplemented environment variable loading in `vite.config.ts` using Supabase for centralized fetching and caching.

### ✨ New Features

- **Changelog System**:
  - Added a dedicated `/changelog` page with markdown rendering support.
  - Automated copying of `CHANGELOG.md` to public directory during build.
- **Dynamic Broker Support**: Added support for dynamic cTrader broker registration.
- **Consistency**: Renamed `DNSE-V2` to `DNSE` across the codebase for consistency.

### 🐛 Bug Fixes

- **DNSEv2 Fixes**: Prioritized configuration values over environment variables for DNSEv2 credentials.
- **Streaming & Hooks**:
  - Fixed infinite loops in real-time effects by optimizing dependency arrays.
  - Prevented stale streaming data updates in `useChartData` and `useStreaming` using stream key references.
  - Fixed stale realtime candles remaining after switching symbols.
  - Prevented sending empty unsubscribe messages to adapters.

### 📊 Technical & Performance Improvements

- **Build Optimization**: Optimized Vite dependency pre-bundling for significantly faster development startup.
- **Web Reliability**: Added cache control headers and improved service worker configuration for better offline support.
- **Streaming Refactor**: Simplified streaming logic by using subscription IDs directly for deletion.

### 🧩 Infrastructure & Deployment

- **Server Proxy (Cloudflare Worker)**: Added REST/WebSocket proxy, CORS handling, caching; config secrets/route management.
- **DNSE WebSocket**: Auto endpoint selection, stable ping/pong, subscribe/unsubscribe by ID.
- **Dev ENV via Supabase**: Loaded/cached environment variables in dev server; mock cTrader session via proxy.
- **SPA Deploy**: Redirect rules for SPA, Cache-Control headers for assets/app shell.
- **PWA**: Configure Workbox runtimeCaching (fonts/API/images), cleanup outdated caches, precache manifest.

---

## [2.0.1] - 2026-01-20

### 🎯 Major Changes

#### Cache System Removal

- **Removed entire `packages/cache` directory** (~2000+ lines)
  - Deleted `ChartStateCache`, `ChartDataCache`, `SymbolCache`, `ComputedCache`
  - Removed `CacheManager` and all cache utilities
  - Removed localStorage-based symbol caching from `App.tsx`
  - Removed cache analytics tracking
  - Removed `@pnf/cache` from dependencies
  - **Impact**: Simplified architecture, all data now fetched fresh from API
  - **Commits**: `8b8cf62`, `043c41f`

#### Box Size Calculator Improvements

- **Implemented Wilder's Smoothing (RMA) for ATR** (StockCharts standard)
  - Changed from Simple Moving Average to Wilder's RMA
  - Formula: `ATR = ((Prior ATR × (n-1)) + Current TR) / n`
  - **Impact**: Smoother ATR values, no sudden jumps
  - **Commit**: `d3bcf46`

- **Fixed Percentage Box Size source logic**
  - Now respects `HighLow` vs `Close` configuration
  - HighLow: Uses `(High + Low) / 2`
  - Close: Uses `Close` price
  - **Commit**: `d3bcf46`

#### Sub-minute Timeframes (15s/30s) - Complete Removal

- **Removed 15s and 30s timeframes** from application
  - Removed from `TimeframeSelector` UI
  - Removed hybrid data fetching logic (~24 lines)
  - Removed real-time sub-minute effect (~113 lines)
  - Removed `RealtimeSubMinuteService` usage
  - Removed `needsResampling` checks
  - Cleaned up unused imports and refs
  - **Reason**: ATR calculation issues with resampled data, complexity not worth the benefit
  - **Impact**: Minimum timeframe is now 1m
  - **Commits**: `749695f`, `8aa014b`

### 🐛 Bug Fixes

#### Real-time Updates

- **Fixed infinite loop in real-time effect**
  - Removed `data.length` from useEffect dependencies
  - Prevented continuous unsubscribe/subscribe cycles
  - **Commit**: `fdf5ae4`

### 📊 Technical Improvements

#### ATR Calculation

- **Real-time only ATR for sub-minute charts** (before removal)
  - Added `isRealtime` flag to OHLCV type
  - SubMinuteBuffer marked candles with `isRealtime: true`
  - ATR filtered to use only real-time candles when >= 15 available
  - Fallback to all data when insufficient real-time candles
  - **Commit**: `698bab5`

#### SubMinuteBuffer

- **Fixed High/Low distribution**
  - Changed from trend-based distribution to shared High/Low
  - Prevents artificial gaps in True Range calculation
  - Consistent with CandleResampler behavior
  - **Commit**: `9cfd23f`

### ✅ Current Features

#### Supported Timeframes

- 1m, 3m, 5m, 15m, 30m, 1h, 4h, 1d, 1w

#### Box Size Methods

- **ATR** - Now uses Wilder's Smoothing (RMA) ✨
- **Percentage** - Fixed source logic ✨
- **Traditional** - Unchanged
- **Fixed** - Unchanged

#### Data Sources

- Binance, Bybit, OKX, MEXC, Bitfinex, Coinbase, CTrader, FMP, DNSE, Gate

### 📈 Code Statistics

**Lines Removed**: ~2,500+

- Cache system: ~2,000 lines
- Sub-minute logic: ~150 lines
- Unused code: ~350 lines

**Lines Added**: ~100

- ATR improvements: ~50 lines
- Documentation: ~50 lines

**Net Change**: -2,400 lines (cleaner codebase!)

---

## [2.0.0] - 2026-01-06

Initial V2 release with monorepo structure.
