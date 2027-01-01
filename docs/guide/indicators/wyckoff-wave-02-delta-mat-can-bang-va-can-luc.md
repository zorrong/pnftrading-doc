---
title: "Bài 2: Delta, mất cân bằng và cạn lực (BI, NS, ND và hai pane)"
description: "Cách đọc delta thật và delta ước lượng (~), nhận diện Buy/Sell Imbalance (badge BI xanh/đỏ), No Supply/No Demand (NS/ND) và hai pane Wave / box histogram, Order flow pane trên pnfTrading."
date: 2027-01-01
lastUpdated: 2027-01-01
sidebar:
  order: 24
  label: "Wyckoff Wave · 2. Delta, BI, NS/ND & pane"
---

Sau khi đọc xong bài này, bạn sẽ biết cách **nhận ra phe nào đang áp đảo, phe nào đã cạn lực** qua delta sóng, tín hiệu mất cân bằng (`BI` xanh/đỏ), `NS`/`ND` và hai pane dòng tiền — đồng thời biết **khi nào không nên tin hoàn toàn vào delta**.

> Tra cứu chi tiết mọi công tắc cài đặt tại [Hướng dẫn sử dụng Wyckoff Wave Signals](/indicators/wyckoff-wave-signals-guide/).

---

## 1. Dấu `~`: khi nào nên thận trọng với delta?

**Delta** bằng `Buy volume − Sell volume` (dương nghiêng về mua chủ động, âm nghiêng về bán chủ động). Bộ tính dòng tiền (`BarFlow`) trên pnfTrading lấy dữ liệu theo thứ tự: (1) `takerBuyVolume` sàn báo trên nến, (2) tick Footprint thật nếu bạn chọn `Exchange data + ticks` và tick phủ `≥ 90%` volume nến, (3) nếu thiếu hai nguồn trên thì **ước lượng từ thân và râu nến**.

Khi dưới **80%** khối lượng của sóng hoặc đoạn trên pane là dữ liệu thật, pnfTrading gắn tiền tố **`~`** trước con số delta. Gặp dấu `~`, chỉ đọc delta như **gợi ý tham khảo**, ưu tiên lại tổng volume và độ dài sóng — và không so trực tiếp độ lớn delta có `~` với dữ liệu thật.

---

## 2. Mất cân bằng (`BI` xanh / đỏ) và cạn lực (`NS` / `ND`)

### Buy Imbalance và Sell Imbalance

Mất cân bằng xuất hiện khi giá đi một hướng nhưng dòng tiền nghiêng ngược lại:

- **Buy Imbalance:** sóng **giảm** nhưng `delta % ≥ +5%` → gợi ý lực mua đang đỡ giá trong nhịp giảm (badge **`BI` xanh** dưới đáy nến).
- **Sell Imbalance:** sóng **tăng** nhưng `delta % ≤ −5%` → lực bán lấn át trong nhịp tăng.

*(Ngưỡng `5%` là lựa chọn thiết kế của pnfTrading để lọc nhiễu.)*

> **Lưu ý hiển thị trên chart pnfTrading:** dù cài đặt ghi `Buy / Sell Imbalance (BI, SI)`, trên biểu đồ hiện tại **cả hai đều in chữ `BI`** (không in chữ `SI`). Phân biệt bằng màu và vị trí: **`BI` xanh dưới đáy nến** là mua; **`BI` đỏ trên đỉnh nến** là bán (kể cả khi gộp trong cụm `×2`/`×3`).

### No Supply (`NS`) và No Demand (`ND`)

- **`NS` (cạn cung, mua):** sóng giảm có khối lượng bán một phía `≤ 0,5 lần` trung bình **5 sóng giảm gần nhất**.
- **`ND` (cạn cầu, bán):** sóng tăng có khối lượng mua một phía `≤ 0,5 lần` trung bình **5 sóng tăng gần nhất**.

*(Tỷ lệ `0,5×` và cửa sổ `5 sóng` là ngưỡng do pnfTrading chọn.)*

**Cách bật:** `NS`/`ND` **mặc định tắt** vì nhạy với sai số delta ước lượng. Để bật: mở `Chart Settings` → tab `Indicators` → `Wyckoff Wave Signals` → bật **`No Supply / No Demand (NS, ND)`**. Lưu ý rằng `NS` chỉ báo phe bán đang vắng mặt, chưa đủ làm giá tăng nếu phe mua không vào cuộc.

---

## 3. Đọc hai pane dưới biểu đồ đúng theo cách pnfTrading tính

Bật hai pane trong `Chart Settings` → tab `Indicators` (`Wave / box histogram` và `Order flow pane`, tối đa 2 pane trên dải volume):

- **`Wave / box histogram` (`Waves · Delta`):** vẽ delta của từng sóng thành từng khối cột. **Cột vàng cam** báo delta ngược hướng sóng (nhìn ra mất cân bằng ngay lập tức). Vì pnfTrading **không có pane Cumulative Volume Delta (CVD)**, bạn đọc phân kỳ mua/bán bằng cách so chiều cao cột `Waves · Delta` qua các đỉnh/đáy sóng liên tiếp.
- **`Order flow pane`:** có 3 chế độ tính trực tiếp từ `BarFlow`:
  - **`Average delta` (mặc định `20` nến):** là **trung bình động đơn giản (SMA)** của delta từng nến, **không phải CVD**. Dùng như cách thay thế để xem cán cân gần đây đang xanh hay đỏ và có yếu dần khi giá lập cực trị mới không.
  - **`Average buy / sell` (mặc định `5` nến):** hai đường SMA mua (xanh) và bán (đỏ). Hai đường tách rộng là một phe lấn át; một đường xẹp thấp gợi ý cạn lực; cắt nhau báo đổi phe ngắn hạn.
  - **`Pace` (mặc định so `50` nến trước):** công thức riêng của pnfTrading đo `volume ÷ True Range` so với trung vị các nến trước (đường nét đứt **`1.0x`** là mức bình thường) — **không phải tốc độ khớp lệnh trên sàn**.

---

## 4. Ví dụ thực tế trên crypto

### Ví dụ A — `BTCUSDT` khung `5m`: `BI`, `NS`/`ND`, cột vàng cam và `Average delta (20)`

- **Mã:** `BTCUSDT` · **Sàn:** `BINANCE` · **Khung:** `5m` (`3M`) · **Khoảng ngày:** `31/12/2026 – 01/01/2027`.
- **Thiết lập:** `Reversal × ATR = 1`, bật `NS/ND`, `Waves · Delta`, `Average delta (20)`.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-02-btc-5m-delta-nsnd.webp"
  alt="BTCUSDT BINANCE khung 5m ngày 31/12/2026 đến 01/01/2027 với delta thật (không có dấu ~), cụm #·PB·BI·NS×4, #·BI·NS×3, ND, #·ND×2, cột vàng cam trên Waves · Delta và Average delta (20)"
  width="1440"
  height="900"
  loading="lazy"
/>

- **Đáy quanh `49.000–49.300`:** sau sóng giảm `-602` (`2.3K`), nhịp kiểm tra đáy xuất hiện **`#·PB·BI·NS×4`** (`+74` / `397`, cột `Waves · Delta` vàng cam) và **`#·BI·NS×3`**. `Average delta (20)` chuyển hẳn từ đỏ sang xanh, đẩy giá qua `49.400` lên `49.700` (`303` / `+61`).
- **Đỉnh `49.600–49.700`:** nhịp tăng yếu sau đỉnh in **`ND`** đỏ; cú bật tiếp theo (`164` / `+15`) kèm **`#·ND×2`** rồi rơi xuống `-112` (`420`).
- **Nửa phải:** sóng giảm `479` có delta dương **`+121`** (dải cột vàng cam rõ rệt) đưa `Average delta (20)` xanh trở lại; tiếp theo là **`#·PB·NS×3`** (sau sóng giảm `-37` / `167`), **`#·ND×2`** (`25` / `+13`) và sóng giảm `187` (`+11`) gắn **`[BI]` xanh** ở mép phải.
- Dữ liệu Binance lấy trực tiếp `takerBuyVolume` nên **không còn dấu `~`** ở mọi nhãn sóng lẫn hai pane.

### Ví dụ B — `BTCUSDT` khung `15m`: đọc hai đường `Average buy / sell (5)`

- **Mã:** `BTCUSDT` · **Sàn:** `BINANCE` · **Khung:** `15m` (`1M`) · **Khoảng ngày:** `30/12/2026 – 01/01/2027`.
- **Thiết lập:** `Reversal × ATR = 1`, bật `NS/ND`, `Waves · Delta` và `Average buy / sell (5)`.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-02-btc-15m-buysell.webp"
  alt="BTCUSDT BINANCE khung 15m ngày 30/12/2026 đến 01/01/2027 với delta thật, sàn kép 2F, trần kép 2C, pane Average buy / sell (5), Waves · Delta và các nhãn UT·ND×2, BI·ND×2, [PB·ND×2]"
  width="1440"
  height="900"
  loading="lazy"
/>

- Từ sàn kép **`2F`** và cụm **`#·PB·BI·NS×4`** (`+32` / `478`), **đường mua xanh tách hẳn trên đường bán đỏ**, sóng đẩy lên `~51.700` đạt volume `3.2K` và delta thật **`+1.1K`**.
- Trên vùng đi ngang `~50.700–51.400`, hai đường **xẹp sát nhau** cùng **`UT·ND×2`**, trần kép **`2C`**, **`BI·ND×2`** (Sell Imbalance, in badge **`BI` đỏ**) và **`[PB·ND×2]`**. Khi **đường bán đỏ vượt hẳn đường xanh**, cột `Waves · Delta` đỏ sâu **`-662`** (`5.4K`) và giá rơi thẳng về `49.000`.

---

## 5. Lỗi hay gặp

- **Nhầm `Average delta` là CVD:** `Average delta` là trung bình trượt nên sẽ tự về quanh `0` khi thị trường đi ngang.
- **Tin tuyệt đối `BI` và `NS`/`ND` khi có dấu `~`:** đặc biệt trên cổ phiếu VN, nến rút râu dài có thể làm delta ước lượng đổi dấu; hãy đối chiếu lại với độ dài sóng và tổng volume.
- **Vào lệnh chỉ vì một chữ `NS` hay `ND` đơn lẻ:** cạn cung giữa xu hướng giảm mạnh không bảo đảm giá đảo chiều; cần thêm xác nhận từ phe đối diện.
- **Tìm nhãn `SI` trên biểu đồ:** nhớ rằng Sell Imbalance in chữ **`BI` màu đỏ** phía trên đỉnh nến.

---

## 6. Tóm tắt nhanh

- Dấu **`~`** nghĩa là dưới 80% khối lượng là dữ liệu thật — hạ trọng số các tín hiệu delta khi thấy dấu này.
- **`BI` xanh** (dưới nến) = mua trong sóng giảm; **`BI` đỏ** (trên nến) = bán trong sóng tăng (ngưỡng 5% do pnfTrading chọn).
- **`NS`/`ND`** mặc định tắt; bật trong tab `Indicators` khi muốn lọc sóng cạn lực (`≤ 0,5×` TB 5 sóng).
- Dùng **`Waves · Delta`** (cột vàng cam) cùng **`Average delta`** (SMA) hoặc **`Average buy / sell`** để đọc phe nào đang kiểm soát.

---

**Tiếp theo trong chuỗi bài:**

- Bài trước: [Bài 1: Đọc thị trường bằng sóng — ba quy luật Wyckoff](/indicators/wyckoff-wave-01-doc-thi-truong-bang-song/)
- Bài sau: [Bài 3: Tín hiệu `#` và `PB` — chọn bối cảnh và đặt điểm vô hiệu](/indicators/wyckoff-wave-03-tin-hieu-stooges-va-pullback/)
- Tra cứu cài đặt: [Hướng dẫn sử dụng Wyckoff Wave Signals](/indicators/wyckoff-wave-signals-guide/)
