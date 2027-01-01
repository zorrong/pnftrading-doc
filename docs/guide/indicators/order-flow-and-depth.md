---
title: 'Order flow và Depth trên biểu đồ crypto'
description: 'Hướng dẫn đọc bảng Order flow (Bid, Sold, Price, Bought, Ask, Delta) và thanh độ sâu sổ lệnh (Depth) gộp từ nhiều sàn crypto trên pnfTrading.'
date: 2027-01-01
sidebar:
  order: 4
  label: '7.4 Order flow và Depth'
lastUpdated: 2027-01-01
---

Nếu bạn mới làm quen với dữ liệu sổ lệnh, hãy hình dung đơn giản như sau:

- **Depth** là các **thanh ngang ngay bên phải vùng giá** trên biểu đồ, cho biết **lệnh chờ mua (`Bid`) và chờ bán (`Ask`) đang nằm sẵn trong sổ lệnh** ở từng mức giá.
- **Order flow** là **bảng số liệu chi tiết** (nằm bên phải trên máy tính, trượt lên từ đáy màn hình trên điện thoại) gộp cả **lệnh chờ** (`Bid`, `Ask`) lẫn **lệnh vừa khớp chủ động** (`Sold`, `Bought`, `Delta`) kể từ lúc bạn mở bảng.

Khác với [Footprint](/indicators/footprint/) hay [Volume-by-Price](/indicators/volume-by-price/) vốn hiển thị **lịch sử khối lượng đã khớp**, **Depth** và **Order flow** giúp bạn quan sát **thanh khoản trực tiếp đang chờ quanh giá hiện tại**.

## Bật / tắt ở đâu và dùng cho mã nào?

Hai nút **`Order flow`** và **`Depth`** nằm ngay trên thanh công cụ trên cùng, cạnh nút giao dịch giả lập (`Paper trade`).

- **Mở mặc định:** cả hai đều **đóng sẵn** khi tải trang và không tự lưu trạng thái mở (tải lại trang sẽ đóng lại).
- **Quyền sử dụng:** mở sẵn cho **tất cả người dùng**, kể cả khách chưa đăng nhập.
- **Loại tài sản hỗ trợ:** chỉ hiện trên các **biểu đồ crypto** có nguồn dữ liệu `CRYPTOSAGG`, `CRYPTO`, `BINANCE`, `BYBIT`, `OKX`, `MEXC` hoặc `GATE`/`GATEIO`, với các cặp spot hoặc hợp đồng vĩnh cửu tuyến tính (linear perp) yết giá bằng `USDT`, `USDC` hoặc `FDUSD`.
- **Tự động ẩn:** trên cổ phiếu Việt Nam, cổ phiếu Mỹ, Forex/CFD (kể cả cặp vàng/ngoại hối niêm yết trên sàn crypto như `XAUUSD`), hợp đồng nghịch đảo (inverse/coin-M), hợp đồng tương lai có kỳ hạn, quyền chọn và chế độ **Replay**.
- **Loại biểu đồ:**
  - Bảng **`Order flow`** dùng được trên mọi loại biểu đồ crypto được hỗ trợ.
  - Thanh **`Depth`** chỉ hiện trên biểu đồ **Point & Figure (P&F)** và **Nến (`Candlestick`)**.
- **Trên điện thoại (`≤ 768 px`):** thanh công cụ phía trên có thể cuộn ngang — vuốt sang phải để thấy hai nút `Order flow` và `Depth`.
- **Nhiều cửa sổ (Multi-window):** cả hai chỉ theo dõi **cửa sổ đang được chọn**. Đổi sang một mã crypto khác sẽ đóng nguồn cũ, kết nối mã mới và đặt lại bộ đếm thời gian `since`. Nếu chọn sang cửa sổ không phải crypto, bảng hiển thị `Crypto chart required`.

Rê chuột vào nút để xem chú thích nhanh:

- `Order flow`: *Live combined order book & executed flow*
- `Depth`: *Live order book depth bars on the chart*

## Thanh độ sâu sổ lệnh (`Depth`) trên biểu đồ

![Biểu đồ P&F BTCUSDT 30m bật Depth trên máy tính với thanh Bid màu xanh, thanh Ask màu đỏ và chú thích phạm vi lệnh chờ theo từng sàn](/assets/guide/indicators/orderflow/orderflow-depth-desktop.webp)

- **Thanh xanh lá/xanh ngọc (`Bid`):** tổng lệnh chờ mua ở mức giá đó.
- **Thanh đỏ (`Ask`):** tổng lệnh chờ bán ở mức giá đó.
- **Thanh đậm hơn có viền nổi:** những mức có khối lượng chờ lớn đột biến ("wall", từ **3 lần trung vị** của các hàng có dữ liệu đang thấy trên màn hình).
- **Hàng trống:** nằm ngoài phạm vi sổ lệnh mà các sàn gửi về — app để trống chứ **không** ghi số `0`.
- **Không che cột giá mới nhất:** khi bật `Depth`, biểu đồ tự chừa một khoảng trống bên phải (đủ cho thanh dài nhất cộng khe nhỏ). Cỡ ô giữ nguyên nên các ô `X` và `O` trên P&F **luôn vuông**.
- **Hộp chú thích góc trên phải (`Resting orders visible around current price`):** ghi rõ phạm vi lệnh chờ quanh giá hiện tại của **từng sàn**. Ví dụ trong ảnh trên: `Binance spot: 20% below to 14% above`, `Bybit spot: 12% below to 12% above`, `OKX spot: 2.5% below to 2.2% above`.
- Khi mới bật, hộp sẽ hiện `Loading depth…`; nếu không nhận được dữ liệu từ sàn nào thì hiện `No exchange data`.

### Hiển thị trên điện thoại (`390 px`)

<img
  src="/assets/guide/indicators/orderflow/orderflow-depth-mobile.webp"
  alt="Biểu đồ P&F BTCUSDT 30m bật Depth trên điện thoại 390px với ô X/O vuông, thanh Depth không che cột mới nhất và chú thích rõ chữ"
  width="390"
  height="844"
  loading="lazy"
  style="max-width: 340px; width: 100%; height: auto;"
/>

Trên màn hình hẹp, thanh `Depth` được giới hạn tối đa `80 px` (hoặc `18%` chiều rộng vùng vẽ; trên máy tính tối đa `160 px`) để không che mất cột `X`/`O` mới nhất và vẫn giữ rõ chú thích từng sàn.

## Cách đọc bảng `Order flow`

![Biểu đồ P&F BTCUSDT 30m bật đồng thời Depth và bảng Order flow bên phải trên máy tính](/assets/guide/indicators/orderflow/orderflow-panel-desktop.webp)

Trên máy tính, bảng `Order flow` gắn gọn bên phải màn hình (rộng `320 px`) gồm 6 cột từ trái sang phải:

| Mục | Ý nghĩa dễ hiểu |
| --- | --- |
| **`Bid`** | Khối lượng lệnh chờ mua đang nằm trong sổ lệnh tại mức giá đó (kèm thanh ngang xanh nhạt) |
| **`Sold`** | Khối lượng bán chủ động đã khớp từ lúc mở bảng (`since ...`) |
| **`Price`** | Mức giá của từng hàng (hàng giá hiện tại được tô sáng màu xanh dương) |
| **`Bought`** | Khối lượng mua chủ động đã khớp từ lúc mở bảng (`since ...`) |
| **`Ask`** | Khối lượng lệnh chờ bán đang nằm trong sổ lệnh tại mức giá đó (kèm thanh ngang đỏ nhạt) |
| **`Delta`** | `Bought − Sold` tại mức giá đó (dương màu xanh: mua chủ động nhiều hơn; âm màu đỏ: bán chủ động nhiều hơn) |

### Các nút và chỉ số ở đầu bảng

- **`since HH:MM`:** thời điểm bắt đầu cộng dồn `Sold`, `Bought`, `Delta` và `TOTAL DELTA`. **Lưu ý:** bảng **chỉ** tính giao dịch khớp kể từ lúc mở, không phải toàn bộ phiên ngày hôm đó.
- **`USD` / `<TÊN COIN>`** (ví dụ `USD` / `BTC`): chuyển đổi đơn vị hiển thị giữa giá trị đô la Mỹ và số lượng coin.
- **`Combined from ...`:** cho biết dữ liệu đang gộp từ những sàn nào (ví dụ `Combined from Binance spot, Bybit spot, and OKX spot`).
- **`TOTAL DELTA`:** tổng `Bought − Sold` của tất cả mức giá từ lúc `since HH:MM`.
- **`BID / ASK RATIO`:** tỉ lệ giữa tổng lệnh chờ mua và tổng lệnh chờ bán, kèm thanh phần trăm (`bid% / ask%`). Chỉ số này **chỉ tính trong khoảng giá chung mà mọi sàn có dữ liệu đều phủ tới** (ghi ngay bên dưới, ví dụ `48,349 – 50,682 (shared across 3 exchanges)`). Trong vài giây đầu khi chờ sổ lệnh sâu hơn từ các sàn, ô này hiện `Loading depth…` (tối đa khoảng 10 giây).
- **Chip trạng thái sàn:** chấm màu và tên sàn (ví dụ `Binance spot`); rê chuột để xem trạng thái (`Live`, `Connecting`, `Refused`, `Error` hoặc `Offline`). Nếu cả 3 sàn lỗi hoặc quá 10 giây chưa có dữ liệu, bảng hiện `No exchange data` kèm nút `Retry`.
- **Bước giá (`Box:` / `Step:`):**
  - Trên biểu đồ **P&F**: từng hàng khớp chính xác với biên ô của biểu đồ (`Box: 157`, `Box: 1%`, `Box: StockCharts` hoặc `Box: Chartcraft`).
  - Trên biểu đồ **khác P&F** (như nến): app tự chọn bước giá tròn theo vùng giá đang xem (ví dụ `Step: 10`).
- **`Center`:** cuộn nhanh bảng quay về mức giá hiện tại sau khi bạn đã cuộn xem các mức giá xa.

### Hàng có dấu chấm (`•`) là gì?

Vì mỗi sàn gửi độ sâu sổ lệnh khác nhau (ví dụ `OKX` thường phủ khoảng ±2% quanh giá, trong khi `Binance` và `Bybit` phủ rộng hơn nhiều), những hàng giá ở xa chỉ còn **một phần** số sàn có lệnh chờ sẽ được đánh dấu bằng một **dấu chấm nhỏ** (`•`) cạnh số `Bid` hoặc `Ask`.

- **Chữ giải thích ở chân bảng:** *Rows with a dot are outside some exchanges' order book depth. Hover or tap a row for details.*
- **Rê chuột hoặc bấm/chạm vào hàng có chấm:** chân bảng hiện rõ những sàn nào còn dữ liệu ở mức giá đó, ví dụ *Only Binance spot and Bybit spot have orders this far from price*.

![Bảng Order flow khi bấm vào hàng có dấu chấm, chân bảng giải thích Only Binance spot and Bybit spot have orders this far from price](/assets/guide/indicators/orderflow/orderflow-partial-dot-desktop.webp)

> **Ghi chú bộ nhớ:** app giữ tối đa `20.000` bậc giá mịn cho khối lượng khớp cộng dồn; nếu vượt quá giới hạn, các bậc xa giá cũ nhất sẽ được cắt bớt và chân bảng thông báo *Oldest far-price trade levels were trimmed to stay within memory limits.*

### Bảng `Order flow` trên điện thoại (`390 px`)

<img
  src="/assets/guide/indicators/orderflow/orderflow-sheet-mobile.webp"
  alt="Tấm trượt Order flow trên điện thoại 390px hiển thị 4 cột PRICE, BID, ASK, DELTA và cảnh báo dùng khoảng 3–4 MB/phút"
  width="390"
  height="844"
  loading="lazy"
  style="max-width: 340px; width: 100%; height: auto;"
/>

Trên màn hình dưới `768 px`, bảng mở dưới dạng **tấm trượt phủ lên chart** (cao tối đa `55vh`, không làm co biểu đồ phía sau), rút gọn còn 4 cột **`PRICE`**, **`BID`**, **`ASK`**, **`DELTA`**, và tự động căn chiều cao vùng cuộn theo bội số chiều cao hàng để không bị cắt nửa dòng.

## Dữ liệu đến từ đâu và tuỳ chỉnh sàn

- Trình duyệt kết nối **trực tiếp** tới luồng WebSocket công khai của các sàn — **không** đi qua máy chủ trung gian của pnfTrading.
- **Mặc định** (khi bạn chưa tuỳ chỉnh danh sách sàn trong cài đặt): app gộp **3 sàn lớn** là **`Binance`**, **`Bybit`**, **`OKX`** (bản hợp đồng vĩnh cửu cho mã `.PERP`, bản **spot** cho mã spot như `BTCUSDT`).
- **Tuỳ chỉnh sàn (chỉ hiện trên nguồn `CRYPTOSAGG`):** mở **`Chart Settings`** → tab **`Settings`** → mục **`CryptosAgg markets`** để bật/tắt thêm các sàn khác (`Bitget`, `Hyperliquid`, `Deribit`, `Coinbase`, `Bitget spot`, và `MEXC`). Nếu bật thêm sàn tuỳ chọn, hãy bấm **`Use recommended`** bất cứ lúc nào để đưa về cấu hình khuyến nghị.
- Dù đang xem nguồn đơn lẻ như `BINANCE` hay `BYBIT`, bảng `Order flow` và `Depth` vẫn **gộp nhiều sàn** và ghi rõ danh sách sàn ở dòng `Combined from ...`.
- Khi bật đồng thời cả `Order flow` và `Depth`, hai thành phần dùng **chung một nguồn dữ liệu**, không nhân đôi kết nối.

## Lưu ý về dữ liệu mạng & tự tạm dừng

- Khi mở **`Order flow`** hoặc **`Depth`**, trình duyệt nhận luồng cập nhật sổ lệnh liên tục — tiêu tốn khoảng **`3–4 MB/phút`** (trên điện thoại, app hiện rõ dòng cảnh báo *Uses about 3–4 MB of data per minute for live order book updates.*). Nếu dùng 4G/5G, hãy đóng lại khi xem xong.
- Khi **tab trình duyệt bị ẩn quá 60 giây**, nguồn dữ liệu tự động ngắt để tiết kiệm băng thông và pin. Khi quay lại tab, kết nối tự mở lại và **`since HH:MM`** sẽ được đặt lại từ thời điểm mới.

## Cách dùng kết hợp với biểu đồ Point & Figure

1. **Đọc cấu trúc P&F trước:** xác định xu hướng, mẫu hình, đường xu hướng 45° hoặc vùng cung cầu quanh các cột `X`/`O` mới nhất.
2. **Xem `Depth` để kiểm tra thanh khoản chờ:** có "wall" `Bid` hoặc `Ask` lớn nào đang chắn ngay trước điểm breakout hoặc vùng hỗ trợ/kháng cự không? Đừng quên đối chiếu hộp `Resting orders visible around current price` để biết mức giá đó còn nằm trong phạm vi đủ 3 sàn hay chỉ 1–2 sàn.
3. **Mở `Order flow` để theo dõi lực khớp thực tế:** quan sát `Sold`, `Bought` và `Delta` từ lúc giá tiếp cận vùng quan trọng — lực khớp chủ động có đẩy xuyên qua mức chờ hay đang chững lại?

## Lưu ý rủi ro

> **Lệnh chờ trong sổ lệnh có thể bị rút, huỷ hoặc dời đi bất cứ lúc nào** (đặc biệt khi giá sắp chạm tới). Một thanh `Depth` lớn hay chỉ số `Bid / Ask ratio` cao **không phải** đảm bảo giá sẽ đảo chiều hay tăng/giảm.
>
> Dữ liệu `Order flow` và `Depth` chỉ là công cụ tham khảo bổ sung, **không phải tín hiệu mua/bán** và **không phải lời khuyên đầu tư**.

## Xem thêm

- [Footprint chart: đọc bid, ask, delta và POC](/indicators/footprint/) — xem lịch sử khối lượng mua/bán bên trong từng cây nến.
- [Volume-by-Price trên biểu đồ P&F](/indicators/volume-by-price/) — xem khối lượng tích luỹ theo mức giá trên toàn biểu đồ.
- [Chỉ báo](/charts/indicators/) — các chỉ báo khác trong `Chart Settings`.
- [Chart nhiều cửa sổ](/charts/multi-window/) — cách `Order flow` và `Depth` theo dõi cửa sổ đang chọn.
