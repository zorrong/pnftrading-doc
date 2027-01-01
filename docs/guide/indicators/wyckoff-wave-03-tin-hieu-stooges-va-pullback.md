---
title: "Bài 3: Tín hiệu # và PB — chọn bối cảnh và đặt điểm vô hiệu"
description: "Cách dùng Three Stooges (# / [#]) và Effort/Result Pullback (PB / [PB]): 3 chế độ Effort, đọc tín hiệu thuận cấu trúc, cụm ×2/×3 và quy tắc vô hiệu bằng nhãn gạch ngang trên pnfTrading."
date: 2027-01-01
lastUpdated: 2027-01-01
sidebar:
  order: 25
  label: "Wyckoff Wave · 3. Tín hiệu # và PB"
---

Sau khi đọc xong bài này, bạn sẽ biết cách **chọn đúng bối cảnh hành động với `#` và `PB`**, phân biệt tín hiệu thuận cấu trúc (`[#]`, `[PB]`) với tín hiệu ngược chiều, và **đặt điểm vô hiệu** dứt khoát ngay trước khi vào lệnh.

> Tra cứu đầy đủ các tuỳ chọn cài đặt tại [Hướng dẫn sử dụng Wyckoff Wave Signals](/indicators/wyckoff-wave-signals-guide/).

---

## 1. Tín hiệu `#` (Three Stooges): ba sóng cùng chiều yếu dần

Khi một phe cố đẩy giá **ba sóng cùng chiều liên tiếp** mà nỗ lực giảm dần từng sóng (`sóng 1 > sóng 2 > sóng 3`), lực của phe đó đang hụt hơi:

- Ba sóng giảm yếu dần → **`#` xanh** dưới nến xác nhận (xem xét mua).
- Ba sóng tăng yếu dần → **`#` đỏ** trên nến xác nhận (xem xét bán).

### Ba lựa chọn `Effort` trên pnfTrading

- **`Side volume (default)`:** so riêng volume mua (sóng tăng) hoặc volume bán (sóng giảm) — mặc định cân bằng.
- **`Total volume`:** so tổng khối lượng sóng — phù hợp với cổ phiếu VN khung `1D` (có dấu `~`) vì không phụ thuộc phép ước lượng mua/bán.
- **`Net delta`:** so delta ròng theo chiều sóng (`+delta` lên, `−delta` xuống) — phát huy rõ nhất trên nguồn có delta thật.

Khi hai đỉnh và hai đáy gần nhất đồng thuận với chiều tín hiệu (HH/HL cho mua, LH/LL cho bán), pnfTrading thêm **ngoặc vuông** thành **`[#]`**. **`#` không ngoặc** thường xuất hiện lúc mới bắt đầu đảo chiều nên cần thận trọng hơn; **`[#]`** đi thuận cấu trúc nên đáng tin hơn.

---

## 2. Tín hiệu `PB` (Effort / Result Pullback): sóng hồi bị hấp thụ

`PB` dò trực tiếp nhịp hồi tốn nhiều lực nhưng đi ít giá. Theo cài đặt của pnfTrading, một sóng hồi được gắn `PB` khi đủ 4 điều kiện:

1. **Ngắn hơn** sóng cùng chiều ngay trước đó.
2. Tỷ lệ **`E/R` (`volume ÷ độ dài`) lớn hơn** sóng cùng chiều trước (mặc định `> 1×`, ngưỡng pnfTrading chọn).
3. **Không tạo cực trị mới** (đáy sau cao hơn đáy trước cho mua; đỉnh sau thấp hơn cho bán).
4. Nến xác nhận **đóng cửa vượt trở lại** điểm kết thúc sóng cùng chiều trước đó.

Tương tự `#`, bản thuận cấu trúc hiển thị **`[PB]`**. Bối cảnh đẹp nhất cho `PB` / `[PB]` là **thuận xu hướng lớn**, đặc biệt khi sóng hồi vừa chạm vùng sàn (cho lệnh mua) hoặc đường trần (cho lệnh bán).

---

## 3. Cụm hợp lưu `×2`, `×3` và quy tắc vô hiệu (nhãn gạch ngang)

Khi nhiều tín hiệu cùng phía trùng trên **một con sóng**, pnfTrading gộp thành một nhãn (ví dụ `#·PB×2`, `[#·PB·BI×3]`) — bọc ngoặc vuông nếu ít nhất một thành phần thuận cấu trúc. Cụm hợp lưu tăng thêm bằng chứng, **nhưng không bảo đảm lệnh thắng**.

**Điểm vô hiệu (và gợi ý dừng lỗ):**

- Tín hiệu mua bị vô hiệu khi có nến sau đó **đóng cửa dưới đáy con sóng tạo tín hiệu**.
- Tín hiệu bán bị vô hiệu khi có nến sau đó **đóng cửa trên đỉnh con sóng tạo tín hiệu**.

Khi kịch bản bị phá, pnfTrading chuyển nhãn thành **mờ và gạch ngang** (khi bật `Failed signals`). Theo tư duy Wyckoff, một tín hiệu bán bị đóng cửa vượt đỉnh phá vỡ không chỉ là "tín hiệu hỏng" mà còn cho thấy bên mua đã thắng thế ngay vùng đó.

> Vì nhãn chỉ xuất hiện tại **nến xác nhận** (khi giá đã quay đầu đủ ngưỡng), hãy đo khoảng cách từ giá hiện tại tới cực trị sóng trước khi vào lệnh để chắc chắn mức dừng lỗ không quá xa.

---

## 4. Ví dụ thực tế (cả tín hiệu đạt và tín hiệu thất bại)

### Ví dụ A — `BTCUSDT` khung `4h`: từ `#` đáy sang `[#]` thuận xu hướng và các nhãn thất bại

- **Mã:** `BTCUSDT` · **Sàn:** `BINANCE` · **Khung:** `4h` (`3M`) · **Khoảng ngày:** `05/12/2026 – 01/01/2027`.
- **Thiết lập:** `Reversal × ATR = 1`, bật `Failed signals` và `Waves · Delta`.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-03-btc-4h-stooges-pb.webp"
  alt="BTCUSDT BINANCE khung 4h từ 05/12/2026 đến 01/01/2027 với delta thật (không có dấu ~), tín hiệu # và [#] mua thành công ở vùng 42.500-44.000, PB mua ngày 30/12 và các nhãn [#·PB×2], [#], [PB·BI×2] thất bại bị gạch ngang"
  width="1440"
  height="900"
  loading="lazy"
/>

- **Tín hiệu bán thất bại (`[PB·BI×2]` đỉnh `13/12`, `[PB]` ngày `15/12`):** mờ và gạch ngang khi giá đóng cửa vượt đỉnh sóng tạo tín hiệu.
- **`#` đáy → `[#]` thuận xu hướng:** ngày `16–17/12`, sóng giảm về `42.500–43.000` có volume `40.6K` (nhỏ hơn sóng `51.9K` ngày `15/12`) và **delta thật `+1.3K`** (chuỗi cột vàng cam rõ rệt trên `Waves · Delta`), ra nhãn **`#` xanh**. Sau nhịp tăng `28.6K` (`+4.4K`), cú chỉnh ngày `18–19/12` giữ đáy cao hơn quanh `44.000` tạo **`[#]` xanh** thuận cấu trúc.
- **Cụm mua thất bại (`[#·PB×2]` ngày `20/12`):** dù có ngoặc vuông `×2` (`+149` / `16.9K`), giá vẫn đóng cửa dưới đáy sóng quanh `45.500` ngày `21–22/12` (`-1.7K` / `23.3K`) khiến nhãn mờ gạch ngang.
- **Nhịp tiếp diễn (`30/12`):** sau đợt tăng lên `31.2K` (`+698`) và `19.0K` (`+781`), sóng chỉnh `-375` (`19.4K`) tạo **`PB` xanh** trước cú đẩy lên gần `51.800`.

### Ví dụ B — `VCB` khung `1D`: `PB` bán dưới trần đỏ và các tín hiệu bắt đáy thất bại

- **Mã:** `VCB` · **Nguồn:** `VN` · **Khung:** `1D` (`1Y`) · **Khoảng ngày:** `04/06/2026 – 17/12/2026`.
- **Thiết lập:** `Reversal × ATR = 1.5`, bật `Floors / Ceilings` và `Failed signals`.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-03-vcb-1d-pb-failed.webp"
  alt="VCB khung 1D từ 04/06 đến 17/12/2026 với tín hiệu bán PB ngay dưới đường trần đỏ vùng 61.20, nối tiếp bằng [BI] đỏ, các nhãn mua SP và #·PB×2 thất bại bị gạch ngang cùng các nhãn bán [PB·BI×2] và [#·BI×2] mờ gạch ngang"
  width="1440"
  height="900"
  loading="lazy"
/>

- **Tín hiệu `PB` đúng bối cảnh (giữa tháng 9):** sóng tăng `45.8M` chạm sát đường trần đỏ quanh `61.20` nhưng không tạo đỉnh mới và delta ước lượng âm (`~ -934.4K`), tạo **`PB` đỏ** với điểm vô hiệu rất gọn ngay trên `61.20`.
- **Tiếp diễn giảm:** đầu tháng 10 xuất hiện thêm **`[BI]` đỏ** (Sell Imbalance, in chữ `BI`), trước khi giá rơi liên tiếp về `45.25`. Các nhãn bắt đáy xanh ngược chiều (`SP` cuối tháng 6; `SP` và `#·PB×2` cuối tháng 11–12) đều sớm bị gạch ngang. Ngoài ra trên ảnh còn có hai nhãn bán đỏ mờ bị gạch ngang là **`[PB·BI×2]`** ở đỉnh cuối tháng 6 và **`[#·BI×2]`** sát mép phải.

---

## 5. Lỗi hay gặp

- **Bắt `#` hoặc `PB` ngược xu hướng mạnh:** trong đà rơi dốc như `VCB` tháng 11–12, nhịp chững ngắn dễ tạo nhãn mua giả. Ưu tiên `[#]`, `[PB]` thuận cấu trúc hoặc dùng bộ lọc ở Bài 5.
- **Vào lệnh ngay sát vật cản:** mua `PB` ngay dưới trần đỏ hay bán `PB` ngay trên sàn xanh sẽ thu hẹp dư địa chạy giá.
- **Giữ lệnh sau khi nhãn đã bị gạch ngang:** khi giá đóng cửa vượt cực trị sóng, giả định ban đầu đã hết hiệu lực.
- **Không kiểm tra khoảng dừng lỗ:** nếu sóng tạo tín hiệu quá dài làm điểm dừng quá xa nến xác nhận, nên giảm khối lượng hoặc bỏ qua.

---

## 6. Tóm tắt nhanh

- **`#`** bắt 3 sóng cùng chiều có nỗ lực giảm dần; dùng `Total volume` nếu muốn tránh phụ thuộc delta `~`.
- **`PB`** bắt sóng hồi ngắn nhưng tốn nhiều lực trên mỗi đơn vị giá — hiệu quả nhất khi thuận xu hướng (`[PB]`).
- **Điểm vô hiệu** là giá đóng cửa vượt cực trị sóng tạo tín hiệu (nhãn mờ, gạch ngang).
- Luôn kiểm tra vị trí sàn/trần và tỷ lệ rủi ro trước khi hành động, kể cả với cụm `×2`/`×3`.

---

**Tiếp theo trong chuỗi bài:**

- Bài trước: [Bài 2: Delta, mất cân bằng và cạn lực (`BI`, `NS`, `ND` và hai pane)](/indicators/wyckoff-wave-02-delta-mat-can-bang-va-can-luc/)
- Bài sau: [Bài 4: `SP`, `UT`, `CB` và sàn, trần (`2F`, `2C`, `LC`, `HF`)](/indicators/wyckoff-wave-04-spring-upthrust-cb-va-san-tran/)
- Tra cứu cài đặt: [Hướng dẫn sử dụng Wyckoff Wave Signals](/indicators/wyckoff-wave-signals-guide/)
