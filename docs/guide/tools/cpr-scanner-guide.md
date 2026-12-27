---
title: "Hướng dẫn đọc CPR, Virgin CPR và Camarilla trên pnfTrading"
description: "Hiểu bản chất CPR (Central Pivot Range), cách đọc độ rộng hẹp/rộng, quan hệ dịch chuyển, Virgin CPR, Camarilla và quy trình 5 bước trên pnfTrading."
date: 2026-12-02
sidebar:
  order: 20
  label: "CPR, Virgin CPR & Camarilla (chi tiết)"
lastUpdated: 2026-12-20
---
Khi nhìn vào một biểu đồ nến mỗi sáng hoặc cuối tuần, câu hỏi khó nhất hiếm khi là "chỉ báo nào báo mua", mà là **hôm nay thị trường có khả năng đi theo xu hướng hay chỉ giằng co quanh vùng cũ, và vùng giá nào đang đóng vai trò trục cân bằng?** Đó là lý do nhiều trader dùng **CPR** (*Central Pivot Range* — vùng trục giá trung tâm) làm lớp bản đồ đầu tiên trước khi đọc hành động giá.

Bài viết này tập trung vào **phương pháp đọc CPR**: bản chất của dải giá trị, ý nghĩa của độ rộng hẹp/rộng, quan hệ giữa các kỳ CPR liên tiếp, cách theo dõi `Virgin CPR`, `Camarilla` và hiện tượng nén giá, rồi ghép tất cả thành một quy trình 5 bước trên pnfTrading. Nếu bạn muốn tra cứu chi tiết từng nút bấm, bộ lọc, cột bảng hay bảng công thức đầy đủ trên app, xem trang hướng dẫn [CPR Scanner](/guide/tools/cpr-scanner/).

---

## 1. CPR là gì và vì sao trader dùng nó

**CPR** là một dải ba đường ngang — gồm đường trục giữa **Pivot (`P`)** và hai biên **TC** (*Top Central*) và **BC** (*Bottom Central*) — được tính hoàn toàn từ giá cao nhất, thấp nhất và đóng cửa của **kỳ liền trước** (phiên trước, tuần trước hoặc tháng trước).

Khác với đường trung bình động (MA) hay RSI luôn thay đổi theo từng cây nến mới, **CPR đứng yên suốt cả kỳ giao dịch**. Trước khi phiên sáng mở cửa hoặc trước khi tuần mới bắt đầu, bạn đã biết chính xác vùng trục giá trị nằm ở đâu. Nhờ tính cố định này, trader thường dùng CPR cho ba việc thực tế:

- **Đọc vị thế giá so với vùng giá trị:** giá nằm bền vững phía trên dải CPR cho thấy bên mua đang kiểm soát cao hơn vùng cân bằng kỳ trước (`Bullish`); giá nằm dưới dải CPR cho thấy bên bán chiếm ưu thế (`Bearish`); giá loay hoay giữa `BC` và `TC` (`Trong CPR`) thường phản ánh trạng thái lưỡng lự.
- **Ước lượng trạng thái biến động:** so sánh độ dày dải CPR hiện tại với quá khứ giúp nhận biết khi nào biên độ đang co lại trước một nhịp dịch chuyển mới, hay đang giãn rộng dễ tạo phiên đi ngang.
- **Đặt mốc tham chiếu kế hoạch:** các đường hỗ trợ/kháng cự `R1–R3`, `S1–S3` và `Camarilla` cung cấp khung mốc khách quan để ước lượng khoảng rủi ro đến điểm vô hiệu (`SL`) trước khi đặt lệnh, thay vì chọn mục tiêu theo cảm tính.

Điều quan trọng cần giữ ngay từ đầu: **CPR là công cụ đọc bối cảnh và mốc giá, không phải máy dự báo tương lai.** Một mã có CPR đẹp vẫn có thể đảo chiều ngay lập tức khi có tin tức bất ngờ hoặc thanh khoản suy yếu.

---

## 2. Cách tính CPR (tóm lược)

Từ ba con số của kỳ liền trước là giá cao nhất (`H`), giá thấp nhất (`L`) và giá đóng cửa (`C`), bộ mốc trung tâm được tính như sau:

- **Pivot (`P`)** = `(H + L + C) / 3` — đại diện cho mức giá trung bình có trọng số nghiêng về giá đóng cửa.
- **BC** = `(H + L) / 2` — trung điểm hình học của toàn bộ biên độ kỳ trước.
- **TC** = `2 × P − BC` — điểm đối xứng với `BC` qua `P`.

Hãy chú ý một chi tiết nhỏ: nếu giá đóng cửa kỳ trước nằm gần đáy (`C < (H + L)/2`), giá trị `TC` tính ra sẽ nhỏ hơn `BC`. Trên biểu đồ, dải CPR luôn được vẽ từ `min(TC, BC)` tới `max(TC, BC)` và hiển thị cạnh trên là `TC`, cạnh dưới là `BC`. Độ rộng dải tính bằng tỷ lệ phần trăm trên Pivot: `((cạnh trên − cạnh dưới) / |P|) × 100%`.

Từ cùng bộ `H`, `L`, `C` đó, hệ thống mở rộng thêm hai lớp mốc phụ trợ:

- **Hỗ trợ & kháng cự Pivot (`R1–R3`, `S1–S3`):** đo khoảng biên độ kỳ trước chiếu lên trên và xuống dưới Pivot.
- **`Camarilla` (`H3`, `H4`, `L3`, `L4`):** neo quanh giá đóng cửa `C` theo hệ số `0,275` (`H3`/`L3`) và `0,55` (`H4`/`L4`) của biên độ `H − L`.

Để xem bảng công thức chi tiết từng mốc, quy tắc tính điểm độ mạnh (`0–3`) và múi giờ chia kỳ trên pnfTrading, xem mục [Các khái niệm CPR dùng trong Scanner](/guide/tools/cpr-scanner/#các-khái-niệm-cpr-dùng-trong-scanner).

---

## 3. Độ rộng CPR: hẹp và rộng nói lên điều gì

Tại sao có ngày dải CPR mỏng như một sợi chỉ, còn có tuần lại dày bằng cả một khoảng giá lớn?

Bản chất nằm ở khoảng cách giữa **giá đóng cửa `C`** và **trung điểm `(H + L)/2`** của kỳ trước. Khi kỳ trước biến động thu hẹp hoặc đóng cửa ngay sát giữa biên độ (nến doji, spinning top, hoặc tuần tích lũy chặt), `P` nằm rất sát `BC`, kéo theo dải `TC–BC` cực mỏng. Ngược lại, khi kỳ trước có một phiên tăng trần/giảm sàn hoặc chạy một mạch biên độ rộng rồi đóng cửa sát đỉnh/đáy, `P` lệch xa `BC`, tạo nên dải CPR rất dày cho kỳ tiếp theo.

Từ cơ chế đó, trader đọc độ rộng CPR theo **khuynh hướng** (không phải chắc chắn):

| Trạng thái độ rộng | Quy chuẩn trên pnfTrading | Khuynh hướng thường quan sát |
| --- | --- | --- |
| **CPR hẹp (`Hẹp`)** | Nhỏ hơn **0,5 lần** trung vị 20 kỳ trước | Kỳ trước vừa trải qua giai đoạn nén biên độ hoặc cân bằng chặt. Thị trường có xu hướng dễ mở rộng biên độ mạnh hơn ở kỳ kế tiếp nếu giá bứt khỏi một phía của dải |
| **CPR bình thường** | Từ `0,5×` đến `1,5×` trung vị 20 kỳ | Biến động ở mức quen thuộc của mã đó; cần kết hợp thêm quan hệ dịch chuyển và vị trí giá |
| **CPR rộng (`Rộng`)** | Lớn hơn **1,5 lần** trung vị 20 kỳ | Kỳ trước vừa tiêu tốn nhiều động lượng. Kỳ sau thường có khuynh hướng đi ngang, hồi kiểm tra lại vùng `TC–BC` hoặc chững lại thay vì tiếp tục chạy một mạch |

### Ví dụ thực tế 1 — CPR hẹp trước nhịp mở biên độ (PNJ, khung 1h)

![Biểu đồ PNJ khung 1h chu kỳ CPR Daily ngày 02/12/2026 cho thấy dải CPR hẹp 0,13% trước nhịp bứt phá chạm TGT-1 và TGT-2](/assets/blog/cpr-scanner/cpr-narrow-trend-pnj.webp)

Trên ảnh `PNJ` khung `1h` (chu kỳ `Daily`, dữ liệu tới ngày 02/12/2026), sau chuỗi ngày giảm từ cuối tháng 10 và vùng đi ngang co hẹp cuối tháng 11, dải CPR phiên mới thu nhỏ xuống còn **0,13%** — hai thanh đo góc dưới phải đều sáng xanh (`Strong` và `CPR hẹp`). Ngay khi nến đóng cửa vượt cạnh trên `12,38`, giá mở rộng biên độ nhanh qua cả `TGT-1 (12,53)` lẫn `TGT-2 (12,72)` trong cùng ngày. Đây là minh hoạ trực quan cho khuynh hướng "nén rồi bung" của CPR hẹp — nhưng lưu ý không phải mọi phiên CPR hẹp đều bứt phá thành công; nếu không có lực đẩy hoặc giá quay lại lọt vào dải, nhịp phá vỡ vẫn có thể thất bại.

### Ví dụ thực tế 2 — CPR rộng trong giai đoạn đi ngang (GAS, khung 1D)

![Biểu đồ GAS khung 1D chu kỳ CPR Weekly ngày 02/12/2026 với dải CPR rộng 2,06% và trạng thái Sideways](/assets/blog/cpr-scanner/cpr-wide-sideways-gas.webp)

Ngược lại, trên ảnh `GAS` khung `1D` (chu kỳ `Weekly`, ngày 02/12/2026), tuần trước biến động mạnh ở đáy khiến dải CPR tuần này giãn rộng lên **2,06%** (thanh đo dưới cùng báo đỏ `CPR rộng`, thanh độ mạnh báo vàng `Weak`). Dù giá hiện đóng cửa nhẹ phía trên cạnh trên `71,77` (`Bullish`), bối cảnh tổng thể vẫn xếp loại `Sideways` vì dải rộng và chồng lấp cấu trúc cũ — khuynh hướng lúc này là giá dễ rung lắc quanh vùng `TC–BC` hơn là chạy thẳng một mạch lên `TGT-2 (75,63)`.

---

## 4. Quan hệ với CPR kỳ trước: dịch chuyển lên, xuống và chồng lấp

Độ rộng cho biết **năng lượng tích tụ**, còn vị trí tương đối giữa dải CPR kỳ này và dải CPR kỳ trước cho biết **hướng dịch chuyển của vùng giá trị**:

1. **Higher Value (`higher` — dịch chuyển lên):** cạnh dưới `BC` kỳ này nằm hoàn toàn phía trên cạnh trên `TC` kỳ trước. Vùng cân bằng được nâng lên một bậc mới; nếu giá tiếp tục đóng cửa trên `TC`, cấu trúc nghiêng rõ về xu hướng tăng.
2. **Lower Value (`lower` — dịch chuyển xuống):** cạnh trên `TC` kỳ này nằm hoàn toàn phía dưới cạnh dưới `BC` kỳ trước. Vùng giá trị hạ bậc; nếu giá đóng cửa dưới `BC`, áp lực giảm đang chiếm ưu thế.
3. **Overlapping (`overlap` — chồng lấp):** hai dải giao nhau hoặc lồng vào nhau. Thị trường chưa tạo được vùng giá trị mới tách biệt, thường đi kèm trạng thái giằng co (`Sideways`), trừ trường hợp dải hiện tại co cực hẹp (`CPR hẹp`) và giá đã bứt ra ngoài.

![Biểu đồ ACB khung 1h chu kỳ CPR Daily từ 26/10 đến 02/12/2026 minh hoạ ba giai đoạn quan hệ CPR: nâng bậc tăng, chồng lấp đi ngang và hạ bậc giảm](/assets/blog/cpr-scanner/cpr-relationship-acb.webp)

Nhìn chuỗi dải CPR màu xanh dương trên biểu đồ `ACB` khung `1h` từ cuối tháng 10 đến 02/12/2026, bạn thấy trọn vẹn cả ba trạng thái trên cùng một cổ phiếu:

- **26/10 – 30/10 (dịch chuyển lên):** các dải CPR liên tiếp xếp bậc thang đi lên, giữ giá nằm trên dải ở phần lớn thời gian.
- **03/11 – 18/11 (chồng lấp đi ngang):** các dải CPR nằm ngang hàng và đan xen quanh vùng `20,30–20,70`; mũi tên mua và bán liên tục xuất hiện xen kẽ hai đầu — đây là kiểu bối cảnh rất dễ dính nhiễu nếu cố đuổi theo breakout.
- **19/11 – 30/11 (dịch chuyển xuống):** các dải CPR liên tục hạ bậc về vùng `19,50–19,80` trước khi xuất hiện nhịp đảo chiều trở lại phía trên dải vào ngày 02/12.

---

## 5. Virgin CPR và cách dùng như vùng tham chiếu

**`Virgin CPR`** là một dải CPR của kỳ **đã khép lại** mà trong suốt kỳ đó, **không có cây nến nào đóng cửa lọt vào bên trong dải `[BC, TC]`**. Nói cách khác, thị trường mở cửa cách xa trục giá trị và đi luôn một phía suốt cả ngày/tuần, bỏ lại dải CPR nguyên vẹn chưa được kiểm định.

Vì vùng giá trị đó chưa từng có sự cân bằng lại giữa bên mua và bên bán, nhiều trader đánh dấu nó như một **vùng tham chiếu hỗ trợ hoặc kháng cự tiềm năng** cho các kỳ sau:

- Khi giá từ dưới hồi lên gặp một `Virgin CPR` cũ nằm phía trên, lực cung chốt lời hoặc lực bán chờ sẵn thường khiến giá chững nhịp hoặc phản ứng tại mép dưới của dải.
- Khi giá từ trên điều chỉnh về một `Virgin CPR` cũ nằm phía dưới, lực cầu thường xuất hiện quanh mép trên của dải.
- Một khi nến sau đó đã có biên độ `[low, high]` chạm vào dải, `Virgin CPR` đó được xem là **đã kiểm định (tested)** và ngừng kéo dài sang phải.

![Biểu đồ ACB khung 1h chu kỳ CPR Daily ngày 02/12/2026 với các vùng Virgin CPR màu cam nét đứt, trong đó hai vùng cũ đã bị chạm và mốc Virgin 21.00 chưa bị chạm kéo dài ra mép phải](/assets/blog/cpr-scanner/cpr-virgin-touch-acb.webp)

Trên ảnh `ACB` (`1h`, 02/12/2026), lớp `VIR` làm rõ cả hai trạng thái: các vùng màu cam nét đứt giữa biểu đồ (ví dụ giai đoạn 06/11–11/11 và vùng `20,10–20,18` cuối tháng 11) đã dừng lại đúng tại cây nến giá quay về chạm vào chúng; trong khi dải `Virgin 21.00–21.00` tạo từ phiên 31/10 vẫn chạy thẳng tới mép phải vì chưa lần nào giá quay lên kiểm định lại. Khi lập kế hoạch mua ở vùng `19,75–20,35`, việc thấy ngay mốc `Virgin 21.00` nằm phía trên giúp bạn biết trước đâu là vùng có thể xuất hiện lực cản gần nhất.

---

## 6. Camarilla H3/H4/L3/L4 và hiện tượng nén giá

Bên cạnh Pivot truyền thống, pnfTrading tích hợp 4 mốc `Camarilla` tính từ giá đóng cửa `C` và biên độ `H − L` kỳ trước:

- **`H3` và `L3` (`C ± 0,275 × biên độ`):** thường dùng để quan sát khả năng **đảo chiều về vùng giá trị** khi thị trường đi ngang (giá chạm `H3` suy yếu hoặc chạm `L3` bật lại).
- **`H4` và `L4` (`C ± 0,55 × biên độ`):** là hai mốc **theo dõi breakout** ngoài biên độ thông thường. Giá vượt dứt khoát `H4` (hoặc xuyên thủng `L4`) cho thấy biên độ kỳ hiện tại đang phá vỡ nhịp cũ.

Khi hai yếu tố **CPR hẹp** và **Camarilla co hẹp** hội tụ cùng lúc, ta có hiện tượng **nén giá (`Nén`)**: không chỉ dải CPR hiện tại mỏng (`≤ 0,15%` hoặc `< 0,5×` trung vị 20 kỳ) và mỏng hơn kỳ trước, mà cả cặp `H3/L3` cũng nằm lọt bên trong `H3/L3` kỳ trước, `H4` không tụt xuống dưới `BC` kỳ trước, đồng thời CPR của chu kỳ lớn hơn (`Weekly` với `Daily`, `Monthly` với `Weekly`) không đè hoàn toàn phía trên.

![Biểu đồ PNJ khung 1h chu kỳ CPR Daily ngày 02/12/2026 bật Camarilla H3/H4/L3/L4 minh hoạ bối cảnh nén giá trước nhịp bứt phá](/assets/blog/cpr-scanner/cpr-compression-pnj.webp)

Ảnh `PNJ` (`1h`, 02/12/2026) với nút `CAM` đang bật cho thấy đúng mẫu hình nén này: trước phiên 02/12, biên độ giá co chặt dần, cặp đường vàng `H3`/`L3` và cặp xanh ngọc `H4`/`L4` nằm sát quanh dải CPR `0,13%`. Khi giá vượt qua `TC` (`12,38`) và đường xanh ngọc `H4`, xung lực mở rộng biên độ diễn ra gọn gàng. Tuy nhiên, nén giá chỉ cho biết **khả năng biến động sắp nở ra**, chứ không đảm bảo hướng đi — một cú phá vỡ giả qua `H4` rồi tụt lại vào trong dải vẫn xảy ra thường xuyên.

---

## 7. Quy trình 5 bước trên pnfTrading

Để biến các khái niệm trên thành một thói quen lọc mã gọn gàng mỗi ngày hoặc mỗi cuối tuần (thay vì mở từng biểu đồ một cách ngẫu nhiên), bạn có thể áp dụng quy trình 5 bước sau. Cách bấm chi tiết từng nút và danh sách rổ mã nằm ở [hướng dẫn CPR Scanner](/guide/tools/cpr-scanner/):

1. **Quét tổng quan bằng `CPR Scanner`:** chọn rổ phù hợp (`VN30`, `VN100`, `HNX30` hoặc một nhóm ngành `VN · …`) và chọn `Daily` (theo dõi phiên tới) hoặc `Weekly` (kế hoạch tuần). Đọc thanh thống kê dưới cùng trước: nếu rổ đang `Thị trường tích lũy`, hãy hạ kỳ vọng vào các kèo breakout.
2. **Thu gọn bằng bộ lọc:** dùng chip `Trending + Bullish` khi tìm nhóm đang giữ đà tăng, `CPR hẹp` hoặc `Nén giá (chờ breakout)` khi tìm mã đang siết chặt biên độ, và `Gần Virgin CPR` khi muốn xem mã sát vùng kiểm định cũ. Tham khảo quy tắc từng chip tại [mục Bộ lọc](/guide/tools/cpr-scanner/#bộ-lọc).
3. **Mở biểu đồ nến để kiểm tra cấu trúc:** bấm vào thẻ mã nổi bật để mở chart nến kèm CPR. Quan sát ít nhất 5–10 kỳ CPR gần nhất: dải đang nâng bậc hay chồng lấp? Khối lượng có hỗ trợ hay không? Có vùng `Virgin CPR` nào chắn sát ngay trên đầu không?
4. **Đọc bảng CPR và bật/tắt lớp phụ trợ:** dùng 4 nút `S&R`, `CAM`, `BG`, `VIR` trên bảng góc trái (chi tiết tại [Bảng giao dịch CPR trên chart](/guide/tools/cpr-scanner/#bảng-giao-dịch-cpr-trên-chart)) để xem độ sạch của khoảng giá giữa `Entry`, `TGT-1`, `TGT-2` và `SL`, cùng hai thanh đo độ mạnh/độ rộng ở góc dưới phải.
5. **Lập kế hoạch giao dịch riêng trước khi đặt lệnh:** ghi rõ điều kiện vào, mức vô hiệu (dừng lỗ), khối lượng tương ứng và điều kiện đứng ngoài. Nếu muốn xác nhận thêm góc nhìn xu hướng dài hơn, hãy chuyển sang biểu đồ Point & Figure (xem [Hướng dẫn sử dụng biểu đồ Point & Figure](/guide/point-and-figure/point-and-figure-chart-guide/)) hoặc đối chiếu thêm vùng giá trị trên [biểu đồ TPO](/guide/indicators/tpo-market-profile-guide/).

---

## 8. Quản trị rủi ro

- **Tính khối lượng theo khoảng cách tới `SL`:** không phân bổ cùng một số tiền cho mọi mã. Nếu khoảng dừng lỗ là 4% trên mã A và 8% trên mã B, khối lượng trên mã B nên giảm một nửa để mức lỗ tối đa bằng tiền luôn nằm trong giới hạn tài khoản.
- **Biết lúc nên đứng ngoài:** khi rổ mã ở trạng thái `Thị trường tích lũy`, dải CPR thuộc loại `CPR rộng`, hoặc nhiều kỳ liên tiếp **chồng lấp (`overlap`)**, xác suất bị quét hai đầu tăng cao.
- **Đặc thù cổ phiếu Việt Nam:** không có bán khống cổ phiếu cơ sở (`Trending + Bearish` / `Setup giảm` chỉ mô tả trạng thái giá yếu, không phải điểm vào lệnh bán); thanh toán **T+2** khiến lệnh mua trong ngày chưa bán được ngay nếu giá chạm `SL` trong phiên (ưu tiên đối chiếu `Weekly` CPR trên `1D`); khoảng trống ATO/ATC có thể khiến giá khớp lệch xa mốc `Entry`/`SL` lý thuyết.

---

## 9. Câu hỏi thường gặp

### 1. Thẻ CPR Scanner hiện `Setup tăng` và `Strong` có phải là khuyến nghị mua không?
Không. Nhãn này chỉ tổng hợp cơ học từ dữ liệu kỳ trước. Bạn vẫn cần mở chart kiểm tra khoảng cách tới `Entry`, vùng `Virgin CPR` hay đỉnh cũ phía trên và thanh khoản.

### 2. Nên dùng `Daily`, `Weekly` hay `Monthly` CPR cho cổ phiếu Việt Nam?
Nhịp nắm giữ nhiều ngày hợp với `Weekly` CPR trên `1D` (tương thích T+2) kèm `Monthly` để nhìn bối cảnh lớn; `Daily` CPR hữu ích để theo dõi phản ứng trong phiên.

### 3. Khi nào `Virgin CPR` hết hiệu lực tham chiếu?
Ngay khi một cây nến sau đó chạm vào dải `[BC, TC]` (dải cam nét đứt sẽ tự dừng tại nến chạm đầu tiên). Các dải nằm trong phạm vi 2% quanh giá hiện tại thường đáng chú ý nhất (lọc bằng chip `Gần Virgin CPR`).

### 4. `S&R` (`R1/S1`) khác `Camarilla` (`H4/L4`) thế nào?
`R1/S1` tính từ `Pivot` trung tâm và làm mốc `TGT-1`/`SL` cho setup cơ học. `Camarilla` neo quanh giá đóng cửa kỳ trước nên `H4`/`L4` nhạy hơn với breakout sau giai đoạn nén giá.

### 5. Vì sao lọc `Nén giá (chờ breakout)` có lúc trả về 0 mã?
Vì cần đủ 5 điều kiện nén chặt cùng lúc trên CPR, Camarilla và CPR khung lớn; nhiều phiên không có mã nào đạt chuẩn là bình thường.

---

_Bài viết phục vụ mục đích giáo dục và hướng dẫn sử dụng công cụ, không phải khuyến nghị đầu tư. Các mốc CPR, Camarilla, Virgin CPR và Setup chỉ phản ánh tính toán cơ học từ dữ liệu giá quá khứ và không bảo đảm kết quả tương lai. Hãy luôn tự kiểm chứng và quản trị rủi ro trước mọi quyết định giao dịch._
