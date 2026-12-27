---
title: "Cách giao dịch với biểu đồ TPO (Market Profile)"
description: "Đọc bối cảnh đấu giá nhiều phiên, phân loại ngày, kiểu mở cửa và 8 setup TPO cụ thể — minh họa bằng các phiên BTCUSDT thật trên pnfTrading."
date: 2026-10-12
lastUpdated: 2026-10-17
sidebar:
  order: 21
  label: "Cách giao dịch với TPO"
---
Bài [Hướng dẫn sử dụng biểu đồ TPO](/guide/indicators/tpo-market-profile-guide/) đã chỉ cách mở chart, chỉnh preset và đọc từng thành phần của một profile. Bài này dùng TPO để ra quyết định: đọc bối cảnh nhiều phiên, phân loại ngày, nhận diện kiểu mở cửa, và áp dụng các setup có điểm vào, điểm vô hiệu và mục tiêu rõ ràng.

Mọi ví dụ đều là các phiên **BTCUSDT thật** (preset `1D · 30m`, phiên crypto UTC), số liệu đọc từ tooltip.

---

## 1. Tư duy đấu giá: thị trường đang cân bằng hay mất cân bằng?

Toàn bộ Market Profile xoay quanh một câu hỏi: **phe mua và phe bán có đang đồng thuận về giá không?**

- **Cân bằng (balance):** giá được chấp nhận hai chiều quanh một vùng. Trên chart, Value Area (vùng giá trị) của nhiều phiên **chồng lấp lên nhau**, POC (điểm kiểm soát — hàng giá có nhiều TPO nhất) béo và nằm gần giữa phiên. Chiến lược mặc định: **giao dịch trong biên**, không đuổi theo giữa vùng.
- **Mất cân bằng (imbalance):** một phe chấp nhận giá ngày càng cao hơn (hoặc thấp hơn). Value Area **di chuyển có hướng**, profile mỏng và dài, POC nằm lệch một phía. Chiến lược mặc định: **đi theo hướng dịch chuyển**, không bắt đỉnh/đáy ngược dòng.

Giá trị ở đây là **sự chấp nhận**: nơi giá dành nhiều thời gian nhất (nhiều chữ TPO nhất) chính là nơi hai phe đồng ý giao dịch. Chart mặc định lấy 70% TPO quanh POC làm Value Area, tính theo phương pháp Sierra (mở rộng từng hàng một từ POC ra hai phía).

Hai khái niệm cấu trúc ở biên phiên quyết định phần lớn các setup bên dưới:

- **Excess (đuôi hoàn tất):** ở đỉnh/đáy phiên xuất hiện vài hàng giá chỉ có 1 TPO — phe đẩy giá kiệt sức và bị phản công ngay trong phiên.
- **Poor high / poor low (đỉnh/đáy dang dở):** ngược lại, hàng giá cực biên có **từ 2 TPO trở lên** — phe đẩy giá dừng đột ngột mà không bị phản công, đấu giá chưa hoàn tất nên giá thường quay lại "làm nốt". Bật `Poor high` / `Poor low` trong `Lines & labels` để hiện vạch đỏ.

---

## 2. Đọc bối cảnh nhiều phiên

Một profile đơn lẻ chỉ kể chuyện của một phiên. Lợi thế thật sự của TPO nằm ở **so sánh các phiên liền nhau**: Value Area hôm nay nằm đâu so với hôm qua?

### Value migration: 5 quan hệ VA cần thuộc

| Quan hệ VA hôm nay vs hôm qua                              | Thị trường đang nói gì                              | Gợi ý hành động                                            |
| ---------------------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------- |
| **VA cao hơn** (VAL hôm nay trên VAH hôm qua)              | Phe mua chấp nhận giá cao hơn, value dịch lên       | Ưu tiên mua; nhịp hồi về VAL mới là điểm vào theo xu hướng |
| **VA thấp hơn** (VAH hôm nay dưới VAL hôm qua)             | Phe bán chấp nhận giá thấp hơn, value dịch xuống    | Ưu tiên bán; nhịp hồi lên VAH mới là điểm vào              |
| **VA chồng lấp** (hai VA giao nhau phần lớn)               | Hai phe vẫn đang giằng co trong cùng vùng chấp nhận | Giao dịch trong biên: bán gần VAH, mua gần VAL             |
| **VA nằm trong** (VA hôm nay gọn trong VA hôm qua)         | Đấu giá tạm nghỉ sau biến động, biên co lại         | Chờ breakout kèm range extension; đừng vào giữa vùng chật  |
| **VA nằm ngoài** (VA bao trùm và vượt ra ngoài VA hôm qua) | Chấp nhận mở rộng — thường là tiếp diễn xu hướng    | Đi theo hướng mở rộng, dùng IB extensions làm mốc mục tiêu |

### Nhìn bằng mắt trên chart `1D · 30m`

Đặt các profile ngày cạnh nhau và đọc ba thứ: **POC di chuyển hướng nào**, **VA hôm nay so với hôm qua ra sao**, và **profile mỏng hay béo**. Ví dụ thật: từ 16/09 đến 21/09/2026, Value Area của BTCUSDT đi từ 75.500–76.000 → 76.300–76.700 → 78.000–81.400 → 81.000–81.400 → 80.200–81.100 → 80.800–85.900 — value leo thang từng ngày rồi bùng nổ thành phiên Trend Day 21/09 (giá từ 80.850 lên 87.396).

<img
  src="/assets/blog/tpo-trading/tpo-trading-value-migration.png"
  alt="Biểu đồ TPO BTCUSDT 1D·30m các phiên 18/09–09/10/2026: Value Area leo dần lên rồi bùng nổ ở phiên Trend Day 21/09, sau đó chuyển sang cân bằng chồng lấp; các dải hồng là single print, vạch xanh là POC, nhãn Open/Close đánh dấu đầu-cuối phiên"
  width="1600"
  height="900"
/>

Mẹo nhìn nhanh: chữ trong VA được vẽ đậm, chữ ngoài VA vẽ mờ — liếc độ đậm nhạt là thấy vùng chấp nhận nằm đâu. Bật `POC` → `Extend` trong bảng `Lines & labels`: các đường POC song song đi lên là uptrend value, đi ngang đan xen là balance.

### Gộp nhiều phiên thành composite

Khi 3–5 phiên liền nhau có VA chồng lấp, hãy gộp chúng thành **một composite duy nhất**: chuột phải lên profile → `Merge with next profile`, tách ra bằng `Split profile`. Composite giữ ngày của phiên đầu tiên, chữ cái chạy tiếp nối, và cho bạn **một POC, một VA duy nhất của cả vùng cân bằng** — đó mới là mốc để giao dịch biên.

Ví dụ: 5 phiên 22–26/09/2026 gộp lại thành một composite 975 TPO với POC 84.000 và VA 83.100–85.600.

<img
  src="/assets/blog/tpo-trading/tpo-trading-composite.png"
  alt="Composite từ 5 phiên 22–26/09/2026 gộp lại (975 TPO, POC 84.000, VA 83.100–85.600): một profile rộng duy nhất thay cho 5 profile ngày chồng lấp, cửa sổ 22/09–01/10/2026"
  width="1600"
  height="900"
  loading="lazy"
/>

### Bối cảnh tuần với `1W · 1D`

Day trader sống bằng `1D · 30m`, nhưng swing trader nên mở thêm preset `1W · 1D`: mỗi profile là một tuần, mỗi chữ cái là một ngày. Quy tắc duy nhất: **đừng mua dưới VAL tuần khi value tuần đang dịch xuống, đừng bán trên VAH tuần khi value tuần đang dịch lên**.

<img
  src="/assets/blog/tpo-trading/tpo-trading-weekly.png"
  alt="Biểu đồ TPO BTCUSDT preset 1W · 1D: 13 profile tuần từ giữa tháng 7 đến đầu tháng 10/2026, mỗi chữ cái là một ngày giao dịch, dùng để xác định value khung lớn trước khi chọn điểm vào khung ngày"
  width="1600"
  height="900"
  loading="lazy"
/>

---

## 3. Loại ngày (Day types)

Chart tự gắn cho mỗi phiên một trong 4 nhãn — và cách phân loại **không giống sách giáo khoa**, nên cần hiểu đúng cơ chế.

### App phân loại như thế nào

Với mỗi profile, app tính `d = tổng số TPO / số TPO trên hàng POC` (POC càng béo thì `d` càng nhỏ), rồi so với trung bình và độ lệch chuẩn của **toàn bộ các profile đang tải trên chart** (làm tròn xuống số nguyên):

- **Trend Distribution Day** (`Trend Dist`): `d` từ trung bình đến dưới trung bình + 1 độ lệch chuẩn.
- **Normal Variation Day** (`Normal Var`): `d` từ trung bình − 1 độ lệch chuẩn đến dưới trung bình.
- **Neutral Day** (`Neutral`): `d` dưới trung bình − 1 độ lệch chuẩn (POC béo nhất).
- **Trend Day** (`Trend`): các trường hợp còn lại, tức `d` từ trung bình + 1 độ lệch chuẩn trở lên (POC mỏng nhất so với cả phiên).

Bật `Session header` trong cài đặt để thấy nhãn ngay trên đầu mỗi profile, dạng `Trend · 277 · P+100` (loại ngày · tổng TPO · session power). Hai hệ quả quan trọng: (1) nhãn **phụ thuộc vào số phiên đang tải** — đổi range là nhãn của cùng một phiên có thể đổi; (2) phiên đang diễn ra (`developing`) **đổi nhãn liên tục** theo từng block mới. Đừng kết luận vội từ nhãn của phiên chưa đóng cửa.

### Trend Day: đi theo, đừng chặn đầu

Ngoại hình: profile mỏng và dài, POC lệch hẳn một phía, range rộng gấp nhiều lần ngày thường, rotation factor (`RF:`) lớn cùng dấu với hướng đi. Ví dụ phiên 21/09/2026: nhãn `Trend · 277 · P+100`, POC 81.500 kẹt dưới đáy, VA 80.800–85.900, `RF: +21`, `Ext: ↑C ↓D`. Cách trade: **không fade** — vào theo hướng mở rộng khi giá test lại biên IB đã phá, stop ở đầu kia của IB, mục tiêu là các mốc `IB extensions (50–200%)`.

<img
  src="/assets/blog/tpo-trading/tpo-trading-trend-day.png"
  alt="Các phiên 19–24/09/2026, nổi bật phiên Trend Day 21/09 (nhãn Trend · 277 · P+100): profile mỏng dài từ 80.850 lên 87.396, POC 81.500 kẹt dưới đáy, VA 80.800–85.900"
  width="1600"
  height="900"
  loading="lazy"
/>

### Trend Distribution Day: xu hướng có giằng co

Ngoại hình: profile vẫn dịch chuyển có hướng nhưng POC béo hơn — ngày vừa trend vừa rotation. Ví dụ phiên 22/09 ngay sau Trend Day: `Trend Dist · 222 · P+33`, VA 85.500–86.300 vẫn cao hơn hẳn VA hôm trước nhưng giá đóng cửa 86.209 gần giữa phiên. Cách trade: vẫn ưu tiên hướng dịch chuyển của VA, nhưng **cho phép fade ở biên composite** và giảm kỳ vọng range.

### Normal Variation Day: ngày đấu giá chuẩn, fade hai đầu

Ngoại hình: profile cân đối, VA nằm gần VA hôm qua, range vừa phải, POC gần giữa. Ví dụ phiên 10/10/2026: `Normal Var · 94 · P+33`, giá chỉ đi 82.546 → 83.173, VA 82.700–83.000 chồng gần khít lên VA các phiên trước, đồng thời có cả vạch poor high và poor low đỏ ở hai cực. Cách trade: **bán gần VAH, mua gần VAL**, stop ngoài cực phiên một khoảng đệm bằng độ cao hàng giá, mục tiêu là POC rồi đến biên đối diện.

<img
  src="/assets/blog/tpo-trading/tpo-trading-neutral-day.png"
  alt="Các phiên 08–12/10/2026, nổi bật phiên 10/10 (nhãn Normal Var · 94 · P+33): profile gọn 82.546–83.173, VA 82.700–83.000 chồng lên value các phiên trước, vạch đỏ poor high/poor low ở cả hai cực phiên"
  width="1600"
  height="900"
  loading="lazy"
/>

### Neutral Day: POC béo, biên là tất cả

Ngoại hình: POC cực béo (`d` thấp nhất vùng), giá xoay quanh giữa phiên, đóng cửa gần giữa range. Ví dụ 26/09/2026: `Neutral · 105 · P+56`, range chỉ 83.798–84.474, POC 84.000 ngay giữa. Cách trade: biên IB chính là biên giao dịch — mua IB low / bán IB high, stop ngoài IB, **không kỳ vọng breakout**.

### Các loại ngày chỉ mang tính khái niệm

Sách Dalton còn mô tả Normal Day, Double Distribution hay Non-Trend Day — **chart không tự gắn các nhãn này**, nên hãy dùng chúng như ngôn ngữ mô tả chứ không phải tín hiệu. Nếu thấy profile có hai bướu TPO rõ rệt trong một phiên `Trend Dist` hay `Normal Var`, hãy đọc nó như "thị trường đang thương lượng giữa hai vùng chấp nhận" và giao dịch vùng giữa hai POC như một biên tạm.

---

## 4. Kiểu mở cửa (Opening types)

App **không tự gắn nhãn kiểu mở cửa** — bốn kiểu dưới đây là kỹ năng đọc chart bằng mắt, dựa vào các block đầu phiên (chữ A, B, C…) và vùng IB (mặc định 2 block đầu, chỉnh qua `IB blocks`). Với preset `1D · 30m` trên crypto, IB là 00:00–01:00 UTC; với `1H · 5m`, IB chỉ là 10 phút đầu giờ.

- **Open Drive:** mở cửa và đi thẳng một hướng, block A gần như là cực của cả phiên, range extension xuất hiện sớm. Ví dụ 21/09: mở 81.178 đúng bằng đáy phiên, `Ext: ↑C` — phe mua cầm lái từ phút đầu.
- **Open Test Drive:** mở cửa rồi đi **ngược** một đoạn ngắn để test một mốc tham chiếu (cực hoặc biên VA hôm qua), bị từ chối ở đó, rồi quay đầu và drive mạnh theo hướng ngược lại, không quay về giá mở nữa. Khác Open Drive ở chỗ có một nhịp "kiểm tra" trước khi chạy; mốc bị test chính là điểm vô hiệu tự nhiên.
- **Open Rejection Reverse:** mở ngoài một phía, chạy thêm, rồi đảo ngược toàn bộ xuyên qua IB sang phía đối diện. Nhận biết: extension xuất hiện ở phía mở cửa trước, sau đó giá cắt qua cả IB high lẫn IB low và đóng cửa phía đối diện. Dữ liệu mẫu kỳ này không có ví dụ textbook-clean cho kiểu này — đừng cố gán nhãn khi structure không rõ.
- **Open Auction (trong vùng hoặc ngoài vùng):** mở cửa rồi đấu giá hai chiều quanh giá mở — trong vùng VA hôm qua (ngày cân bằng, fade biên) hoặc ngoài vùng (chờ xem giá có quay lại VA không — tiền đề của setup 80% rule). Ví dụ 31/08: mở 77.682 **dưới** VAL hôm trước (77.900), rồi quay vào trong.

---

## 5. Setup giao dịch cụ thể

Mỗi setup tuân thủ cùng một template: **Bối cảnh → Điều kiện vào lệnh → Điểm vô hiệu (stop) → Mục tiêu tham chiếu → Cách nhìn trên chart pnfTrading → Lỗi thường gặp**.

### Setup 1 — 80% rule: mở ngoài VA rồi quay vào

**Bối cảnh.** Giá mở cửa ngoài Value Area hôm qua (trên VAH hoặc dưới VAL) nhưng không đi tiếp, rồi quay lại.

**Điều kiện vào lệnh.** Sau khi mở ngoài VA, có **hai block liên tiếp quay vào trong VA** rồi đi tiếp về phía biên đối diện thì vào theo hướng quay lại. Đây là một heuristic nổi tiếng trong giới Market Profile — hãy coi "80%" như tên gọi truyền miệng, **không phải tỷ lệ thắng đã được đo đạc**.

**Điểm vô hiệu (stop).** Ngoài cực của nhịp quay lại (với ví dụ dưới: dưới đáy các block đầu phiên), cộng một khoảng đệm bằng độ cao hàng giá.

**Mục tiêu tham chiếu.** Biên VA đối diện của phiên hôm qua.

**Cách nhìn trên chart pnfTrading.** Bật `VAH`/`VAL` kèm `Show` + `Extend` để đường VA hôm qua kéo sang phải; bật `Open / close marks` để thấy nhãn Open nằm ngoài đường. Ví dụ phiên 31/08/2026 (`Trend · 205 · P+33`): mở 77.682 dưới VAL 30/08 (77.900), hai block A–B quay vào trong VA, giá đi tiếp lên đóng cửa 78.581 áp sát VAH 78.900.

**Lỗi thường gặp.** Vào lệnh ngay block đầu tiên chạm lại VA (quy tắc đòi hai block liên tiếp có lý do); và tin "80%" là xác suất thống kê — nó không phải.

<img
  src="/assets/blog/tpo-trading/tpo-trading-80-rule.png"
  alt="Các phiên 30/08–02/09/2026 với đường VAH/VAL của phiên 30/08 kéo dài sang phải: phiên 31/08 mở 77.682 dưới VAL (77.900), hai block đầu quay vào trong VA rồi đi tiếp về biên đối diện, đóng cửa 78.581"
  width="1600"
  height="900"
  loading="lazy"
/>

### Setup 2 — Fade biên VA trong ngày cân bằng

**Bối cảnh.** Phiên `Normal Var` hoặc `Neutral`, VA chồng lấp lên value hôm qua, chưa có range extension rõ ràng.

**Điều kiện vào lệnh.** Bán khi giá chạm VAH/poor high, mua khi giá chạm VAL/poor low — và chỉ vào khi block đóng cửa quay đầu, không vào bằng lệnh chờ mù.

**Điểm vô hiệu (stop).** Ngoài cực phiên (poor high/low) một khoảng đệm bằng độ cao hàng giá; nếu giá đóng cửa một block 30m ngoài biên kèm extension thì phiên đã chuyển tính cách — thoát, đừng gồng.

**Mục tiêu tham chiếu.** POC trước, rồi biên VA đối diện.

**Cách nhìn trên chart pnfTrading.** `Session header` để xác nhận loại ngày (`Normal Var · 94 · P+33` của phiên 10/10/2026: giá 82.546–83.173, VA 82.700–83.000); bật `Poor high` / `Poor low` để lấy vạch đỏ làm mốc fade.

**Lỗi thường gặp.** Fade trong Trend Day (biên hôm qua không còn là tường đỡ); fade khi VA đang migrate có hướng (đó là imbalance, xem mục 2).

### Setup 3 — IB breakout kèm range extension

**Bối cảnh.** Giá phá vỡ IB high hoặc IB low, block phá vỡ để lại range extension (tooltip `Ext:` xuất hiện chữ cái).

**Điều kiện vào lệnh.** Vào theo hướng phá khi block phá vỡ **đóng cửa ngoài IB**.

**Điểm vô hiệu (stop).** Đầu IB bên kia (breakout thất bại quay vào trong IB là tín hiệu ngược cần thoát ngay).

**Mục tiêu tham chiếu.** Các mốc `IB extensions (50–200%)` — bật toggle này trong cài đặt để chart vẽ sẵn 4 vạch đứt mỗi phía.

**Cách nhìn trên chart pnfTrading.** Vạch IB đặc bên trái mỗi profile (mặc định bật qua `Initial balance`) + toggle `IB extensions (50–200%)`; tooltip `Ext:` cho biết chữ cái phá vỡ đầu tiên. Ví dụ 21/09: IB 81.178–81.849 (rộng 671), các mốc phía trên là 82.185 / 82.520 / 82.856 / 83.191 — giá lên tới 87.396, vượt xa cả mốc 200%.

**Lỗi thường gặp.** Đuổi theo block phá vỡ khi nó chưa đóng cửa (râu quét ngoài IB trong ngày cân bằng rất nhiều); đặt mục tiêu xa hơn mốc 200% ngay từ đầu thay vì chốt từng phần.

<img
  src="/assets/blog/tpo-trading/tpo-trading-ib-extensions.png"
  alt="Phiên Trend Day 21/09/2026 với IB extensions (50–200%) được bật: các vạch đứt mở rộng phía trên IB (81.178–81.849) đều bị giá vượt qua trong phiên; dải hồng là single print còn kéo dài sang phải"
  width="1600"
  height="900"
  loading="lazy"
/>

### Setup 4 — Quay lại poor high / poor low

**Bối cảnh.** Một phiên cũ để lại poor high hoặc poor low (vạch đỏ), giá nhiều phiên sau quay lại đúng vùng đó.

**Điều kiện vào lệnh.** Chờ phản ứng tại vùng poor: nếu xuất hiện excess (giá bị đẩy ngược) thì vào theo hướng phản ứng; nếu giá **đóng cửa xuyên qua** vùng poor thì không fade nữa mà đi theo hướng xuyên.

**Điểm vô hiệu (stop).** Ngoài cực poor một khoảng đệm hàng giá.

**Mục tiêu tham chiếu.** POC hoặc VA edge gần nhất về phía hướng vào lệnh.

**Cách nhìn trên chart pnfTrading.** Bật `Poor high` / `Poor low` kèm `Extend` để đường đỏ kéo sang phải tới khi bị chạm — đường nào còn kéo dài là vùng chưa ai "làm nốt". Hai ví dụ thật: poor high 81.400 của phiên 20/09 bị phiên 21/09 xuyên lên; poor low 82.500 của phiên 28/09 bị phiên 08/10 xuyên xuống sau 10 phiên.

**Lỗi thường gặp.** Đặt lệnh chờ (limit) mù quáng tại mọi vạch poor mà không chờ phản ứng — vạch poor là nơi **biến động xảy ra**, không phải nơi giá chắc chắn quay đầu.

### Setup 5 — Single print làm hỗ trợ/kháng cự cho tới khi bị lấp

**Bối cảnh.** Dải single print (các hàng chỉ có 1 TPO) là vùng giá bị "bỏ qua" trong phiên nhanh — lần quay lại đầu tiên thường có phản ứng.

**Điều kiện vào lệnh.** Fade ở biên dải single print ở lần chạm đầu tiên, khi block đóng cửa quay đầu.

**Điểm vô hiệu (stop).** Ngoài biên dải một khoảng đệm hàng giá — xuyên qua dải nghĩa là vùng đã được lấp, premise hết hiệu lực.

**Mục tiêu tham chiếu.** POC hoặc biên VA gần nhất.

**Cách nhìn trên chart pnfTrading.** Dải hồng chính là single print (`Single prints` mặc định đã bật `Show` + `Extend` nên dải tự kéo sang phải **cho tới phiên lấp đầy nó thì dừng**). Ví dụ cửa sổ 18–25/09/2026: dải 82.300–83.600 từ phiên 21/09 dừng ở phiên 23/09 (đã lấp — hết tác dụng), trong khi dải 78.500–79.900 từ phiên 18/09 vẫn còn mở.

**Lỗi thường gặp.** Coi một dải đã bị lấp là kháng cự/hỗ trợ (nhìn dải hồng mà không để ý nó đã dừng ở phiên nào).

<img
  src="/assets/blog/tpo-trading/tpo-trading-single-prints.png"
  alt="Các phiên 18–25/09/2026, nổi bật phiên Trend Day 21/09: các dải hồng là single print — dải quanh 82.300–83.600 từ phiên 21/09 kết thúc ở phiên 23/09 vì đã được lấp đầy"
  width="1600"
  height="900"
  loading="lazy"
/>

### Setup 6 — Naked POC như nam châm và mục tiêu

**Bối cảnh.** POC của một phiên cũ chưa từng bị phiên nào sau đó chạm vào (naked POC) là vùng chấp nhận "cô đơn" — giá có xu hướng tìm về đó.

**Điều kiện vào lệnh.** Khi giá tiến về một naked POC, chờ phản ứng: bật lên từ POC (vào mua) hoặc xuyên qua kèm đóng cửa dứt khoát (đi theo hướng xuyên).

**Điểm vô hiệu (stop).** Ngoài POC một khoảng đệm hàng giá, hoặc ngoài cực của nhịp phản ứng thất bại.

**Mục tiêu tham chiếu.** Với lệnh bật lên: biên VA hiện tại; với lệnh đi theo sau khi xuyên: naked POC cũ tiếp theo trên đường đi.

**Cách nhìn trên chart pnfTrading.** Bật `POC` → `Extend`: đường POC đứt nét xanh kéo sang phải tới đúng phiên chạm vào thì dừng. Ví dụ cửa sổ 19/09–08/10/2026: POC 81.500 của phiên 21/09 và POC 80.400 của phiên 20/09 treo suốt 17–18 phiên, rồi cùng bị phiên Trend Day giảm 08/10 chạm tới.

**Lỗi thường gặp.** Mua đón đầu naked POC cách xa hàng nghìn giá; giữ lệnh thua với lý do "POC chưa chạm" mà bỏ qua stop.

<img
  src="/assets/blog/tpo-trading/tpo-trading-naked-poc.png"
  alt="Các phiên 19/09–08/10/2026 với đường POC kéo dài (Extend) bật: các đường xanh đứt nét từ POC phiên 20–21/09 treo suốt nhiều phiên rồi cùng bị phiên giảm 08/10 chạm tới"
  width="1600"
  height="900"
  loading="lazy"
/>

### Setup 7 (tùy chọn) — LVN là vùng di chuyển nhanh

**Bối cảnh.** LVN (low-volume node) là hàng giá mỏng kẹp giữa các hàng béo — vùng ít đấu giá hai chiều nên giá thường **đi xuyên nhanh** thay vì xoay trở.

**Điều kiện vào lệnh.** Không vào lệnh _tại_ LVN để ăn phản ứng; thay vào đó, khi giá tiến vào LVN thì **kỳ vọng di chuyển nhanh tới cụm TPO béo tiếp theo** — dời mục tiêu ra xa, thắt stop về entry sớm, hoặc chờ giá xuyên xong mới vào theo hướng xuyên ở phía bên kia.

**Điểm vô hiệu (stop).** Như setup đi kèm (fade hay breakout), nhưng thu hẹp thời gian chịu đựng: kẹt lâu trong LVN mà không đi là dấu hiệu premise sai.

**Mục tiêu tham chiếu.** Cụm hàng béo gần nhất phía bên kia LVN, hoặc biên VA.

**Cách nhìn trên chart pnfTrading.** Bật `Low-volume nodes (LVN)` để vẽ đường đứt nét xanh ngọc ngang profile; đọc giá trị chính xác từng node trong tooltip dòng `LVN:`. Bật thêm `Balance target` để có đường tím đứt nét kèm nhãn `BT` — mục tiêu cân bằng của phiên (phản chiếu phía dài hơn của range qua POC): giá về BT trong ngày cân bằng là điểm chốt lời từng phần hợp lý, không phải điểm vào lệnh mới.

**Lỗi thường gặp.** Đặt kỳ vọng phản ứng (bounce) tại LVN như với POC — LVN là vùng giá _lướt qua_, không phải vùng giá _đồng thuận_.

### Setup 8 (tùy chọn) — Power và IB power làm bộ lọc xác nhận

**Bối cảnh.** Mỗi phiên có hai điểm số trong tooltip: `Power:` (−100…+100, so VA/POC/extreme/close với phiên trước) và `IB power:` (sức mạnh của riêng 2 block đầu so với value hôm qua, có tính cả khối lượng IB nên có thể vượt ±100).

**Điều kiện dùng làm bộ lọc.** Ưu tiên lệnh cùng hướng với cả hai điểm số khi chúng đồng thuận; giảm size hoặc đứng ngoài khi hai điểm số **trái dấu nhau**. Ví dụ 21/09: `Power: +100`, `IB power: +125` — đồng thuận tăng cực mạnh, ủng hộ mọi setup mua. Ngược lại 31/08: `Power: +33` nhưng `IB power: −108` — giá hồi nhưng IB yếu hẳn so với value hôm qua, nên setup mua hôm đó chỉ đáng size nhỏ và mục tiêu gần.

**Cách nhìn trên chart pnfTrading.** Tooltip dòng `Power:` / `IB power:`, hoặc bật `Session header` để thấy power ngay trên đầu profile (`P+100`).

**Lỗi thường gặp.** Lấy power của phiên **đang diễn ra** để kết luận xu hướng — điểm số được tính lại sau mỗi block mới. Chỉ dùng power của phiên đã đóng cửa làm bộ lọc cho phiên sau.

<img
  src="/assets/blog/tpo-trading/tpo-trading-lvn-bt.png"
  alt="Các phiên 08–12/10/2026 với Low-volume nodes và Balance target được bật: đường tím đứt nét kèm nhãn BT là mục tiêu cân bằng của từng phiên, đường xanh đứt là LVN, nhãn đầu phiên cho thấy loại ngày và power"
  width="1600"
  height="900"
  loading="lazy"
/>

---

## 6. Kết hợp TPO với P&F trên pnfTrading

TPO trả lời "giá trị đang ở đâu", P&F trả lời "xu hướng và mục tiêu giá là gì" — ghép hai khung này lại theo đúng thế mạnh của mỗi bên:

- **P&F định hướng, TPO chọn vị trí:** khi chart P&F cho xu hướng tăng (cột X) kèm mục tiêu giá V-Count phía trên (xem [Hướng dẫn sử dụng biểu đồ P&F](/guide/point-and-figure/point-and-figure-chart-guide/)), chuyển sang TPO chờ giá hồi về VAL của composite hoặc naked POC gần nhất.
- **TPO định biên, P&F xác nhận phá vỡ:** vùng cân bằng nhiều phiên trên TPO (VA chồng lấp) tương ứng với vùng giằng co trên P&F; khi TPO xuất hiện Trend Day kèm range extension phá IB, sang P&F kiểm tra cột phá vỡ để quyết định có đi theo hay không.
- **Hội tụ mục tiêu:** naked POC của TPO trùng với vùng kháng cự/hỗ trợ trên P&F (đỉnh/đáy cột cũ, đường trendline) là vùng đáng chú ý gấp đôi.

---

## 7. Quản trị rủi ro và nhật ký giao dịch

Setup đẹp mà size sai thì vẫn cháy tài khoản. Ba nguyên tắc gắn trực tiếp với cấu trúc TPO:

1. **Stop theo cấu trúc, size theo stop.** Mọi setup trên đều cho stop cấu trúc (ngoài biên VA/IB/poor/SP band + đệm một hàng giá). Lấy số tiền chấp nhận mất cho một lệnh chia cho khoảng cách stop để ra khối lượng — VA càng rộng thì size càng nhỏ. Đừng làm ngược: chọn size trước rồi nhét stop cho vừa.
2. **Biết khi nào không giao dịch.** Đứng ngoài khi: nhiều phiên liền VA chồng khít mà biên ngày càng hẹp (balance sắp vỡ nhưng chưa biết hướng); phiên developing mới đi được vài block (nhãn loại ngày còn đổi); phiên có tổng TPO quá thấp so với bình thường (ví dụ phiên 10/10 chỉ 94 TPO so với 277 của phiên trend).
3. **Ghi nhật ký theo ngôn ngữ TPO.** Mỗi lệnh ghi 5 dòng: loại ngày, quan hệ VA, kiểu mở cửa, setup số mấy, và power/IB power lúc vào. Sau 20–30 lệnh, bạn sẽ biết mình hợp với fade ngày cân bằng hay đu trend ngày mất cân bằng.

Checklist trước mỗi lệnh:

- [ ] Loại ngày hôm nay là gì, và phiên đã đóng cửa chưa?
- [ ] VA hôm nay quan hệ thế nào với VA hôm qua?
- [ ] Kiểu mở cửa là gì — giá đang ở trong hay ngoài VA hôm qua?
- [ ] Setup nào đang kích hoạt, stop cấu trúc ở đâu, khoảng cách stop có vừa với size cho phép không?
- [ ] Power và IB power có ủng hộ hướng lệnh không?
- [ ] Mục tiêu tham chiếu đầu tiên là gì, và tỷ lệ lời/lỗ có đáng không?

---

## 8. Câu hỏi thường gặp

**TPO có dùng được cho crypto giao dịch 24/7 không?**
Được — đó là lý do chart có preset phiên `Auto`: với BTCUSDT (nguồn BINANCE), app tự dùng phiên crypto 24h, cắt phiên theo ngày UTC 00:00–24:00. Các ví dụ trong bài đều là phiên UTC như vậy.

**Chứng khoán Việt Nam nghỉ trưa thì TPO xử lý thế nào?**
Preset `HOSE / HNX / UPCoM` định nghĩa đúng hai đoạn 09:00–11:30 và 13:00–14:45 (giờ TP.HCM): khung nghỉ trưa không tốn chữ cái nào — block sáng là A–E, block đầu giờ chiều là F.

**Day trading và swing thì dùng preset nào?**
Trong ngày: `1H · 5m` hoặc `4H · 15m` cho profile theo giờ với block nhỏ (lưu ý IB lúc này chỉ còn 10–30 phút đầu). Swing vài ngày đến vài tuần: `1D · 30m` mặc định; nhìn xa hơn thì `1W · 1D` để đặt value tuần làm khung. Đổi preset là đổi cả ý nghĩa IB, VA và loại ngày — đừng bê nguyên stop của khung này sang khung khác.

**Vì sao loại ngày (day type) cứ đổi liên tục trong phiên?**
Vì phiên đang diễn ra được tính toán lại sau mỗi block mới. Quy tắc: chỉ dùng nhãn của phiên **đã đóng cửa**.

**Nên dùng VA theo TPO count hay theo volume?**
Mặc định chart dùng `TPO count` (mỗi block một phiếu cho mỗi hàng giá nó chạm tới) — ổn định và đúng tinh thần "thời gian là giá trị". Chế độ `Volume (estimate)` trong `Value area basis` chỉ là ước lượng (chia đều volume cây nến cho các hàng nó quét qua, vì không có dữ liệu tick thật): khi POC theo volume (`vPOC:`) lệch xa POC theo TPO, nghĩa là tiền thật và thời gian đang không đồng thuận — hạ kỳ vọng và giảm size.

**Vì sao đường POC kéo dài (Extend) có đường dừng sớm, có đường dài?**
Đường extend dừng ở **phiên đầu tiên chạm vào mức giá đó** (kể cả chỉ chạm râu). Đường nào còn kéo tới tận mép phải chart là naked POC — xem setup 6.

---

## 9. Xem thêm

- [Hướng dẫn sử dụng biểu đồ TPO (Market Profile)](/guide/indicators/tpo-market-profile-guide/) — mở chart, đọc profile và chỉnh từng cài đặt.
- [Hướng dẫn sử dụng biểu đồ Point & Figure](/guide/point-and-figure/point-and-figure-chart-guide/) — thao tác P&F trên app, từ Box Size tới mục tiêu giá.
- [Point & Figure là gì?](/guide/basics/what-is-pnf/) — nguyên lý cột X/O và vì sao P&F bỏ trục thời gian.
- [Tự mở chart TPO](/chart/) — đổi preset phiên và xem value migration trên dữ liệu thật.
- [Công cụ Point & Figure](/tools/point-and-figure/) — bộ lọc cổ phiếu kèm mẫu hình và tín hiệu.

---

_Bài viết phục vụ mục đích giáo dục, không phải lời khuyên đầu tư. Cấu trúc quá khứ (value migration, poor high/low, naked POC…) mô tả nơi đấu giá từng diễn ra, không bảo đảm giá tương lai sẽ phản ứng tương tự. Mọi setup đều có điểm vô hiệu — hãy luôn giao dịch với stop và khối lượng đã tính trước._
