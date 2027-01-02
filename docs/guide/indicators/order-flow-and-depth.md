---
title: 'Order flow và Depth trên biểu đồ crypto'
description: 'Hướng dẫn đọc bảng Order flow (Bid, Sold, Price, Bought, Ask, Delta) và thanh độ sâu sổ lệnh (Depth) gộp từ nhiều sàn crypto trên pnfTrading.'
date: 2027-01-01
sidebar:
  order: 4
  label: '7.4 Order flow và Depth'
lastUpdated: 2027-01-02
---

Nếu bạn mới làm quen với dữ liệu sổ lệnh, hãy hình dung đơn giản như sau:

- **Depth** là các **thanh ngang ngay bên phải vùng giá** trên biểu đồ, cho biết **lệnh chờ mua (`Bid`) và chờ bán (`Ask`) đang nằm sẵn trong sổ lệnh** ở từng mức giá.
- **Order flow** là **bảng số liệu chi tiết** (nằm bên phải trên máy tính, trượt lên từ đáy màn hình trên điện thoại) gộp cả **lệnh chờ** (`Bid`, `Ask`) lẫn **lệnh vừa khớp chủ động** (`Sold`, `Bought`, `Delta`) kể từ lúc bạn mở bảng.

Khác với [Footprint](/indicators/footprint/) hay [Volume-by-Price](/indicators/volume-by-price/) vốn hiển thị **lịch sử khối lượng đã khớp**, **Depth** và **Order flow** giúp bạn quan sát **thanh khoản trực tiếp đang chờ quanh giá hiện tại**.

## Ví dụ đọc nhanh từ một ảnh thực tế

![Biểu đồ P&F BTCUSDT 30m bật đồng thời Depth và bảng Order flow bên phải trên máy tính](/assets/guide/indicators/orderflow/orderflow-panel-desktop.webp)

Nhìn vào bảng **`Order flow`** của **`BTCUSDT` khung 30m** ở ảnh trên (`Box: 157`):

- **Giá hiện tại:** nhãn xanh trên trục giá là **`49,584.62`**, và dòng được tô xanh trong bảng là mức **`49,455`**.
- **Mốc bắt đầu đo (`since 18:28`):** số giao dịch khớp chủ động mới được cộng dồn từ **18:28**, không phải cả ngày.
- **`TOTAL DELTA: +$118K` (dương):** kể từ 18:28, bên mua chủ động đang nhỉnh hơn bên bán chủ động (riêng tại dòng `49,455`, **`Bought`** là **`$134K`** so với **`Sold`** là **`$15K`**, làm tròn thành **`+$118K`**).
- **`BID / ASK RATIO: 0.77 (43% / 57%)` (dưới 1):** trong khoảng giá chung **`48,349 – 50,682`** mà cả 3 sàn cùng phủ tới, lệnh chờ bán (`Ask`) đang nhiều hơn lệnh chờ mua (`Bid`).
- **Mức lệnh chờ lớn nhất đang thấy:** phía bán (`Ask`) nổi bật nhất là **`$16M`** ở mức **`50,083`** (gần đó còn `$13M` ở `49,612`); phía mua (`Bid`) lớn nhất là **`$13M`** ở mức **`49,455`** (tiếp theo là `$7.6M` ở `49,298`).

## Bật / tắt ở đâu và dùng cho mã nào?

Hai nút **`Order flow`** và **`Depth`** nằm trên thanh công cụ trên cùng, cạnh nút **`Paper trade`** (trên điện thoại, vuốt thanh công cụ sang phải để thấy).

- **Đóng sẵn mặc định:** cả hai đều tắt khi tải trang và không tự lưu trạng thái mở.
- **Chart hỗ trợ:** hiện trên các **chart crypto** (cặp spot hoặc hợp đồng vĩnh cửu tuyến tính) định giá bằng **`USDT`**, **`USDC`** hoặc **`FDUSD`**.
- **Tự động ẩn:** khi đổi sang chart không phải crypto hoặc bật **Replay**, hai nút tự ẩn; riêng **`Depth`** chỉ hiện trên chart P&F và chart nến.
- **Nhiều cửa sổ:** cả hai chỉ theo dõi **cửa sổ đang được chọn**; đổi sang mã crypto khác sẽ đặt lại mốc `since`, còn chọn cửa sổ không phải crypto thì bảng hiện `Crypto chart required`.

Rê chuột vào nút để xem chú thích nhanh: `Order flow` (*Live combined order book & executed flow*) và `Depth` (*Live order book depth bars on the chart*).

## Thanh độ sâu sổ lệnh (`Depth`) trên biểu đồ

![Biểu đồ P&F BTCUSDT 30m bật Depth trên máy tính với thanh Bid màu xanh, thanh Ask màu đỏ và chú thích phạm vi lệnh chờ theo từng sàn](/assets/guide/indicators/orderflow/orderflow-depth-desktop.webp)

- **Thanh xanh lá/xanh ngọc (`Bid`):** tổng lệnh chờ mua ở mức giá đó.
- **Thanh đỏ (`Ask`):** tổng lệnh chờ bán ở mức giá đó.
- **Thanh đậm hơn có viền nổi:** những mức có khối lượng chờ **lớn hơn hẳn các mức xung quanh** đang hiển thị trên màn hình.
- **Hàng trống:** nằm ngoài phạm vi sổ lệnh mà các sàn gửi về — app để trống chứ **không** ghi số `0`.
- **Không che cột giá mới nhất:** biểu đồ tự chừa một khoảng trống bên phải cho các thanh `Depth`. Cỡ ô giữ nguyên nên các ô `X` và `O` trên P&F **luôn vuông**.
- **Hộp chú thích góc trên phải (`Resting orders visible around current price`):** ghi rõ phạm vi lệnh chờ quanh giá hiện tại của **từng sàn**. Trong ảnh trên: `Binance spot: 20% below to 14% above`, `Bybit spot: 12% below to 12% above`, `OKX spot: 2.5% below to 2.2% above`.
- Khi mới bật, hộp hiện `Loading depth…`; nếu không nhận được dữ liệu từ sàn nào thì hiện `No exchange data`.

### Hiển thị trên điện thoại

<img
  src="/assets/guide/indicators/orderflow/orderflow-depth-mobile.webp"
  alt="Biểu đồ P&F BTCUSDT 30m bật Depth trên điện thoại với ô X/O vuông, thanh Depth không che cột mới nhất và chú thích rõ chữ"
  width="520"
  height="1125"
  loading="lazy"
  style="max-width: 340px; width: 100%; height: auto;"
/>

Trên điện thoại, thanh `Depth` tự thu gọn để không che mất cột `X`/`O` mới nhất và vẫn giữ rõ hộp chú thích từng sàn.

## `Depth` khác bản đồ nhiệt độ sâu thế nào

Bản đồ nhiệt độ sâu thị trường (market depth heatmap) vẽ sổ lệnh theo **thời gian**: trục ngang là thời
gian, trục dọc là giá, màu càng đậm hoặc sáng thì lệnh chờ ở đó càng lớn. Nhờ vậy người xem lần lại được
một khối lệnh xuất hiện lúc nào, đứng bao lâu, bị khớp hay bị rút.

Thanh `Depth` của pnfTrading chỉ cho thấy **trạng thái hiện tại**: mỗi mức giá một thanh, cập nhật trực
tiếp và không giữ lại hình ảnh trước đó. Bảng `Order flow` có cộng dồn lệnh đã khớp (`Sold`, `Bought`)
từ lúc mở, nhưng cột `Bid` và `Ask` vẫn là lệnh đang chờ ngay lúc xem. App hiện không có bản đồ nhiệt.

## Cách đọc bảng `Order flow`

Trên máy tính, bảng `Order flow` mở gọn bên phải biểu đồ với 6 cột từ trái sang phải (như ảnh ở phần ví dụ đọc nhanh):

| Mục | Ý nghĩa dễ hiểu |
| --- | --- |
| **`Bid`** | Khối lượng lệnh chờ mua đang nằm trong sổ lệnh tại mức giá đó (kèm thanh xanh nhạt) |
| **`Sold`** | Khối lượng bán chủ động đã khớp từ lúc mở bảng (`since ...`) |
| **`Price`** | Mức giá của từng hàng (hàng giá hiện tại được tô sáng màu xanh dương) |
| **`Bought`** | Khối lượng mua chủ động đã khớp từ lúc mở bảng (`since ...`) |
| **`Ask`** | Khối lượng lệnh chờ bán đang nằm trong sổ lệnh tại mức giá đó (kèm thanh đỏ nhạt) |
| **`Delta`** | `Bought − Sold` tại mức giá đó (dương màu xanh: mua chủ động nhiều hơn; âm màu đỏ: bán chủ động nhiều hơn) |

### Các nút và chỉ số ở đầu bảng

- **`since HH:MM`:** mốc bắt đầu cộng dồn `Sold`, `Bought`, `Delta` và `TOTAL DELTA` kể từ lúc bạn mở bảng.
- **`USD` / `<TÊN COIN>`** (ví dụ `USD` / `BTC`): chuyển đổi đơn vị hiển thị giữa đô la Mỹ và số lượng coin.
- **`Combined from ...`:** cho biết dữ liệu đang gộp từ những sàn nào (ví dụ `Combined from Binance spot, Bybit spot, and OKX spot`).
- **`TOTAL DELTA`:** tổng `Bought − Sold` của tất cả mức giá từ lúc `since HH:MM`.
- **`BID / ASK RATIO`:** tỉ lệ giữa tổng lệnh chờ mua và tổng lệnh chờ bán, kèm thanh phần trăm (`bid% / ask%`). Chỉ số này **chỉ tính trong khoảng giá chung mà mọi sàn có dữ liệu đều phủ tới** (ghi ngay bên dưới). Lúc mới mở, ô này có thể hiện `Loading depth…` vài giây trong khi chờ sổ lệnh sâu hơn.
- **Chip trạng thái sàn:** chấm màu và tên sàn (ví dụ `Binance spot`); rê chuột để xem trạng thái (`Live`, `Connecting`, `Refused`, `Error` hoặc `Offline`). Nếu không có dữ liệu, bảng hiện `No exchange data` kèm nút `Retry`.
- **Bước giá (`Box:` / `Step:`):** trên biểu đồ **P&F**, từng hàng khớp với biên ô của biểu đồ (`Box: 157`, `Box: 1%`, `Box: StockCharts` hoặc `Box: Chartcraft`); trên biểu đồ khác (như nến), app tự chọn bước giá tròn dễ đọc (ví dụ `Step: 10`).
- **`Center`:** cuộn nhanh bảng quay về mức giá hiện tại sau khi bạn xem các mức giá xa.

### Hàng có dấu chấm (`•`) là gì?

Vì mỗi sàn gửi độ sâu sổ lệnh khác nhau (chẳng hạn `OKX` thường phủ hẹp hơn `Binance` và `Bybit`), những hàng giá ở xa chỉ còn **một phần** số sàn có lệnh chờ sẽ có **dấu chấm nhỏ (`•`)** cạnh số `Bid` hoặc `Ask`.

- **Chân bảng mặc định:** *Rows with a dot are outside some exchanges' order book depth. Hover or tap a row for details.*
- **Rê chuột hoặc bấm/chạm vào hàng có chấm:** chân bảng ghi rõ những sàn nào còn dữ liệu ở mức giá đó, ví dụ *Only Binance spot and Bybit spot have orders this far from price*.

![Bảng Order flow khi bấm vào hàng có dấu chấm, chân bảng giải thích Only Binance spot and Bybit spot have orders this far from price](/assets/guide/indicators/orderflow/orderflow-partial-dot-desktop.webp)

### Bảng `Order flow` trên điện thoại

<img
  src="/assets/guide/indicators/orderflow/orderflow-sheet-mobile.webp"
  alt="Tấm trượt Order flow trên điện thoại hiển thị 4 cột PRICE, BID, ASK, DELTA và cảnh báo dùng khoảng 3–4 MB mỗi phút"
  width="520"
  height="1125"
  loading="lazy"
  style="max-width: 340px; width: 100%; height: auto;"
/>

Trên điện thoại, bảng mở dạng **tấm trượt từ đáy màn hình** (không làm co biểu đồ phía sau), rút gọn còn 4 cột chính **`PRICE`**, **`BID`**, **`ASK`**, **`DELTA`** để dễ đọc và không bị cắt chữ.

## Dữ liệu đến từ đâu và tuỳ chỉnh sàn

- Dữ liệu sổ lệnh được **lấy trực tiếp từ sàn** trên trình duyệt của bạn, không đi qua máy chủ trung gian của pnfTrading.
- **Mặc định:** app gộp **3 sàn lớn** là **`Binance`**, **`Bybit`** và **`OKX`** (bản **spot** cho cặp spot như `BTCUSDT`, bản hợp đồng vĩnh cửu cho mã `.PERP`).
- **Tuỳ chỉnh sàn:** nếu chart có mục **`CryptosAgg markets`** (trong **`Chart Settings`** → tab **`Settings`**), bạn có thể bật/tắt thêm các sàn khác (`Bitget`, `Hyperliquid`, `Deribit`, `Coinbase`, `Bitget spot`, `MEXC`) và bấm **`Use recommended`** bất cứ lúc nào để đưa về cấu hình khuyến nghị.
- Dù bạn đang mở chart từ một sàn riêng lẻ, bảng `Order flow` và `Depth` vẫn **gộp nhiều sàn** và ghi rõ ở dòng `Combined from ...`. Khi bật cả hai cùng lúc, chúng dùng chung một nguồn dữ liệu.

## Lưu ý về dữ liệu mạng & tự tạm dừng

- Khi mở **`Order flow`** hoặc **`Depth`**, trình duyệt nhận cập nhật sổ lệnh liên tục — tiêu tốn khoảng **`3–4 MB` mỗi phút** (trên điện thoại có hiện cảnh báo *Uses about 3–4 MB of data per minute for live order book updates.*). Nếu dùng 4G/5G, hãy đóng lại khi xem xong.
- Nếu **tab trình duyệt bị ẩn quá 60 giây**, kết nối tự ngắt để tiết kiệm dữ liệu và pin. Khi quay lại, app tự kết nối lại và tính **`since HH:MM`** mới.

## Cách dùng kết hợp với biểu đồ Point & Figure

1. **Đọc cấu trúc P&F trước:** xác định xu hướng, mẫu hình, đường xu hướng 45° hoặc vùng cung cầu quanh các cột `X`/`O` mới nhất.
2. **Xem `Depth` để kiểm tra thanh khoản chờ:** có thanh `Bid` hoặc `Ask` nào lớn hơn hẳn các mức xung quanh đang chắn trước điểm breakout hay vùng hỗ trợ/kháng cự không? Đối chiếu thêm hộp `Resting orders visible around current price` để biết mức đó còn nằm trong phạm vi đủ 3 sàn hay chỉ một phần sàn.
3. **Mở `Order flow` để theo dõi lực khớp thực tế:** xem `Sold`, `Bought` và `Delta` khi giá tiến tới vùng quan trọng để biết lực khớp chủ động đang đẩy qua hay chững lại.

## Lưu ý rủi ro

> **Lệnh chờ trong sổ lệnh có thể bị rút, huỷ hoặc dời đi bất cứ lúc nào** (đặc biệt khi giá sắp chạm tới). Một thanh `Depth` lớn hay chỉ số `Bid / Ask ratio` cao **không** đảm bảo giá sẽ đảo chiều hay tăng/giảm.
>
> Dữ liệu `Order flow` và `Depth` chỉ là công cụ tham khảo bổ sung, **không phải tín hiệu mua/bán** và **không phải lời khuyên đầu tư**.

## Xem thêm

- [Footprint chart: đọc bid, ask, delta và POC](/indicators/footprint/) — xem lịch sử khối lượng mua/bán bên trong từng cây nến.
- [Volume-by-Price trên biểu đồ P&F](/indicators/volume-by-price/) — xem khối lượng tích luỹ theo mức giá trên toàn biểu đồ.
- [Chỉ báo](/charts/indicators/) — các chỉ báo khác trong `Chart Settings`.
- [Chart nhiều cửa sổ](/charts/multi-window/) — cách `Order flow` và `Depth` theo dõi cửa sổ đang chọn.
