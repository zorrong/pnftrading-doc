---
title: "Bài 4: SP, UT, CB và sàn, trần (2F, 2C, LC, HF)"
description: "Cách dùng Spring (SP), UpThrust (UT), Change of Behavior (CB) và hệ thống sàn/trần (2F, 2C, LC, HF) để phân biệt điểm đảo chiều thật với cú bẫy giá trên pnfTrading."
date: 2027-01-01
lastUpdated: 2027-01-01
sidebar:
  order: 26
  label: "Wyckoff Wave · 4. SP, UT, CB & sàn/trần"
---

Sau khi đọc xong bài này, bạn sẽ biết cách **phân biệt đảo chiều thật với cú bẫy quét thanh khoản (`SP`, `UT`)**, nhận ra sóng đổi hành vi (`CB`) và đọc vị trí giá bằng **sàn/trần** cùng bốn mẫu **`2F`, `2C`, `LC`, `HF`**.

> Xem danh sách đầy đủ từng công tắc cài đặt tại [Hướng dẫn sử dụng Wyckoff Wave Signals](/guide/indicators/wyckoff-wave-signals-guide/).

---

## 1. Spring (`SP`) và UpThrust (`UT`): bẫy giá ở biên

Tại biên vùng tích luỹ hoặc phân phối, giá hay chọc nhẹ qua đáy cũ hoặc đỉnh cũ rồi giật ngược lại:

- **`SP` (Spring — tín hiệu mua):** sóng giảm chọc nhẹ dưới đáy vùng **3 sóng liền trước** rồi bật lên.
- **`UT` (UpThrust — tín hiệu bán):** sóng tăng chọc nhẹ trên đỉnh vùng **3 sóng liền trước** rồi rơi lại.

Theo thiết kế của pnfTrading (mọi ngưỡng số dưới đây là lựa chọn của pnfTrading):

1. Độ xuyên thủng tối đa **`≤ 0,5 ATR`** — xuyên sâu hơn được coi là phá vỡ thật, không phải `SP`/`UT`.
2. **Volume một phía không tăng:** sóng `SP` có `sellVol` không vượt sóng giảm trước đó (cung cạn); sóng `UT` có `buyVol` không vượt sóng tăng trước đó (cầu yếu).

**Bối cảnh nên dùng:** ưu tiên `SP` tại vùng sàn/quá bán và `UT` tại vùng trần/quá mua khi lực bên kia đã suy yếu. Điểm vô hiệu là **giá đóng cửa vượt đáy sóng `SP` hoặc đỉnh sóng `UT`**.

---

## 2. Change of Behavior (`CB`): báo hiệu nhịp điệu đã đổi

Khi giá đang giảm với sóng giảm to và sóng hồi nhỏ, bỗng xuất hiện một **sóng tăng lớn bất thường** (hoặc ngược lại trong xu hướng tăng), đó là **Change of Behavior (`CB`)**. Trên pnfTrading, `CB` đánh dấu sóng ngược xu hướng cấu trúc trước đó có **khối lượng hoặc độ dài lớn nhất trong 10 sóng gần nhất** (ngưỡng 10 sóng do pnfTrading chọn).

**Cách bật `CB`:** tính năng này **mặc định tắt**. Vào `Chart Settings` → tab `Indicators` → `Wyckoff Wave Signals` → bật **`Change of Behavior (CB)`**.

Đừng vội vào lệnh ngược chiều ngay khi thấy `CB`: hãy xem `CB` là cảnh báo đổi nhịp, rồi chờ sóng hồi yếu (`PB` hoặc `#`) xác nhận hướng mới.

---

## 3. Sàn, trần và bốn mẫu `2F`, `2C`, `LC`, `HF`

**Sàn** (đường nét đứt xanh) và **trần** (đường nét đứt đỏ) ghi dấu những con sóng dồn lực rất lớn và lệch hẳn một phía: theo ngưỡng pnfTrading chọn, sóng phải có volume **`≥ 1,5 lần` trung bình 10 sóng trước** và lệch delta **`≥ 10%`** theo chiều sóng (`≤ −10%` cho sàn, `≥ +10%` cho trần). Đường xuất hiện **trễ 1 nến sau nến xác nhận** và tự dừng tại nến đầu tiên **đóng cửa xuyên qua**.

### Ba câu hỏi bắt buộc khi có sàn/trần mới

1. Đây là **đỉnh / đáy** (cao trào)?
2. Đây là vùng **hỗ trợ / kháng cự** cho nhịp kiểm tra lại?
3. Hay đây là điểm **phá vỡ (breakout / breakdown)**?

Nếu nhìn cấu trúc sóng xung quanh vẫn chưa trả lời được, hãy **chờ thêm sóng kế tiếp**.

### Bốn mẫu hình sàn/trần (nét vẽ đậm hơn)

- **`2F` / `2C` (sàn kép / trần kép):** hai sàn hoặc hai trần liên tiếp cách nhau **`≤ 0,25 ATR`** (ngưỡng pnfTrading chọn). Hai lần dồn lực ở cùng mức mà không đi xa hơn thường báo vùng đảo chiều.
- **`LC` (Lower Ceiling — trần thấp hơn):** trần sau thấp hơn trần trước, dù ở giữa giá từng vượt đỉnh cao hơn nhưng **không hút đủ lực mua lập trần** — đà tăng đang yếu dần.
- **`HF` (Higher Floor — sàn cao hơn):** ngược lại với `LC` — ở giữa giá từng tạo đáy thấp hơn nhưng không tạo sàn mới, rồi sàn sau cao hơn — cung đang suy yếu.

---

## 4. Ví dụ thực tế trên crypto và cổ phiếu Việt Nam

### Ví dụ A — `SOLUSDT` khung `4h`: chuỗi `CB` → `LC` → `2C` → `UT`

- **Mã:** `SOLUSDT` · **Sàn:** `BINANCE` · **Khung:** `4h` (`3M`) · **Khoảng ngày:** `09/12/2026 – 28/12/2026`.
- **Thiết lập:** `Reversal × ATR = 1`, bật `CB`, `Floors / Ceilings` và `Floor / Ceiling patterns`.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-04-sol-4h-levels-cb.webp"
  alt="SOLUSDT BINANCE khung 4h từ 09/12 đến 28/12/2026 hiển thị CB xanh ngày 17/12, LC quanh 60.50, trần kép 2C quanh 62.70 và UpThrust UT đỏ ngày 25/12"
  width="1440"
  height="900"
  loading="lazy"
/>

1. **`CB` xanh tại đáy (`17/12`):** sóng tăng `2.7M` (`~ +263.1K`) phá vỡ nhịp giảm trước đó, tạo tiền đề cho đợt tăng từ vùng `55` lên trên `60.50`.
2. **`LC` quanh `60.50` (`20/12`):** trần thấp hơn xuất hiện báo đà tăng chững lại, giá kéo râu lên gần `62.00` rồi hồi về vùng `56–57`.
3. **Trần kép `2C` + bẫy `UT` (`22–25/12`):** hai sóng tăng lớn (`3.2M` đạt đỉnh ngày `22/12` và `3.6M`) đều bị chặn quanh `62.70` tạo **`2C`**. Đến `25/12`, sóng tăng nhỏ hơn hẳn (`1.5M`) chọc nhẹ lên `~63.00` rồi rơi lại — gắn nhãn **`UT` đỏ** với điểm vô hiệu rõ ràng khi đóng cửa trên `~63.00`.

### Ví dụ B — `VNM` khung `1D`: sàn kép `2F`, `CB` thất bại và `CB` xác nhận

- **Mã:** `VNM` · **Nguồn:** `VN` · **Khung:** `1D` (`1Y`) · **Khoảng ngày:** `04/06/2026 – 17/12/2026`.
- **Thiết lập:** `Reversal × ATR = 1.5`, bật `CB`, `Floors / Ceilings`, `Failed signals`.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-04-vnm-1d-2f-cb.webp"
  alt="VNM khung 1D từ 04/06 đến 17/12/2026 với sàn kép 2F quanh 54.60, CB đỏ thất bại hồi tháng 8 và CB đỏ thành công ngày 17/09 kéo theo [#] và #·BI×2 bán"
  width="1440"
  height="900"
  loading="lazy"
/>

- **Sàn kép `2F` quanh `54.60`:** hai đường sàn nét đậm cho thấy lực bán lớn từng hai lần bị chặn ở `54.60`.
- **Hai số phận khác nhau của `CB` đỏ:** đầu tháng 8, nhãn **`CB` đỏ** bị mờ gạch ngang vì giá vẫn vượt đỉnh lên `60.00`. Ngược lại, sau nhịp rơi từ `60.00` xuống `2F` (`32.9M`), **`CB` đỏ** giữa tháng 9 đi kèm nhịp hồi yếu `13.0M`, kế tiếp **`[#]`** và **`#·BI×2`** bán, rồi giá **đóng cửa xuyên thủng `2F`** rơi về `49.00`.

---

## 5. Lỗi hay gặp

- **Vào lệnh ngay khi vừa thấy `CB`:** như `VNM` tháng 8, `CB` trong xu hướng mạnh vẫn dễ bị phá. Hãy coi `CB` là cảnh báo và chờ sóng hồi yếu xác nhận.
- **Đánh `SP`/`UT` chống lại cú phá vỡ mạnh:** khi nến đâm xuyên sàn/trần với thân dài và volume lớn, đừng cố bắt ngược.
- **Tưởng sàn/trần đã bị phá vẫn còn tác dụng đỡ:** đường sàn/trần dừng lại ở nến đầu tiên đóng cửa xuyên qua (như `2F` của `VNM` cuối tháng 9).
- **Quên kiểm tra vật cản đối diện:** mua `SP` ngay sát dưới trần kép `2C` khiến dư địa chạy giá rất chật.

---

## 6. Tóm tắt nhanh

- **`SP`/`UT`** tìm cú bẫy xuyên nhẹ (`≤ 0,5 ATR`) biên 3 sóng trước với volume một phía không tăng (ngưỡng pnfTrading chọn).
- **`CB`** (mặc định tắt) báo sóng ngược xu hướng lớn nhất 10 sóng — là tín hiệu chuẩn bị, không phải lệnh vào ngay.
- **Sàn/trần** tạo từ sóng volume `≥ 1,5×` TB 10 sóng và lệch delta `≥ 10%`, trễ 1 nến, hết hiệu lực khi nến đóng cửa phá qua.
- Bốn mẫu **`2F`, `2C`, `LC`, `HF`** khoanh rõ vùng đảo chiều và vùng kiểm tra lại đáng chú ý nhất.

---

**Tiếp theo trong chuỗi bài:**

- Bài trước: [Bài 3: Tín hiệu `#` và `PB` — chọn bối cảnh và đặt điểm vô hiệu](/guide/indicators/wyckoff-wave-03-tin-hieu-stooges-va-pullback/)
- Bài sau: [Bài 5: Hai cách vào lệnh — mất cân bằng và theo đà](/guide/indicators/wyckoff-wave-05-hai-cach-vao-lenh-va-bo-loc/)
- Tra cứu cài đặt: [Hướng dẫn sử dụng Wyckoff Wave Signals](/guide/indicators/wyckoff-wave-signals-guide/)
