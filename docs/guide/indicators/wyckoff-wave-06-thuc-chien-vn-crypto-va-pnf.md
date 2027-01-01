---
title: "Bài 6: Thực chiến cổ phiếu Việt Nam, crypto và kết hợp Point & Figure"
description: "Danh sách kiểm 6 bước đọc trọn chart, ví dụ trường hợp nên đứng ngoài trên cổ phiếu VN, cách đặt Point & Figure cạnh Wyckoff Wave bằng chế độ 2 cửa sổ trên pnfTrading, FAQ và giới hạn cần nhớ."
date: 2027-01-01
lastUpdated: 2027-01-01
sidebar:
  order: 28
  label: "Wyckoff Wave · 6. Thực chiến VN, crypto & P&F"
---

Sau khi đọc xong bài này, bạn sẽ có **danh sách kiểm 6 bước để tự đọc trọn một biểu đồ** (cổ phiếu Việt Nam và crypto), nhận ra **khi nào nên đứng ngoài**, và biết cách **kết hợp Point & Figure với Wyckoff Wave Signals** bằng đúng các tính năng hiện có của pnfTrading.

> Cần tra nhanh ý nghĩa từng công tắc hay công thức? Xem [Hướng dẫn sử dụng Wyckoff Wave Signals](/guide/indicators/wyckoff-wave-signals-guide/).

---

## 1. Danh sách kiểm 6 bước trước khi vào lệnh

Đi lần lượt từ trái sang phải trước khi ra quyết định:

1. **Cấu trúc lớn:** giá trên hay dưới EMA 200? Đỉnh/đáy sóng đang tăng dần, giảm dần hay đi ngang?
2. **Nỗ lực – kết quả hai sóng gần nhất:** sóng cùng hướng dự định có mở rộng độ dài và volume không, hay đang bị cản?
3. **Độ tin cậy dòng tiền:** có dấu **`~`** không? Nếu có `~` (như cổ phiếu VN), đã đối chiếu lại bằng **độ dài sóng + tổng volume** chưa?
4. **Vị trí sàn/trần (`F`, `C`, `2F`, `2C`, `LC`, `HF`):** có vật cản ngay trước điểm vào không?
5. **Xác nhận & nhiễu gần đây:** nhãn đã nằm trên sóng nét liền chưa? Vùng ngay trước đó có đang thất bại (mờ, gạch ngang) hàng loạt không?
6. **Điểm vô hiệu & quản trị vốn:** khoảng cách đến cực trị sóng tạo tín hiệu (mức đóng cửa làm nhãn thất bại) có nằm trong giới hạn rủi ro cho phép không?

Nếu từ **2 câu trở lên chưa rõ**, lựa chọn kỷ luật nhất là **đứng ngoài**.

---

## 2. Trường hợp nên đứng ngoài: HPG khung 1D giằng co và thất bại liên tiếp

- **Mã:** `HPG` · **Nguồn:** `VN` · **Khung:** `1D` (`1Y`) · **Khoảng ngày:** `04/06/2026 – 17/12/2026`.
- **Thiết lập:** `Reversal × ATR = 1.5`, bật `Failed signals`, `Waves · Volume`.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-06-hpg-1d-stand-aside.webp"
  alt="HPG khung 1D từ 04/06 đến 17/12/2026 minh họa vùng đi ngang giằng co 19.50-22.50 với hàng loạt tín hiệu thất bại bị gạch ngang — trường hợp nên đứng ngoài"
  width="1440"
  height="900"
  loading="lazy"
/>

Vì sao đoạn `20/07 – 12/12` là **tình huống nên đứng ngoài**:

- **Biên ngang nhiễu (`19.50–22.50`):** sau sóng giảm `362.1M` tháng 7, các sóng tăng và giảm liên tục đan xen quanh vùng `20–21`, cột `Waves · Volume` xanh/đỏ xen kẽ không phe nào tách hẳn.
- **Tín hiệu thất bại hai chiều:** dày đặc nhãn mờ gạch ngang cả mua lẫn bán (`[#·SP·BI×3]`, `[#]`, `[#·BI×2]`, `UT`, `[#]`). Khi giá liên tục phá cực trị sóng ở cả hai phía, vào lệnh giữa biên chỉ tốn phí và cắt lỗ.
- **Delta toàn bộ mang dấu `~`:** nến rút râu trong biên ngang dễ làm delta ước lượng đổi dấu liên tục.

---

## 3. Kết hợp với biểu đồ Point & Figure trên pnfTrading

pnfTrading cho phép đặt **Point & Figure** (lọc nhiễu thời gian, nhìn rõ cấu trúc cung cầu) ngay cạnh **Nến + Wyckoff Wave Signals** (đọc nỗ lực–kết quả từng nhịp):

1. **Lọc danh sách trước bằng [Bộ lọc (Screener)](/guide/tools/screener/):** quét mẫu hình P&F, `RS P&F`, điểm Hình thái hoặc độ rộng BPI để chọn ra vài mã có cấu trúc P&F đáng chú ý.
2. **Mở [Chart nhiều cửa sổ](/guide/charts/multi-window/):** bấm **`Layout`** → chọn **`2`** (2 cột đứng) → bấm **`Link all windows`** (nhóm `A`, đồng bộ `Symbol` và `Crosshair`).
   - **Cửa sổ trái (`PnF`):** bật đường xu hướng **45°**, mẫu hình, mục tiêu giá **`V-Count` / `H-Count`** hoặc `PnF Supply & Demand` để định hướng xu hướng chính và vùng cản lớn.
   - **Cửa sổ phải (`Candles` + `Wyckoff Wave`):** quan sát nỗ lực–kết quả, sàn/trần và tín hiệu khi giá tiến vào vùng quan trọng bên P&F.

### Ví dụ 2 cửa sổ thật — `FPT` khung `1D`

- **Mã:** `FPT` · **Nguồn:** `VN` · **Khung:** `1D` (`1Y`) · **Trái:** `PnF` (`Box 1.5`, `ATR(14)`, `Rev 3`) · **Phải:** `Candles` + `Wyckoff Wave Signals` (`Reversal × ATR = 1.5`, `23/09 – 23/12/2026`).

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-06-fpt-1d-pnf-wyckoff.webp"
  alt="Chế độ 2 cửa sổ trên FPT khung 1D: cửa sổ trái là biểu đồ Point & Figure với đường kháng cự giảm 45 độ và chuỗi cột O phá đáy; cửa sổ phải là biểu đồ nến bật Wyckoff Wave Signals với [#] và PB bán"
  width="1440"
  height="900"
  loading="lazy"
/>

- **Cửa sổ trái (`PnF`):** cấu trúc nằm gọn dưới đường kháng cự giảm **45°** đỏ, các cột `O` liên tiếp phá đáy (`61.50`, `54.00`, hiện ở `44.05`), nhắc không vội bắt đáy ngược chiều.
- **Cửa sổ phải (`Wyckoff Wave`):** đồng thuận theo từng nhịp — nhãn **`[#]` đỏ** quanh `56.00` và **`PB` đỏ** quanh `48.00` (nhịp hồi `44.7M`, delta ước lượng `~ -555.7K`) tiếp diễn xu hướng giảm, còn nhãn mua **`[BI]` xanh** quanh `46.50` sớm bị gạch ngang (phân biệt với nhãn bán **`[BI]` đỏ mờ** quanh `46.00` cuối tháng 11).

### Những gì pnfTrading hiện chưa có cho Wyckoff Wave

- **Cảnh báo ([Alerts](/guide/tools/alerts/)):** hiện chỉ hỗ trợ **mẫu hình P&F** (`Pattern contains`) và **giá vượt mức** (`Price breaks`) trên 7 khung (`5m`–`1W`), **chưa có cảnh báo tự động theo tín hiệu sóng Wyckoff**. Giải pháp thực tế là đặt cảnh báo **mức giá** ngay tại đường sàn/trần hoặc cực trị sóng để mở chart kiểm tra khi giá chạm tới.
- **Bộ lọc (`Screener`):** chưa có điều kiện quét trực tiếp tín hiệu Wyckoff Wave; nên lọc theo P&F / cung cầu trước rồi kiểm tra Wyckoff Wave ở bố cục 2 cửa sổ.

---

## 4. Câu hỏi thường gặp (FAQ) & giới hạn cần nhớ

- **Vì sao tín hiệu luôn ra trễ vài nến so với đáy/đỉnh?** Vì chỉ báo chỉ tính tín hiệu tại **nến xác nhận** sau khi giá đảo chiều đủ ngưỡng cài đặt. Nhờ vậy tín hiệu trên sóng nét liền không tự biến mất khi có nến mới (trừ khi bật `Exchange data + ticks` và tick lịch sử tải về sau làm thay đổi delta).
- **Vì sao nhãn chuyển sang mờ và gạch ngang?** Một cây nến sau đó đã **đóng cửa** vượt cực trị của con sóng tạo tín hiệu (dưới đáy sóng mua hoặc trên đỉnh sóng bán).
- **Lưu ý cổ phiếu VN khung trong ngày (`5m`, `15m`):** phiên khớp lệnh định kỳ **ATO/ATC** dồn volume lớn không có phía chủ động liên tục, dễ làm lệch volume và delta ước lượng của sóng chứa nến đó — tránh đọc tín hiệu sát ATO/ATC như giao dịch khớp lệnh liên tục.
- **Mã không có volume (`volume = 0`):** các nhãn volume/delta, `Order flow pane` và phần lớn `Wave / box histogram` không có ý nghĩa (chỉ còn `Length` và `Candles`).

---

## 5. Lỗi hay gặp khi thực chiến

- **Ép giao dịch trong vùng nhiễu như `HPG`:** đứng ngoài khi chart liên tục gạch ngang cả hai phía là quyết định bảo vệ vốn.
- **Coi ngưỡng mặc định (`5%`, `0,5×`, `1,5×`, `0,25 ATR`, `0,5 ATR`) là quy luật bất biến:** đó là tham số thiết kế của pnfTrading để hỗ trợ đọc biểu đồ, không phải chuẩn mực của riêng tổ chức nào.
- **Bỏ qua quản trị khối lượng vì thấy P&F và Wyckoff Wave trùng hướng:** mọi phân tích kỹ thuật đều có xác suất sai; luôn đặt giới hạn rủi ro cho từng lệnh.

---

## 6. Tóm tắt nhanh

- Đi đủ **danh sách kiểm 6 bước** trước mỗi lệnh; thiếu rõ ràng ở 2 bước trở lên thì đứng ngoài.
- Dùng chế độ **2 cửa sổ** ghép **Point & Figure** (xu hướng 45°, `V/H-Count`, `Screener`) với **Wyckoff Wave Signals** (nỗ lực–kết quả, sàn/trần) và đặt cảnh báo **mức giá** ở các mốc trọng yếu.
- Ghi nhớ giới hạn dữ liệu (`~` ước lượng, ATO/ATC trên cổ phiếu VN, độ trễ xác nhận sóng) và tôn trọng điểm vô hiệu.

_Miễn trừ trách nhiệm: chuỗi bài viết và các biểu đồ lịch sử chỉ phục vụ mục đích giáo dục, **không phải khuyến nghị đầu tư**. Các tín hiệu mô tả cấu trúc giá đã diễn ra và không bảo đảm kết quả tương lai._

---

**Điều hướng chuỗi bài:**

- Bài trước: [Bài 5: Hai cách vào lệnh — mất cân bằng và theo đà](/guide/indicators/wyckoff-wave-05-hai-cach-vao-lenh-va-bo-loc/)
- Về đầu chuỗi: [Bài 1: Đọc thị trường bằng sóng — ba quy luật Wyckoff](/guide/indicators/wyckoff-wave-01-doc-thi-truong-bang-song/)
- Tài liệu tra cứu cài đặt: [Hướng dẫn sử dụng Wyckoff Wave Signals](/guide/indicators/wyckoff-wave-signals-guide/)
