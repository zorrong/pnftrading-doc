---
title: "Bài 5: Hai cách vào lệnh — mất cân bằng và theo đà"
description: "Áp dụng hai quy trình vào lệnh từng bước (mất cân bằng và theo đà), hiểu chính xác 4 chế độ Signal filter (Smart, Trend following, Countertrend) và cài đặt xuất phát cho cổ phiếu VN 1D, crypto 4h và intraday."
date: 2027-01-01
lastUpdated: 2027-01-01
sidebar:
  order: 27
  label: "Wyckoff Wave · 5. Hai cách vào lệnh & bộ lọc"
---

Sau khi đọc xong bài này, bạn sẽ có **hai quy trình vào lệnh từng bước** (mất cân bằng và theo đà), biết chọn đúng **bộ lọc tín hiệu** theo phong cách giao dịch và nắm **bộ cài đặt xuất phát** cho ba bối cảnh phổ biến trên pnfTrading.

> Chi tiết từng tuỳ chọn nằm ở [Hướng dẫn sử dụng Wyckoff Wave Signals](/indicators/wyckoff-wave-signals-guide/); bài này chỉ nêu những thông số cốt lõi cần chỉnh.

---

## 1. Cách 1: Vào lệnh theo mất cân bằng (chờ phe ngược cạn lực)

Phù hợp khi muốn vào lệnh sau nhịp chỉnh hoặc tại vùng đảo chiều có nền tảng rõ ràng:

1. **Xác nhận phe mạnh:** sóng đẩy trước đó dài và volume nổi trội; trên nguồn có delta tốt, `Waves · Delta` và `Average delta (20)` nghiêng rõ về cùng phía. Có sàn đỡ (mua) hoặc trần chặn (bán) càng thuận lợi.
2. **Xác nhận phe ngược cạn lực:** nhịp hồi ngắn lại, volume một phía giảm dần (có thể bật thêm `No Supply / No Demand (NS, ND)`).
3. **Chờ tín hiệu đồng ý:** ưu tiên **`#`/`[#]`**, **`PB`/`[PB]`**, **`SP`/`UT`** hoặc cụm **`×2`/`×3`** thuận phía phe mạnh. Đặt điểm vô hiệu ngoài cực trị sóng tạo tín hiệu.

### Ví dụ Cách 1 — `ETHUSDT` khung `4h` với bộ lọc `Smart`

- **Mã:** `ETHUSDT` · **Sàn:** `BINANCE` · **Khung:** `4h` (`3M`) · **Khoảng ngày:** `05/12/2026 – 01/01/2027`.
- **Thiết lập:** `Reversal × ATR = 1`, `Signal filter = Smart`, bật `NS/ND`, `Waves · Delta`, `Average delta (20)`.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-05-eth-4h-smart.webp"
  alt="ETHUSDT BINANCE khung 4h từ 05/12/2026 đến 01/01/2027 dùng bộ lọc Smart với delta thật (không có dấu ~), bật NS/ND, Waves · Delta và Average delta (20), nổi bật cụm mua SP·NS×2 ngày 21-22/12 cùng PB và [NS]"
  width="1440"
  height="900"
  loading="lazy"
/>

- **Phe mua áp đảo (`16–19/12`):** hai sóng tăng `442.3K` (`+20.3K`) và `538.3K` (`+9.0K`) kéo giá từ `1.310` lên gần `1.585`, đưa `Average delta (20)` sang vùng xanh rõ rệt.
- **Chỉnh và quét đáy (`20–22/12`):** sóng giảm về quanh `1.450` (`~371K`, phần thập phân bị badge che; **delta thật `-24.4K`**) làm `Average delta (20)` chuyển sang đỏ ngắn hạn dưới `0`. Sau nhịp bật yếu (`[#·ND×2]` mờ gạch ngang), cụm mua **`SP·NS×2`** xuất hiện đúng đáy nhịp quét — điểm vô hiệu ngay dưới `~1.450`.
- **Tiếp diễn (`22–31/12`):** giá vượt lại `1.585` (`337.0K` / `+14.3K`, `388.8K` / `+10.1K`), rồi nhịp chỉnh cuối tháng 12 tạo **`PB` xanh** (`29/12`) và **`[NS]` xanh** (`30/12`, ngay trước sóng đẩy `223.2K` / `+13.4K`) trước khi lên sát `1.650`.

---

## 2. Cách 2: Vào lệnh theo đà (hộp/sóng lớn + `Pace` tăng tốc)

Hợp với khung trong ngày (`15m`, `5m`) trên crypto thanh khoản cao khi giá thoát vùng cân bằng:

1. **Sóng hoặc hộp hướng lớn một chiều:** bật `Direction boxes` và `Wave / box histogram` (`Boxes · Delta` hoặc `Waves · Delta`), tìm hộp/sóng cao, rộng, nghiêng hẳn một phía.
2. **Xác nhận gia tốc bằng `Pace`:** bật `Order flow pane` → `Pace` (mặc định `50` nến). Cột vượt rõ lên trên đường nét đứt **`1.0x`** cùng hướng hộp/sóng cho thấy nỗ lực đang tăng tốc *(lưu ý: `Pace` là công thức riêng của pnfTrading đo `volume ÷ True Range` so với trung vị các nến trước, không phải tốc độ khớp lệnh trên sàn; cột quá cực đoan ở cuối nhịp dài có thể là cao trào)*.
3. **Tín hiệu đồng ý:** `#`, `PB` hoặc `SP`/`UT` đồng hướng ngay đầu nhịp chạy *(điểm cộng nếu trước đó thấy bên ngược cạn lực)*.

### Ví dụ Cách 2 — `BTCUSDT` khung `15m` với `Direction boxes`, `Boxes · Delta` và `Pace (50)`

- **Mã:** `BTCUSDT` · **Sàn:** `BINANCE` · **Khung:** `15m` (`1M`) · **Khoảng ngày:** `30/12/2026 – 01/01/2027`.
- **Thiết lập:** `Reversal × ATR = 1`, `Direction boxes`, `Boxes · Delta`, `Pace (50)`.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-05-btc-15m-momentum-pace.webp"
  alt="BTCUSDT BINANCE khung 15m ngày 30/12/2026 đến 01/01/2027 với delta thật, bật Direction boxes, Boxes · Delta và Pace (50) minh họa nhịp tăng từ 2F và #·PB·BI×3 cùng nhịp giảm sau UT, 2C, BI đỏ và [PB]"
  width="1440"
  height="900"
  loading="lazy"
/>

- **Nhịp tăng (`31/12`, nửa trái):** sau sàn kép **`2F`** và cụm **`#·PB·BI×3`** (`+32` / `478`), chuỗi hộp xanh cao, đứng thẳng bứt lên `~51.700` (`3.2K` / `+1.1K`) kèm `Boxes · Delta` xanh lớn (tới `768`) và `Pace (50)` vượt rõ đường `1.0x`.
- **Nhịp giảm (`31/12`, nửa phải):** sau **`UT`**, **`2C`**, **`BI` đỏ** và **`[PB]` đỏ** trên đỉnh, hộp đỏ lớn phá xuyên đường sàn `~50.700` kèm `Boxes · Delta` đỏ sâu (`-591`) và `Pace (50)` đỏ trên `1.0x`, kéo giá rơi về `49.000` (`-662` / `5.4K`).

---

## 3. Bốn chế độ `Signal filter` đúng theo code pnfTrading

Bộ lọc dùng **EMA 200** (giá đóng cửa trên EMA 200 = tăng, dưới = giảm) và **ADX 14** ngưỡng **`25`**. Khi chart chưa đủ `200` nến, tín hiệu không bị lọc.

| Chế độ | Tín hiệu được giữ lại trên pnfTrading | Khi nào dùng |
| --- | --- | --- |
| **`None`** | Giữ tất cả | Học cách đọc hoặc tự đánh giá cả hai chiều |
| **`Smart`** | Thuận EMA 200, **cộng mọi tín hiệu khi `ADX 14 ≤ 25`** (chỉ loại ngược EMA khi `ADX 14 > 25`) | Dùng hằng ngày, cân bằng số lượng và chất lượng |
| **`Trend following`** | Chỉ giữ tín hiệu **thuận EMA 200** | Đánh theo xu hướng chính, săn nhịp hồi (`[#]`, `[PB]`) |
| **`Countertrend`** | Chỉ giữ tín hiệu **ngược EMA 200 và `ADX 14 ≤ 25`** | Bắt đảo chiều khi xu hướng đã yếu hoặc đi ngang |

---

## 4. Cài đặt gợi ý để bắt đầu (3 bối cảnh)

> Các mức dưới đây chỉ là **điểm xuất phát để làm quen, không phải kết quả backtest**. Tra nghĩa từng ô tại [Hướng dẫn sử dụng Wyckoff Wave Signals](/indicators/wyckoff-wave-signals-guide/).

| Bối cảnh | Dựng sóng & `Effort` | `Delta source` | Tín hiệu phụ | Pane gợi ý | Bộ lọc |
| --- | --- | --- | --- | --- | --- |
| **Cổ phiếu VN `1D`** | `ATR reversal`, `Reversal × ATR` **`1.5`–`2`** (hoặc `Reversal %` `3`–`5%`); `Effort`: `Total volume` | `Exchange data (default)` *(có `~`, ưu tiên volume & độ dài)* | Tắt `NS/ND`, có thể bật `CB` | `Waves · Volume` | `Smart` hoặc `Trend following` |
| **Crypto `4h`** | `ATR reversal`, `Reversal × ATR` **`1`** (hoặc `Gann swing` `2` nến) | `Exchange data (default)` | Bật `BI`; tuỳ chọn `NS/ND` | `Waves · Delta` + `Average delta (20)` | `Smart` |
| **Crypto intraday (`15m`/`5m`)** | `ATR reversal`, `Reversal × ATR` **`1`** + bật `Direction boxes` | `Exchange data (default)` *(hoặc `+ ticks` nếu sàn hỗ trợ)* | Bật `BI`; tuỳ chọn `NS/ND` | `Boxes · Delta` + `Pace (50)` (hoặc `Average buy / sell 5`) | `Smart` hoặc `None` |

---

## 5. Lỗi hay gặp

- **Chỉnh đi chỉnh lại `Reversal × ATR` để ép ra nhãn đúng ý:** nên chọn một ngưỡng hợp khung rồi giữ ổn định qua nhiều tuần để quen nhịp.
- **Đánh theo đà giữa vùng đi ngang hẹp:** hộp nhỏ xen kẽ xanh/đỏ và `Pace` giật cục trong biên hẹp dễ gây cắt lỗ liên tiếp.
- **Bật quá nhiều lớp chỉ báo cùng lúc:** chỉ giữ đúng 1–2 lớp phục vụ cho cách đánh đang dùng.
- **Quên hiệu ứng tải tick:** khi chọn `Exchange data + ticks`, chờ dữ liệu lịch sử tải xong vì tín hiệu có thể cập nhật nhẹ khi delta chuyển từ ước lượng sang thật.

---

## 6. Tóm tắt nhanh

- **Cách 1 (Mất cân bằng):** phe mạnh rõ → phe ngược cạn lực → tín hiệu `#`, `PB`, `SP`/`UT` đồng thuận.
- **Cách 2 (Theo đà):** sóng/hộp hướng lớn → `Pace` vượt `1.0x` cùng chiều → tín hiệu đồng thuận.
- **`Smart`** chỉ chặn lệnh ngược EMA 200 khi `ADX 14 > 25`; **`Countertrend`** chỉ mở lệnh ngược khi `ADX 14 ≤ 25`.
- Bộ cài đặt gợi ý là điểm bắt đầu để làm quen, không phải kết quả backtest.

---

**Tiếp theo trong chuỗi bài:**

- Bài trước: [Bài 4: `SP`, `UT`, `CB` và sàn, trần (`2F`, `2C`, `LC`, `HF`)](/indicators/wyckoff-wave-04-spring-upthrust-floors-ceilings/)
- Bài sau: [Bài 6: Thực chiến cổ phiếu Việt Nam, crypto và kết hợp Point & Figure](/indicators/wyckoff-wave-06-vietnam-stocks-crypto-and-pnf/)
- Tra cứu cài đặt: [Hướng dẫn sử dụng Wyckoff Wave Signals](/indicators/wyckoff-wave-signals-guide/)
