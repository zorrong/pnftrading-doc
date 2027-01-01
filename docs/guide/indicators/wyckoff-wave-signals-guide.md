---
title: "Hướng dẫn sử dụng Wyckoff Wave Signals"
description: "Chia giá thành sóng Weis, đọc volume và delta (số thật từ sàn/tick hoặc ước lượng), thêm pane histogram sóng/hộp, pane dòng tiền, hộp hướng và nhận diện tín hiệu trên chart nến pnfTrading."
date: 2026-10-26
sidebar:
  order: 22
  label: "Wyckoff Wave Signals"
lastUpdated: 2027-01-01
---
![Hướng dẫn sử dụng Wyckoff Wave Signals](/assets/blog/wyckoff-wave/wyckoff-btcusdt-1d.png)

**Wyckoff Wave Signals** là chỉ báo trên chart nến của pnfTrading, chia diễn biến giá thành từng **sóng Weis** rồi cộng volume, phân tách lượng mua/bán và tính delta cho từng sóng. Thay vì nhìn từng cây nến rời rạc, bạn nhìn cả một nhịp đẩy và nhịp hồi như một đơn vị, để trả lời câu hỏi quen thuộc của phương pháp Wyckoff: **nỗ lực bỏ ra có tương xứng với kết quả đạt được không?**

Ngoài lớp phủ sóng trên vùng giá, chart nến nay còn có thêm:

- **Delta thật từ sàn và tick** (tùy nguồn dữ liệu), kèm dấu **`~`** cảnh báo khi phần lớn volume của sóng/pane chỉ là ước lượng.
- **Hai pane con dưới biểu đồ** dùng chung dữ liệu dòng tiền và cài đặt sóng: **`Wave / box histogram`** (histogram theo sóng hoặc hộp hướng) và **`Order flow pane`** (trung bình mua/bán, trung bình delta hoặc `Pace`).
- **Lớp phủ `Direction boxes`** (hộp hướng) gom các nến cùng chiều liên tiếp thành từng hộp ngay dưới nến.
- **Tùy chọn dựng sóng mới:** đảo chiều theo `%` giá (`Reversal %`), dựng sóng theo giá đóng cửa (`Wave price: Close`), xử lý nến đóng cửa bằng nhau (`Equal closes`), và tùy chỉnh số nến đổi swing Gann (`Bars to turn a swing`).

Bài này là hướng dẫn **tra cứu cài đặt trên app**: bật ở đâu, chỉnh từng tùy chọn ra sao, đọc dữ liệu delta thật/ước lượng, pane dưới biểu đồ, hộp hướng và các nhãn tín hiệu. Phần lý thuyết Wyckoff đầy đủ không nằm trong phạm vi bài viết; chỉ báo này lấy cảm hứng từ phương pháp sóng Weis/Wyckoff và diễn giải các ngưỡng theo cách của pnfTrading.

> **Muốn học cách đọc và áp dụng từng bước?** Xem chuỗi **6 bài thực hành Wyckoff Wave Signals**:
> [Bài 1: Đọc sóng & 3 quy luật](/guide/indicators/wyckoff-wave-01-doc-thi-truong-bang-song/) →
> [Bài 2: Delta, BI, NS/ND & pane](/guide/indicators/wyckoff-wave-02-delta-mat-can-bang-va-can-luc/) →
> [Bài 3: Tín hiệu `#` và `PB`](/guide/indicators/wyckoff-wave-03-tin-hieu-stooges-va-pullback/) →
> [Bài 4: `SP`, `UT`, `CB` & sàn/trần](/guide/indicators/wyckoff-wave-04-spring-upthrust-cb-va-san-tran/) →
> [Bài 5: Hai cách vào lệnh & bộ lọc](/guide/indicators/wyckoff-wave-05-hai-cach-vao-lenh-va-bo-loc/) →
> [Bài 6: Thực chiến VN, crypto & P&F](/guide/indicators/wyckoff-wave-06-thuc-chien-vn-crypto-va-pnf/).

---

## 1. Chỉ báo này làm gì và delta đến từ đâu

Mỗi khi giá đảo chiều đủ mạnh, sóng hiện tại kết thúc và một sóng mới bắt đầu. Chỉ báo nối các đỉnh/đáy đó bằng một đường zigzag, rồi gắn vào cuối mỗi sóng hai dòng số: **tổng volume** của sóng và **delta** của sóng. Toàn bộ nến nằm trong sóng đều được cộng dồn, nên một sóng càng dài và càng nhiều nến thì volume càng lớn.

| Thành phần của một sóng | Ý nghĩa |
| --- | --- |
| **Volume** | Tổng khối lượng của mọi nến trong sóng |
| **Buy / Sell volume** | Phần volume mua chủ động và bán chủ động (dữ liệu thật hoặc ước lượng tùy nguồn) |
| **Delta** | Buy volume − Sell volume; dương là bên mua chiếm ưu thế, âm là bên bán |
| **Delta %** | Delta chia cho volume của sóng |
| **Length** | Độ dài sóng tính bằng giá (khoảng cách đỉnh–đáy) |
| **Time** | Số nến của sóng |
| **E/R** | Volume chia cho độ dài, tức nỗ lực trên mỗi đơn vị giá |

Cách đọc cốt lõi là đặt **nỗ lực** cạnh **kết quả**:

- Một sóng đẩy rất dài nhưng volume và delta nhỏ hơn sóng trước cho thấy lực đẩy đang yếu đi, dù giá vẫn đi xa.
- Một sóng hồi ngắn nhưng ngốn rất nhiều volume cho thấy lực ngược chiều đang bị hấp thụ: bên kia đã cố đẩy giá mà không đi được bao nhiêu.
- Volume và thời gian là **nỗ lực**; độ dài sóng là **kết quả**. Đây là lý do chỉ báo cho chọn độ dài và E/R làm chỉ số hiển thị, không chỉ volume.

### Delta thật hay ước lượng? (Quy tắc ưu tiên theo từng nến)

Với mỗi cây nến, bộ tính dòng tiền (`BarFlow`) đảm bảo `buy + sell = volume` và `delta = buy − sell`, lấy dữ liệu theo đúng thứ tự ưu tiên sau (trừ khi bạn chọn `Delta source = Estimate only`):

1. **Khối lượng mua chủ động sàn báo ngay trên nến (`takerBuyVolume`):** nếu nến có trường này hợp lệ (`0 ≤ takerBuyVolume ≤ volume`), số đó được dùng trực tiếp và nến được đánh dấu là **dữ liệu thật**.
2. **Dữ liệu tick Footprint (chỉ khi bật `Exchange data + ticks`):** nếu có bar footprint cùng timestamp, có dữ liệu mức giá thật (`levels.length > 0`), nguồn phía giao dịch là `reported` hoặc `inferred`, và tổng khối lượng tick phủ ít nhất **90%** volume nến (`(ask + bid) / volume ≥ 0,9`), thì `buy = volume × ask / (ask + bid)` (giữ tổng khớp volume nến) và nến được đánh dấu là **dữ liệu thật**. Các bar rỗng do căn chỉnh khoảng trống hoặc footprint tự suy ra từ nến (`estimated`) không được tính là dữ liệu thật.
3. **Ước lượng từ hình dạng nến:** trong mọi trường hợp còn lại, chỉ báo suy ra phần mua/bán từ thân và râu nến: thân nến có trọng số gấp đôi râu (3 so với 1,5 cho mỗi đơn vị giá), thân nến tăng được tính 65% là mua (thân giảm 35%), râu trên 30% là mua và râu dưới 70% là mua.

| Nguồn dữ liệu | Có `takerBuyVolume` trên nến? | Hỗ trợ tick Footprint trong app | Ghi chú thực tế |
| --- | --- | --- | --- |
| **Binance** (Spot, USDT-M, COIN-M) | **Có** (plugin Binance bật sẵn `takerVolume: true`) | Có (giao dịch gần đây + lấp lịch sử bằng nến khung nhỏ có `takerBuyVolume`) | Delta là số thật ngay ở chế độ mặc định `Exchange data (default)` |
| **CryptosAgg** | Chưa nối (nến gộp nhiều sàn) | Có (gộp tick từ các sàn đang chọn, nguồn `reported`; lịch sử cũ có thể lấp thêm từ sub-kline Binance khi chọn venue `binance`) | Ở `Exchange data` mặc định sẽ ước lượng; chọn `Exchange data + ticks` để lấy tick thật |
| **Bybit** | Không | Có (trade công khai) | Ở `Exchange data` mặc định sẽ ước lượng; chọn `Exchange data + ticks` để lấy tick thật (lịch sử tick ngắn) |
| **SSI, DNSE, cTrader, Dukascopy, Yahoo, FMP, Coinbase, OKX, Gate, MEXC, Bitfinex** | Không | Tuỳ máy chủ `/footprint` có hỗ trợ nguồn đó hay không (nếu không sẽ báo chưa hỗ trợ) | Phần lớn nến rơi về **ước lượng từ hình dạng nến** |

> **Dấu `"~ "` nghĩa là gì?** Khi `Delta source` không phải `Estimate only`, mỗi sóng/đoạn đều theo dõi tỷ lệ volume đến từ dữ liệu thật (`realShare`). Nếu **dưới 80%** volume là dữ liệu thật (`realShare < 0,8`), nhãn delta / delta % / buy / sell sẽ có tiền tố **`"~ "`** (dấu ngã kèm khoảng trắng) để nhắc bạn rằng con số này chủ yếu là ước lượng.

Hệ quả thực tế: trên những mã/sàn không có dữ liệu thật (có dấu `"~ "`), các tín hiệu dựa trực tiếp vào delta — đặc biệt là mất cân bằng mua/bán (`BI`/`SI`, trên chart đều in badge **`BI`**) và `NS`/`ND` — chỉ nên đọc như **gợi ý**, không phải bằng chứng. Ngoài ra, khi chọn `Exchange data + ticks`, một số tín hiệu có thể **thay đổi ngay khi lịch sử tick tải xong** (vì delta chuyển từ ước lượng sang thật).

---

## 2. Bật chỉ báo và các công cụ đi kèm

Toàn bộ nhóm này chỉ có trên **chart nến** (`Candlestick`), không xuất hiện ở PnF, Footprint hay TPO, và mặc định đang tắt.

1. Mở menu loại biểu đồ trên thanh header (nút đang ghi `PnF`, `Footprint` hoặc `TPO`) và chọn `Candlestick`. Nút trên header rút gọn thành `Candles`.
2. Bấm bánh răng **`Chart Settings`** ở góc trái header.
3. Chuyển sang tab **`Indicators`**. Tại đây bạn sẽ thấy:
   - Nhóm **`Order flow`**: gồm `Footprint`, `TPO` và **`Direction boxes`** (hộp hướng).
   - Ngay bên dưới nhóm: **`Wave / box histogram`** và **`Order flow pane`** (hai pane con vẽ dưới biểu đồ).
   - Kéo xuống mục **`Wyckoff Wave Signals`** và bật công tắc. Các tùy chọn con hiện ra ngay bên dưới.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-settings.webp"
  alt="Bảng Chart Config, tab Indicators trên chart BTCUSDT BINANCE khung 5m ngày 01/01/2027, hiển thị Direction boxes, Wave / box histogram, Order flow pane và mục Wyckoff Wave Signals mở rộng với các tuỳ chọn mới"
  width="1440"
  height="1220"
/>

Cài đặt được lưu chung với cấu hình chart, nên khi đổi symbol hay khung thời gian trong phiên làm việc, các lựa chọn của bạn vẫn giữ nguyên. Hai pane con (`Wave / box histogram` và `Order flow pane`) dùng chung cài đặt dựng sóng và `Delta source` của `Wyckoff Wave Signals`, và **vẫn hoạt động ngay cả khi công tắc lớp phủ `Wyckoff Wave Signals` đang tắt**.

### Quyền sử dụng (Access Features)

Theo cấu hình mặc định trong `featureCatalog.json`, mục **`Wyckoff Wave Signals`** (`ind.wyckoff`) đặt mức **`guest`** — mở sẵn cho mọi tài khoản, kể cả khách chưa đăng nhập. Hai pane con **`Wave / box histogram`** và **`Order flow pane`** dùng chung khóa quyền với `ind.wyckoff`, nên nếu quản trị viên giới hạn `ind.wyckoff` theo gói trong trang quản trị Access Features thì hai pane đó cũng đi theo. **`Direction boxes`** nằm trong nhóm `Order flow` và không gắn khóa `ind.wyckoff`. Trên bản web đang chạy, quyền thực tế của từng gói (kể cả chế độ `Candlestick`) do cấu hình Access Features trên máy chủ quyết định và có thể khác với mặc định trong mã nguồn.

---

## 3. Các cài đặt của Wyckoff Wave Signals

| Tùy chọn trên giao diện (EN / VI) | Mặc định | Dải / lựa chọn | Tác dụng |
| --- | --- | --- | --- |
| **`Waves`** / *Sóng* | `ATR reversal` | `ATR reversal`, `Gann swing` | Cách dựng sóng. `ATR reversal`: sóng kết thúc khi giá quay đầu một đoạn đủ ngưỡng ATR hoặc %. `Gann swing`: `N` nến đỉnh cao hơn liên tiếp mở sóng lên, `N` nến đáy thấp hơn liên tiếp mở sóng xuống, và nến phá đáy/đỉnh khởi đầu sóng thì đảo chiều ngay. |
| **`Reversal × ATR`** | `1` | `≥ 0,1` | Độ lớn tối thiểu của nhịp đảo chiều theo bội số ATR(14). Chỉ dùng với `ATR reversal` khi `Reversal %` bằng `0` (tự động khóa khi bật `Gann swing` hoặc nhập `Reversal % > 0`). |
| **`Reversal % (0 = ATR)`** / *Đảo chiều % (0 = ATR)* | `0` | `0` – `50` | Chỉ hiện với `ATR reversal`. Khi lớn hơn `0`, sóng đảo chiều theo `%` giá đóng cửa thay cho ATR. Để `0` để dùng `Reversal × ATR`. |
| **`Wave price`** / *Giá dựng sóng* | `High / Low` | `High / Low`, `Close` | Chỉ hiện với `ATR reversal`. Chọn dựng sóng theo đỉnh/đáy nến (`High / Low`) hoặc chỉ theo giá đóng cửa (`Close`). |
| **`Equal closes`** / *Khi giá đóng cửa bằng nhau* | `First bar` | `First bar`, `Last bar` | Chỉ hiện khi `ATR reversal` **và** `Wave price = Close`. Khi nhiều nến đóng cửa bằng nhau tại cực trị, chọn đặt điểm xoay ở nến đầu (`First bar`) hay nến cuối (`Last bar`). |
| **`Bars to turn a swing`** / *Số nến để đổi swing* | `2` | `2` – `10` | Chỉ hiện với `Gann swing`. Số nến liên tiếp tạo đỉnh cao hơn / đáy thấp hơn để xác nhận đổi chiều swing. Mặc định `2` giữ nguyên quy tắc Gann 2 nến trước đây. |
| **`Effort`** / *Nỗ lực* | `Side volume (default)` | `Side volume (default)`, `Total volume`, `Net delta` | Cơ sở so sánh "nỗ lực" cho tín hiệu Three Stooges (`#`). `Side volume`: volume mua với sóng tăng, volume bán với sóng giảm. `Total volume`: tổng volume. `Net delta`: `+delta` với sóng tăng, `−delta` với sóng giảm. |
| **`Signal filter`** / *Lọc tín hiệu* | `None` | `None`, `Smart`, `Trend following`, `Countertrend` | Lọc tín hiệu theo xu hướng lớn (EMA 200) và độ mạnh xu hướng (ADX 14 > 25). Chi tiết ở bảng dưới. |
| **`Delta source`** / *Nguồn delta* | `Exchange data (default)` | `Exchange data (default)`, `Exchange data + ticks`, `Estimate only` | `Exchange data`: dùng `takerBuyVolume` sàn báo trên nến nếu có, còn lại ước lượng (không mở thêm luồng mạng). `Exchange data + ticks`: đọc thêm tick Footprint thật (mở một luồng phụ, dùng chung nếu Footprint indicator đang bật; tín hiệu có thể đổi khi lịch sử tick tải xong). `Estimate only`: luôn ước lượng từ hình dạng nến như bản cũ, không gắn dấu `~`. |
| **`Wave labels`** / *Nhãn sóng* | Bật | Bật / Tắt | Hiện hoặc ẩn hai dòng số ở cuối mỗi sóng. |
| **`Label line 1` / `Label line 2`** | `Volume` / `Delta` | `Volume`, `Delta`, `Delta %`, `Length`, `Time (bars)`, `E/R (vol ÷ length)` | Chọn nội dung hai dòng nhãn trên cuối sóng. Hai dòng có thể trùng nhau. |
| **`Signal labels`** / *Nhãn tín hiệu* | Bật | Bật / Tắt | Hiện hoặc ẩn toàn bộ nhãn tín hiệu. |
| **`Buy / Sell Imbalance (BI, SI)`** | Bật | Bật / Tắt | Bật/tắt tín hiệu mất cân bằng mua–bán. Khi tắt, loại này không được tính nên cũng không ảnh hưởng số đếm `×2`/`×3`. |
| **`No Supply / No Demand (NS, ND)`** | Tắt | Bật / Tắt | Bật/tắt tín hiệu thiếu cung/thiếu cầu. Mặc định tắt vì nhạy với sai số của delta ước lượng. |
| **`Change of Behavior (CB)`** | Tắt | Bật / Tắt | Bật/tắt tín hiệu thay đổi hành vi. |
| **`Failed signals`** / *Tín hiệu thất bại* | Bật | Bật / Tắt | Hiện các nhãn đã bị giá phá vỡ dưới dạng mờ và gạch ngang. Tắt để ẩn hẳn khỏi chart. |
| **`Floors / Ceilings`** | Bật | Bật / Tắt | Hiện hoặc ẩn đường sàn/trần. |
| **`Floor / Ceiling patterns (2F 2C LC HF)`** | Bật | Bật / Tắt | Đánh dấu mẫu sàn/trần bằng thẻ ở đầu đường và nét đậm hơn. |

> Lưu ý trong app ngay dưới lưới cài đặt: *"~ marks waves whose delta is mostly estimated from candle shape. Ticks open an extra data feed, and signals can change once it loads."*

### Bộ lọc tín hiệu

Bộ lọc dùng **EMA 200** để xác định chiều xu hướng (giá trên EMA là tăng, dưới là giảm) và **ADX 14** để đo độ mạnh (trên 25 là mạnh). Khi chart chưa đủ 200 nến, EMA chưa có nên tín hiệu được giữ nguyên, không bị lọc.

| Bộ lọc | Giữ lại | Hợp với |
| --- | --- | --- |
| `None` | Tất cả tín hiệu | Quan sát, học cách chỉ báo phản ứng |
| `Smart` | Tín hiệu cùng chiều EMA, cộng mọi tín hiệu khi ADX ≤ 25 | Dùng hằng ngày, cân bằng số lượng và chất lượng |
| `Trend following` | Chỉ tín hiệu cùng chiều EMA 200 | Giao dịch thuận xu hướng, chờ điểm vào sau nhịp hồi |
| `Countertrend` | Chỉ tín hiệu ngược chiều EMA và chỉ khi ADX ≤ 25 | Bắt đảo chiều khi xu hướng đang yếu |

### Gợi ý cho cổ phiếu Việt Nam

Với cổ phiếu Việt Nam trên khung **1D**, số sóng thưa hơn nhiều so với chart crypto ngắn hạn. Để cấu trúc dễ đọc, nên thử **`Reversal × ATR` từ 1,5 đến 2** thay vì mặc định 1 (hoặc thử **`Reversal %`** từ 3%–5% nếu muốn so sánh cố định theo phần trăm giá). Đây là điểm xuất phát, không phải con số cố định cho mọi mã.

---

## 4. Pane dưới biểu đồ và hộp hướng (Direction boxes)

Chart nến hỗ trợ tối đa **2 pane con** xếp phía trên dải volume (dải volume giữ nguyên 12% chiều cao vùng vẽ). Mỗi pane chiếm **14%** chiều cao vùng vẽ (trên dải nhãn ngày 18 px). Nếu vùng giá còn lại xuống dưới **160 px**, app tự ẩn tạm pane thứ hai rồi pane thứ nhất và hiện dòng `No room: chart too short` trên thanh legend của pane đó.

Mỗi pane (và hộp hướng) có thanh **legend** riêng ở góc trên trái vùng vẽ của nó, gồm: tên + giá trị hiện tại (có tiền tố `~` nếu dữ liệu mua/bán chủ yếu là ước lượng), nút **con mắt** (ẩn/hiện), nút **bánh răng** (mở bảng cài đặt ngay tại chỗ; với pane con bảng mở hướng lên trên) và nút **X** (gỡ khỏi chart). Khi xuất ảnh biểu đồ, tên và giá trị hiện tại của từng pane cũng được vẽ trực tiếp vào ảnh.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-wave-panes-btcusdt.webp"
  alt="Chart BTCUSDT BINANCE khung 5m với Wyckoff Wave Signals (delta thật không có dấu ~), pane Wave / box histogram (Waves · Delta có cột vàng cam ngược hướng) và Order flow pane (Average delta 20) xếp phía trên dải volume"
  width="1440"
  height="900"
  loading="lazy"
/>

### 4.1. `Wave / box histogram` (*Histogram sóng / hộp*)

Cộng dồn một chỉ số theo từng **sóng Wyckoff** hoặc từng **hộp hướng**. Mỗi nến thuộc tối đa một đoạn.

| Cài đặt | Mặc định | Lựa chọn | Ý nghĩa |
| --- | --- | --- | --- |
| **`Segments`** / *Tính theo* | `Waves` | `Waves`, `Boxes` | Đoạn tính là sóng Wyckoff hoặc hộp hướng |
| **`Value`** / *Giá trị* | `Volume` | `Volume`, `Buy volume`, `Sell volume`, `Delta`, `Delta %`, `Length`, `Candles`, `Effort / result` | Chỉ số hiển thị. `Length` dùng độ dài theo `Wave price` với sóng, và `\|close − giá mở hộp\|` với hộp. |
| **`Bars show`** / *Cột hiển thị* | `Segment total` | `Segment total`, `Running total` | `Segment total`: mọi nến của đoạn đều vẽ giá trị cuối của đoạn. `Running total`: mỗi nến hiển thị giá trị tích luỹ tính đến nến đó (nến cuối hai chế độ luôn bằng nhau). |
| **`Sign`** / *Dấu* | `As is` | `As is`, `Down segments point down`, `Always up` | `Down segments point down` vẽ đoạn giảm xuống dưới trục 0 (ẩn khi `Value` là `Delta` hoặc `Delta %` để không che mất dấu thật của delta). `Always up` lấy trị tuyệt đối. |

**Cách đọc màu sắc và độ mờ:**

- **Xanh lá (`#26a69a`)**: đoạn tăng. **Đỏ (`#ef5350`)**: đoạn giảm.
- **Vàng cam (`#f59e0b`)**: chỉ xuất hiện ở `Delta` / `Delta %` khi dấu delta **ngược hướng** của đoạn (ví dụ sóng tăng nhưng delta âm, hoặc sóng giảm nhưng delta dương). Màu được xét theo dấu thật trước khi áp tùy chọn `Sign`.
- **Cột mờ (45% độ đậm):** đoạn đang chạy (chưa kết thúc) hoặc **đoạn đuôi** (các nến nằm sau cực trị cuối cùng của sóng Wyckoff hiện tại — được gom tạm theo hướng ngược lại sóng cuối, không sinh tín hiệu). Đoạn đã đóng vẽ rõ nét (85%).
- Thang đo tự co theo vùng nến đang xem và luôn chứa `0`. Với các mã không có volume (`volume = 0`), chỉ `Length` và `Candles` hiển thị.

### 4.2. `Order flow pane` (*Pane dòng tiền*)

> Ghi chú cập nhật: `Order flow pane` mới thay thế pane Delta/CVD/Divergence cũ. Pane này gồm ba chế độ tính trực tiếp từ `BarFlow`:

| Cài đặt (`Show`) | Tham số mặc định (dải) | Cách tính và đọc |
| --- | --- | --- |
| **`Average buy / sell`** (*Mua / bán trung bình*) | `Average length` = **`5`** (`1`–`200`) | Hai đường trung bình động đơn giản (SMA) của `buy` (xanh lá) và `sell` (đỏ) trong `N` nến. |
| **`Average delta`** (*Delta trung bình*, mặc định) | `Average length` = **`20`** (`1`–`200`) | Histogram **trung bình động đơn giản** của delta từng nến trong `N` nến (xanh khi `≥ 0`, đỏ khi `< 0`). **Đây là trung bình trượt, không phải Cumulative Volume Delta (CVD).** |
| **`Pace`** | `Candles compared` = **`50`** (`10`–`200`) | Đo nỗ lực trên mỗi đơn vị giá của nến so với bình thường: `raw = volume / max(True Range, tickSize)` (nếu không có `tickSize`, dùng `\|close\| × 1e-6`), rồi lấy `raw / median(raw của L nến trước)`. Cần ít nhất `min(20, L)` nến phía trước. Có đường tham chiếu nét đứt tại **`1.0x`** (trên `1x` là tốn nhiều volume hơn bình thường để đi cùng quãng giá). Tô màu theo hướng nến. |

- Các nến đầu chưa đủ chu kỳ (`N - 1` hoặc `min(20, L)`) sẽ để trống (không vẽ `0`).
- Công thức `Pace` là thiết kế riêng của pnfTrading, **không** tương đương chỉ báo `MPaceHist` của bên thứ ba.

### 4.3. `Direction boxes` (*Hộp hướng*)

Nằm trong nhóm **`Order flow`** của tab `Indicators`. Chỉ báo gộp các nến cùng chiều liên tiếp thành một hộp chữ nhật vẽ **phía dưới nến**, từ giá mở cửa (`open`) của nến đầu đến giá đóng cửa (`close`) của nến cuối.

- **Quy tắc hướng nến:** `close > open` là tăng, `close < open` là giảm. Nến doji (`close = open`) kế thừa hướng nến trước đó; các doji ở đầu chuỗi dữ liệu kế thừa hướng của nến có hướng đầu tiên. Toàn bộ doji thì không vẽ hộp.
- **Hộp đang chạy (cuối cùng):** vẽ nhạt một nửa độ mờ và viền nét đứt vì giá còn thay đổi. Hộp đã đóng không đổi khi có nến mới.
- **Legend:** hiển thị hướng và số nến của hộp đang chạy, ví dụ `▲ 3` hoặc `▼ 2`.

| Cài đặt | Mặc định | Dải | Tác dụng |
| --- | --- | --- | --- |
| **`Opacity (%)`** / *Độ mờ (%)* | `18` | `5` – `60` | Độ đậm màu nền của hộp đã đóng |
| **`Minimum candles`** / *Số nến tối thiểu* | `1` | `1` – `10` | Chỉ ẩn các hộp ngắn hơn mức này khi vẽ, không đổi cách gộp hộp |
| **`Show border`** / *Hiện viền* | Bật | Bật / Tắt | Vẽ viền quanh hộp (tự bỏ qua khi hộp quá hẹp `< 4 px` hoặc cao `≤ 1 px`) |

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-direction-boxes-btcusdt.webp"
  alt="Chart BTCUSDT BINANCE khung 5m bật Direction boxes cùng pane Wave / box histogram (Boxes · Volume) và Order flow pane (Pace 50)"
  width="1440"
  height="900"
  loading="lazy"
/>

---

## 5. Đọc các nhãn trên chart

Tín hiệu **mua** là badge màu xanh nằm dưới đáy nến; tín hiệu **bán** là badge màu đỏ nằm trên đỉnh nến. Nhãn được đặt tại **nến xác nhận** — nến mà sóng vừa được xác nhận kết thúc — chứ không phải tại đỉnh/đáy của sóng. Vì vậy nhãn luôn xuất hiện sau khi giá đã quay đầu đủ mức đảo chiều, và không bao giờ nằm ở quá khứ xa hơn thời điểm đó.

Điều quan trọng: **mọi tín hiệu chỉ được tính khi sóng đã xác nhận**, nên với cùng dữ liệu dòng tiền, một tín hiệu đã hiện sẽ không biến mất hay dời chỗ về sau. Chỉ sóng cuối — vẽ nét đứt và còn đang chạy — mới thay đổi theo giá mới; nhãn volume/delta của nó cũng cập nhật. Đổi lại, tín hiệu đến trễ hơn so với việc đoán đỉnh/đáy: ngưỡng đảo chiều (`Reversal × ATR` hoặc `Reversal %`) càng lớn thì tín hiệu càng muộn nhưng càng ít nhiễu.

<img
  src="/assets/blog/wyckoff-wave/wyckoff-wave-labels.png"
  alt="VNM.HOSE khung 1 ngày, nhãn volume và delta ở cuối mỗi sóng Weis cùng nhãn tín hiệu, dữ liệu đến 26/10/2026"
  width="1600"
  height="900"
  loading="lazy"
/>

Trong ảnh trên (VNM.HOSE, 1D, `Reversal × ATR` 1,5, để nguyên hai dòng nhãn mặc định), mỗi sóng có hai dòng số: dòng xa đỉnh/đáy hơn là **tổng volume** của sóng (`Label line 1`), dòng sát đỉnh/đáy là **delta** (`Label line 2`). Delta dương hiển thị màu xanh, âm màu đỏ (có thêm tiền tố `~` trên phiên bản mới khi dưới 80% volume là dữ liệu thật). Nhãn bị ẩn bớt khi các sóng nằm quá sát nhau (`< 44 px`), vì vậy không phải sóng nào cũng có đủ hai dòng số.

### Bảng tín hiệu

| Nhãn | Ý tưởng | Điều kiện đi kèm | Vô hiệu khi |
| --- | --- | --- | --- |
| **`#`** Three Stooges | Ba sóng cùng chiều liên tiếp có nỗ lực giảm dần: cầu yếu dần trong ba nhịp tăng, hoặc cung cạn dần trong ba nhịp giảm. Tín hiệu đánh ngược chiều ba sóng đó. | Xét ba sóng cùng chiều gần nhất (cách nhau một sóng). "Nỗ lực" theo lựa chọn `Effort`: side volume, tổng volume hoặc net delta. | Giá đóng cửa vượt cực trị của sóng thứ ba (trên đỉnh với tín hiệu bán, dưới đáy với tín hiệu mua). |
| **`[#]`** Three Stooges cùng xu hướng | Như `#`, nhưng ba sóng đang tạo đỉnh cao hơn/đáy cao hơn (mua) hoặc đỉnh thấp hơn/đáy thấp hơn (bán). | Ngoặc vuông xuất hiện khi cấu trúc hai đỉnh và hai đáy gần nhất đồng thuận với chiều tín hiệu. | Như `#`. |
| **`PB`** Effort / Result Pullback | Sóng hồi tốn nhiều volume nhưng đi được ít giá, không tạo cực trị mới: lực ngược chiều bị hấp thụ. Tín hiệu đánh theo hướng ngược lại sóng hồi. | Volume trên mỗi đơn vị giá (E/R) lớn hơn sóng cùng chiều trước, sóng hồi ngắn hơn, không tạo đáy/đỉnh mới, và nến xác nhận đóng cửa vượt qua điểm kết thúc sóng trước. | Giá đóng cửa vượt cực trị của sóng hồi. |
| **`SP`** Spring | Giá chọc thủng nhẹ xuống dưới đáy vùng giá của ba sóng trước rồi bật lên — cú rũ bỏ để gom hàng. Tín hiệu mua. | Độ xuyên thủng không quá 0,5 ATR; volume bán của sóng spring không lớn hơn sóng giảm trước, tức cung đang cạn. | Giá đóng cửa dưới đáy của sóng spring. |
| **`UT`** UpThrust | Ngược với Spring: giá vượt nhẹ lên trên đỉnh vùng ba sóng trước rồi rơi lại — bẫy mua trong vùng phân phối. Tín hiệu bán. | Độ vượt không quá 0,5 ATR; volume mua của sóng upthrust không lớn hơn sóng tăng trước, tức cầu đang yếu. | Giá đóng cửa trên đỉnh của sóng upthrust. |
| **`BI`** Buy Imbalance | Sóng **giảm** nhưng delta dương: giá đi xuống mà lực mua vẫn chiếm ưu thế. Gợi ý lực bán đã yếu. Tín hiệu mua (badge xanh **`BI`** dưới nến). | Delta của sóng đạt ít nhất +5%. | Giá đóng cửa dưới đáy sóng. |
| **`BI`** (đỏ) Sell Imbalance (`SI`) | Sóng **tăng** nhưng delta âm: lực bán lấn trong một nhịp tăng. Tín hiệu bán. Lưu ý: trên chart hiện tại, Sell Imbalance vẫn in badge chữ **`BI`** màu đỏ phía trên nến (không in chữ `SI`). | Delta của sóng đạt ít nhất −5%. | Giá đóng cửa trên đỉnh sóng. |
| **`NS`** No Supply | Sóng giảm có volume bán nhỏ hơn hẳn mức thường thấy của các sóng giảm trước: cung đã cạn. Tín hiệu mua. | Volume một phía ≤ 0,5 lần trung bình 5 sóng cùng chiều gần nhất; cần đủ 5 sóng mới tính. Mặc định tắt. | Giá đóng cửa dưới đáy sóng. |
| **`ND`** No Demand | Sóng tăng có volume mua nhỏ hơn hẳn các sóng tăng trước: cầu đã cạn. Tín hiệu bán. | Như `NS`, áp dụng cho sóng tăng. Mặc định tắt. | Giá đóng cửa trên đỉnh sóng. |
| **`CB`** Change of Behavior | Một sóng ngược xu hướng bất ngờ lớn nhất trong 10 sóng gần nhất (theo volume hoặc độ dài): hành vi thị trường đã đổi. | Xu hướng được xét trên các sóng **trước** sóng đó, để sóng lớn không tự xóa xu hướng mà nó được so sánh. Mặc định tắt. | Giá đóng cửa vượt cực trị của sóng `CB`. |

Vài lưu ý khi đọc bảng:

- **`SP`/`UT` không phải mọi cú chọc thủng.** Chỉ những cú xuyên qua vùng giá của ba sóng trước với biên độ nhỏ (≤ 0,5 ATR) và volume một phía không tăng mới được tính. Một cú phá vỡ mạnh kèm volume lớn là chuyện khác, không phải spring/upthrust.
- **`BI` (Buy/Sell Imbalance) và `NS`/`ND` là nhóm nhạy nhất** trên các nguồn dữ liệu không có delta thật (có dấu `"~ "`). Ngưỡng 5% và 0,5 lần được đặt để giảm nhiễu, nhưng không loại bỏ được sai số của phép ước lượng từ nến.
- **`CB` không phải tín hiệu đảo chiều ngay.** Nó chỉ đánh dấu sóng ngược xu hướng lớn bất thường. Cần đọc cùng vị trí: `CB` xuất hiện ngay dưới một trần hoặc trên một sàn đáng tin hơn `CB` xuất hiện giữa vùng trống.

### Cụm tín hiệu `×2` / `×3`

Nhiều tín hiệu cùng phía trên **cùng một sóng** thường đáng chú ý hơn một tín hiệu đơn lẻ, nên chart gộp chúng thành một nhãn xếp chồng. `#·PB×2` là hai tín hiệu, `#·PB·BI×3` là ba. Thứ tự thành phần cố định: `#`, `PB`, `SP`, `UT`, `BI`, `NS`, `ND`, `CB` (cả mua lẫn bán Imbalance đều hiển thị chữ `BI`, phân biệt bằng màu xanh dưới nến / đỏ trên nến).

Số đếm chỉ tính các tín hiệu còn lại **sau** bộ lọc, nên đổi `Signal filter` có thể làm `×3` thành `×2`. Nếu ít nhất một tín hiệu trong nhóm là loại cùng xu hướng, cả nhãn được bao trong ngoặc vuông, ví dụ `[#·PB×2]`.

Cụm tín hiệu không phải "ba lần chắc chắn". Đó là ba luật khác nhau cùng đồng ý trên một sóng — một bằng chứng tốt hơn, nhưng vẫn cần đặt trong bối cảnh giá.

### Tín hiệu thất bại

Một tín hiệu bị coi là **thất bại** khi giá đóng cửa vượt qua cực trị của chính sóng đã tạo tín hiệu: xuống dưới đáy sóng với tín hiệu mua, lên trên đỉnh sóng với tín hiệu bán. Nhãn khi đó được vẽ **mờ và gạch ngang**; tắt `Failed signals` để ẩn hẳn chúng.

<img
  src="/assets/blog/wyckoff-wave/wyckoff-failed-signals-btcusdt-4h.png"
  alt="BTCUSDT khung 4 giờ, các nhãn tín hiệu đã thất bại bị làm mờ và gạch ngang, dữ liệu đến 26/10/2026"
  width="1600"
  height="900"
  loading="lazy"
/>

Đây là quy tắc hữu ích nhất trong phần này, vì nó vừa là **điểm vô hiệu** vừa là gợi ý **dừng lỗ**: với lệnh mua, mức dừng nằm dưới đáy sóng tạo tín hiệu; với lệnh bán, trên đỉnh sóng đó. Khi giá đóng cửa ra ngoài mức ấy, giả định ban đầu đã sai và nhãn tự chuyển sang trạng thái thất bại. Theo tinh thần Wyckoff, một tín hiệu bán bị phá thường là thông tin ngược lại — lực mua đã thắng — chứ không chỉ là "tín hiệu xấu".

### Sàn, trần và các thẻ `2F` `2C` `LC` `HF`

Sàn/trần là những mức giá do một sóng có **nỗ lực rất lớn và lệch hẳn một phía** để lại:

- **Sàn (đường nét đứt xanh):** sóng giảm có volume ≥ 1,5 lần trung bình các sóng trước trong 10 sóng gần nhất, và delta ≤ −10%.
- **Trần (đường nét đứt đỏ):** sóng tăng có volume ≥ 1,5 lần trung bình 10 sóng trước, và delta ≥ +10%.

Đường chỉ bắt đầu **sau nến xác nhận một nến** và kéo dài tới nến đầu tiên đóng cửa xuyên qua mức đó. Nếu đường vẫn chạy tới mép phải, mức ấy còn hiệu lực. Sàn/trần không phải lệnh chờ; chúng là vùng tham chiếu để đánh giá tín hiệu mua/bán có nằm "đúng chỗ" hay không.

<img
  src="/assets/blog/wyckoff-wave/wyckoff-floors-ceilings-vnm-1d.png"
  alt="VNM.HOSE khung 1 ngày với đường sàn trần nét đứt và các thẻ 2C, 2F, dữ liệu đến 26/10/2026"
  width="1600"
  height="900"
  loading="lazy"
/>

Thẻ ở đầu đường đánh dấu mẫu hình; đường có thẻ được vẽ đậm hơn:

- **`2F` / `2C` — sàn kép / trần kép:** hai sàn (hoặc hai trần) liên tiếp cách nhau không quá 0,25 ATR. Vùng đó đã hai lần bị từ chối, thường là điểm đảo chiều đáng chú ý.
- **`LC` — trần thấp hơn (lower ceiling):** giữa hai trần, giá đã tạo một đỉnh cao hơn nhưng không tạo được trần mới, rồi trần sau lại thấp hơn trần trước. Cầu không còn đủ mạnh để đẩy giá lên lại mức cũ.
- **`HF` — sàn cao hơn (higher floor):** ngược lại, giá tạo đáy thấp hơn ở giữa nhưng không tạo sàn, rồi sàn sau cao hơn sàn trước. Cung đã yếu đi.

---

## 6. Quy trình sử dụng thực tế

Tín hiệu là **điểm để xem xét kỹ**, chưa phải lệnh vào. Một quy trình 5 bước giúp tránh việc thấy nhãn là vào lệnh:

1. **Chọn khung và độ lớn sóng.** Xác định mình đang giao dịch nhịp nào. Với swing trên cổ phiếu Việt Nam, khung 1D và `Reversal × ATR` 1,5–2 là điểm xuất phát hợp lý. Với crypto 4h, mức 1 thường đủ để thấy các nhịp trong vài tuần.
2. **Đọc bối cảnh trước.** Giá đang trên hay dưới EMA 200? Cấu trúc sóng đang tạo đỉnh/đáy cao hơn hay thấp hơn? Sàn gần nhất và trần gần nhất nằm ở đâu? Có thể bật `Direction boxes` để nhìn nhanh nhịp tăng/giảm liên tiếp.
3. **So nỗ lực với kết quả.** Kết hợp nhãn trên sóng với `Wave / box histogram` (chọn `Volume`, `Delta` hoặc `Effort / result`) và `Order flow pane` (`Pace` để thấy nến tốn nhiều volume bất thường). Kiểm tra xem nhãn có dấu `~` hay không để biết độ tin cậy của delta.
4. **Chờ tín hiệu ở đúng vị trí.** Tín hiệu mua đáng chú ý nhất khi nằm gần sàn hoặc đáy vùng tích lũy; tín hiệu bán đáng chú ý nhất khi nằm gần trần hoặc đỉnh vùng phân phối. Ưu tiên nhãn có ngoặc vuông — tức tín hiệu cùng chiều cấu trúc — và nhãn có `×2`/`×3`.
5. **Xác nhận và đặt điểm vô hiệu.** Kiểm tra có "vật cản" ngay trước mặt không: trần ngay trên điểm mua, sàn ngay dưới điểm bán. Sau đó đặt dừng lỗ ngoài cực trị của sóng tạo tín hiệu. Nếu nhãn chuyển sang trạng thái mờ, gạch ngang, giả định đã bị phá — thoát hoặc đứng ngoài, không thêm vị thế.

### Ví dụ 1 — VNM.HOSE, khung 1 ngày

<img
  src="/assets/blog/wyckoff-wave/wyckoff-vnm-1d.png"
  alt="VNM.HOSE khung 1 ngày, sóng Weis, tín hiệu mua tại vùng 55.000 và các thẻ 2C, 2F, HF, dữ liệu đến 26/10/2026"
  width="1600"
  height="900"
  loading="lazy"
/>

Ảnh chụp VNM.HOSE khung 1D, range 1Y, `Reversal × ATR` 1,5. Cách đọc theo trình tự thời gian:

- **Xu hướng giảm kéo dài.** Từ cuối tháng 1, các sóng giảm liên tiếp đẩy giá từ vùng 72 xuống 55. Các sóng giảm có volume lớn (có sóng hơn 104 triệu đơn vị) và delta âm mạnh, để lại những đường sàn nét đứt.
- **Vùng đáy có cụm tín hiệu mua.** Tại vùng 55.000, chart xuất hiện cụm `#·SP×2` và `BI` ngay trên một sàn. Đây là chỗ ba luật khác nhau cùng đồng ý: spring chọc thủng nhẹ rồi bật lên, Three Stooges cho thấy nỗ lực bán giảm dần, và delta nghiêng về mua. Cụm tín hiệu không đảm bảo đáy, nhưng là vùng đáng dừng lại để đọc tiếp.
- **Nhịp tăng sau đó.** Giá đi lên vùng 64.000. Trên đường đi, chart in các thẻ `2C` (trần kép) quanh 61.900 và `2F` (sàn kép) quanh 58.600 — hai vùng mà giá đã hai lần bị từ chối hoặc hai lần được đỡ.
- **Nhịp yếu dần.** Sau nhịp tăng lên 64.000, giá quay đầu giảm về 57.600 ở mép phải, và một số nhãn mua phía dưới trở thành nhãn thất bại. Đây là lý do phải đọc sàn/trần cùng tín hiệu, thay vì chỉ đếm nhãn mua.

Ví dụ này không nói giá sẽ đi đâu tiếp. Nó cho thấy chuỗi logic: bối cảnh giảm → nỗ lực bán lớn để lại sàn → spring + imbalance tại sàn → nhịp tăng → trần kép chặn trên → cấu trúc yếu dần và tín hiệu bị vô hiệu.

### Ví dụ 2 — BTCUSDT, khung 4 giờ

<img
  src="/assets/blog/wyckoff-wave/wyckoff-signals-btcusdt-4h.png"
  alt="BTCUSDT khung 4 giờ, sóng Weis và các cụm tín hiệu mua bán quanh vùng 86.000 và 80.000, dữ liệu 26/09 đến 26/10/2026"
  width="1600"
  height="900"
  loading="lazy"
/>

Ảnh chụp BTCUSDT khung 4h, range 3M, `Reversal × ATR` 1. Đọc theo các mốc:

- **Đỉnh quanh 86.900.** Sau đỉnh này, giá giảm một mạch về vùng 80.000. Trên đường xuống, chart vẫn in các nhãn bán ở những nhịp hồi ngắn — dấu hiệu lực mua không còn đủ để đẩy giá lên lại đỉnh cũ.
- **Nhịp hồi lên 85.000 rồi tạo `[PB]` bán.** Ở vùng 82.300, một nhãn `[PB]` màu đỏ xuất hiện trên đỉnh một sóng hồi ngắn. Đây là kiểu tín hiệu bán "đúng chỗ": nằm dưới trần, cùng chiều cấu trúc giảm, và có nến xác nhận đóng cửa quay lại dưới điểm kết thúc của sóng tăng trước.
- **Vùng 80.900 có `HF`.** Sàn cao hơn cho thấy cung yếu đi, nhưng ngay sau đó giá đóng cửa xuyên qua các mức thấp và các nhãn mua quanh đó chuyển sang trạng thái mờ, gạch ngang. Đó là ví dụ trực tiếp cho quy tắc vô hiệu: `HF` chỉ có nghĩa khi giá còn đóng cửa trên nó.

_(Lưu ý: hai ví dụ VNM.HOSE và BTCUSDT ở trên được chụp ngày 26/10/2026 để minh hoạ cấu trúc sóng/nhãn lịch sử; giao diện hiện tại trên `BTCUSDT` `BINANCE` bổ sung thêm delta thật từ sàn và tiền tố `~` cho các sóng ước lượng.)_

---

## 7. Giới hạn và lưu ý rủi ro

- **Delta thật hay ước lượng tuỳ nguồn dữ liệu.** Trên **Binance**, `takerBuyVolume` trên nến có sẵn nên delta là số thật ngay ở chế độ mặc định. Với **CryptosAgg / Bybit**, cần bật `Exchange data + ticks` để lấy tick Footprint (lịch sử tick ngắn nên nến cũ vẫn có thể là ước lượng). Với cổ phiếu VN (SSI/DNSE), forex/CFD (cTrader/Dukascopy) và các sàn không báo `takerBuyVolume`, delta là **ước lượng từ hình dạng nến** (có tiền tố `~`). Đừng so sánh trực tiếp độ lớn delta của sóng có `~` với sóng dữ liệu thật.
- **Tín hiệu có thể đổi khi tick tải xong.** Chỉ xảy ra khi chọn `Exchange data + ticks`: khi lịch sử Footprint về tới, delta chuyển từ ước lượng sang thật nên các tín hiệu phụ thuộc delta (Imbalance `BI` xanh/đỏ, `NS`/`ND`, `SP`/`UT`, `#`, sàn/trần) có thể thay đổi. Đây là nâng cấp dữ liệu, không phải repaint theo nến mới.
- **`Average delta` không phải CVD.** Chế độ `Average delta` trong `Order flow pane` là trung bình động đơn giản của delta `N` nến gần nhất, không phải đường delta cộng dồn liên tục (Cumulative Volume Delta).
- **Phiên ATO/ATC của cổ phiếu Việt Nam.** Khớp lệnh định kỳ đầu phiên và cuối phiên tạo ra những nến volume lớn nhưng không có phía chủ động thật. Trên khung intraday, nến ATO/ATC có thể làm volume và delta của sóng bị lệch; đừng đọc tín hiệu quanh hai phiên này như tín hiệu liên tục.
- **Tín hiệu đến trễ theo thiết kế.** Sóng chỉ được xác nhận khi giá đã quay đầu đủ mức đảo chiều. `Reversal × ATR` / `Reversal %` càng lớn, tín hiệu càng muộn nhưng càng ít nhiễu.
- **Sóng cuối, đoạn đuôi và hộp cuối thay đổi được.** Đường sóng nét đứt, nhãn của nó, đoạn đuôi mờ trên `Wave / box histogram` và hộp cuối của `Direction boxes` cập nhật theo giá mới; các sóng/hộp đã xác nhận thì cố định.
- **Cần volume đáng tin.** Với mã có volume bằng 0 hoặc dữ liệu volume không đầy đủ, nhãn volume/delta, `Order flow pane` và các cột liên quan volume trên `Wave / box histogram` đều bị ẩn hoặc mất ý nghĩa (chỉ còn `Length` và `Candles`).
- **Các ngưỡng là diễn giải của pnfTrading.** Các con số như 0,5 ATR, 1,5 lần volume trung bình, 5% delta, 10 sóng lookback hay công thức `Pace` là ngưỡng/thiết kế của chỉ báo, không phải chuẩn mực công bố của một tổ chức nào.
- **Không có tín hiệu nào là bảo đảm.** Một cụm `×3` vẫn có thể thất bại; một `SP` vẫn có thể bị phá. Luôn dùng dừng lỗ và khối lượng đã tính trước.

_Bài viết phục vụ mục đích giáo dục, không phải khuyến nghị đầu tư. Các tín hiệu mô tả cấu trúc giá đã diễn ra và không bảo đảm kết quả tương lai._

---

## 8. Xem thêm

- **Chuỗi 6 bài thực hành Wyckoff Wave Signals:**
  1. [Bài 1: Đọc thị trường bằng sóng — ba quy luật Wyckoff](/guide/indicators/wyckoff-wave-01-doc-thi-truong-bang-song/)
  2. [Bài 2: Delta, mất cân bằng và cạn lực (`BI`, `NS`, `ND` và hai pane)](/guide/indicators/wyckoff-wave-02-delta-mat-can-bang-va-can-luc/)
  3. [Bài 3: Tín hiệu `#` và `PB` — chọn bối cảnh và đặt điểm vô hiệu](/guide/indicators/wyckoff-wave-03-tin-hieu-stooges-va-pullback/)
  4. [Bài 4: `SP`, `UT`, `CB` và sàn, trần (`2F`, `2C`, `LC`, `HF`)](/guide/indicators/wyckoff-wave-04-spring-upthrust-cb-va-san-tran/)
  5. [Bài 5: Hai cách vào lệnh — mất cân bằng và theo đà](/guide/indicators/wyckoff-wave-05-hai-cach-vao-lenh-va-bo-loc/)
  6. [Bài 6: Thực chiến cổ phiếu Việt Nam, crypto và kết hợp Point & Figure](/guide/indicators/wyckoff-wave-06-thuc-chien-vn-crypto-va-pnf/)
- [Chỉ báo](/guide/charts/indicators/) — tổng quan toàn bộ tab `Indicators`, nhóm `Order flow` và các pane dưới biểu đồ.
- [Hướng dẫn sử dụng biểu đồ Point & Figure](/guide/point-and-figure/point-and-figure-chart-guide/) — cách đọc cấu trúc giá theo cột X/O, một góc nhìn bổ sung cho sóng Weis.
- [Hướng dẫn sử dụng biểu đồ TPO (Market Profile)](/guide/indicators/tpo-market-profile-guide/) — đọc vùng giá trị và đấu giá theo thời gian, hữu ích khi kết hợp với sàn/trần.
- [Biểu đồ Footprint](/guide/indicators/footprint/) — dữ liệu khớp lệnh theo mức giá bid/ask.
