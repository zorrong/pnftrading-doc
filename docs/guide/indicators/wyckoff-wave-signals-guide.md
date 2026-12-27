---
title: "Hướng dẫn sử dụng Wyckoff Wave Signals"
description: "Chia giá thành sóng Weis, đọc volume và delta từng sóng, nhận diện Spring, UpThrust, Three Stooges cùng sàn trần trên chart nến pnfTrading."
date: 2026-10-26
sidebar:
  order: 22
  label: "Wyckoff Wave Signals"
lastUpdated: 2026-12-20
---
![Hướng dẫn sử dụng Wyckoff Wave Signals](/assets/blog/wyckoff-wave/wyckoff-btcusdt-1d.png)

**Wyckoff Wave Signals** là chỉ báo trên chart nến của pnfTrading, chia diễn biến giá thành từng **sóng Weis** rồi cộng volume, ước lượng lượng mua/bán và tính delta cho từng sóng. Thay vì nhìn từng cây nến rời rạc, bạn nhìn cả một nhịp đẩy và nhịp hồi như một đơn vị, để trả lời câu hỏi quen thuộc của phương pháp Wyckoff: **nỗ lực bỏ ra có tương xứng với kết quả đạt được không?**

Bài này là hướng dẫn **dùng chỉ báo trên app**: bật ở đâu, chỉnh từng tùy chọn ra sao, đọc các nhãn tín hiệu thế nào và áp dụng vào một quy trình 5 bước. Phần lý thuyết Wyckoff đầy đủ không nằm trong phạm vi bài viết; chỉ báo này lấy cảm hứng từ phương pháp sóng Weis/Wyckoff và diễn giải các ngưỡng theo cách của pnfTrading.

---

## 1. Chỉ báo này làm gì

Mỗi khi giá đảo chiều đủ mạnh, sóng hiện tại kết thúc và một sóng mới bắt đầu. Chỉ báo nối các đỉnh/đáy đó bằng một đường zigzag, rồi gắn vào cuối mỗi sóng hai dòng số: **tổng volume** của sóng và **delta** của sóng. Toàn bộ nến nằm trong sóng đều được cộng dồn, nên một sóng càng dài và càng nhiều nến thì volume càng lớn.

| Thành phần của một sóng | Ý nghĩa |
| --- | --- |
| **Volume** | Tổng khối lượng của mọi nến trong sóng |
| **Buy / Sell volume** | Phần volume được ước lượng là mua và phần là bán (xem cảnh báo bên dưới) |
| **Delta** | Buy volume − Sell volume; dương là bên mua chiếm ưu thế, âm là bên bán |
| **Delta %** | Delta chia cho volume của sóng |
| **Length** | Độ dài sóng tính bằng giá (khoảng cách đỉnh–đáy) |
| **Time** | Số nến của sóng |
| **E/R** | Volume chia cho độ dài, tức nỗ lực trên mỗi đơn vị giá |

Cách đọc cốt lõi là đặt **nỗ lực** cạnh **kết quả**:

- Một sóng đẩy rất dài nhưng volume và delta nhỏ hơn sóng trước cho thấy lực đẩy đang yếu đi, dù giá vẫn đi xa.
- Một sóng hồi ngắn nhưng ngốn rất nhiều volume cho thấy lực ngược chiều đang bị hấp thụ: bên kia đã cố đẩy giá mà không đi được bao nhiêu.
- Volume và thời gian là **nỗ lực**; độ dài sóng là **kết quả**. Đây là lý do chỉ báo cho chọn độ dài và E/R làm chỉ số hiển thị, không chỉ volume.

> **Mua/bán ở đây là ước lượng, không phải dữ liệu khớp lệnh thật.** Nến không chứa thông tin giao dịch nào diễn ra ở giá bid hay giá ask. Chỉ báo suy ra phần mua/bán từ hình dạng nến: thân nến có trọng số gấp đôi râu (3 so với 1,5 cho mỗi đơn vị giá), thân nến tăng được tính 65% là mua (thân giảm 35%), râu trên 30% là mua và râu dưới 70% là mua. Delta vì thế chỉ là **chỉ báo hướng**, không phải số liệu khớp lệnh chính xác.

Hệ quả thực tế: các tín hiệu dựa trực tiếp vào delta — đặc biệt là `BI`/`SI` và `NS`/`ND` — chỉ nên đọc như **gợi ý**, không phải bằng chứng. Một cây nến có râu dài có thể khiến chỉ báo ước lượng lệch hẳn về một phía. Chỉ báo không thay thế được dữ liệu tick có phía mua/bán; nó chỉ tận dụng tối đa thứ mà dữ liệu nến có.

---

## 2. Bật chỉ báo

Chỉ báo chỉ có trên **chart nến**, không xuất hiện ở PnF, Footprint hay TPO, và mặc định đang tắt.

1. Mở menu loại biểu đồ trên thanh header (nút đang ghi `PnF`, `Footprint` hoặc `TPO`) và chọn `Candlestick`. Nút trên header rút gọn thành `Candles`.
2. Bấm bánh răng **`Chart Settings`** ở góc trái header.
3. Chuyển sang tab **`Indicators`**, kéo tới mục **`Wyckoff Wave Signals`** và bật công tắc. Các tùy chọn con hiện ra ngay bên dưới.

<img
  src="/assets/blog/wyckoff-wave/wyckoff-settings.png"
  alt="Bảng Chart Config, tab Indicators, mục Wyckoff Wave Signals đang mở với các tùy chọn, chart BTCUSDT khung 30m ngày 26/10/2026"
  width="1200"
  height="1000"
/>

Cài đặt được lưu chung với cấu hình chart, nên khi đổi symbol hay khung thời gian trong phiên làm việc, các lựa chọn của bạn vẫn giữ nguyên. Nếu chỉ muốn xem nến sạch, bạn có thể tắt các lớp khác như `pnfTrading Target` hay `Fair Value Trend` trong cùng tab này; các ảnh trong bài được chụp với hai lớp đó tắt để chỉ báo dễ nhìn hơn.

---

## 3. Các cài đặt

| Tùy chọn | Mặc định | Tác dụng |
| --- | --- | --- |
| **`Waves`** | `ATR reversal` | Cách dựng sóng. `ATR reversal`: sóng kết thúc khi giá quay đầu một đoạn bằng N×ATR(14). `Gann swing`: hai nến đỉnh cao hơn liên tiếp mở sóng lên, hai nến đáy thấp hơn liên tiếp mở sóng xuống, và nến phá đáy/đỉnh khởi đầu sóng thì đảo chiều ngay. Gann cho nhiều sóng nhỏ hơn và bỏ qua `Reversal × ATR`. |
| **`Reversal × ATR`** | `1` | Độ lớn tối thiểu của một nhịp đảo chiều, chỉ dùng với `ATR reversal`. Tăng lên 2–3 để bỏ nhiễu, nhìn cấu trúc lớn; giảm xuống để bắt sóng nhỏ khi giao dịch ngắn hạn. |
| **`Effort`** | `Side volume (default)` | Cơ sở so sánh "nỗ lực" cho tín hiệu Three Stooges. `Side volume` dùng phía chủ động của sóng: volume mua với sóng tăng, volume bán với sóng giảm. `Total volume` dùng tổng volume. `Net delta` dùng delta theo chiều sóng: +delta với sóng tăng, −delta với sóng giảm. |
| **`Signal filter`** | `None` | Lọc tín hiệu theo xu hướng lớn (EMA 200) và độ mạnh xu hướng (ADX 14 > 25). Chi tiết ở bảng dưới. |
| **`Wave labels`** | Bật | Hiện hoặc ẩn hai dòng số ở cuối mỗi sóng. |
| **`Label line 1` / `Label line 2`** | `Volume` / `Delta` | Chọn nội dung hai dòng nhãn trong 6 chỉ số: Volume, Delta, Delta %, Length, Time (bars), E/R (vol ÷ length). Hai dòng có thể trùng nhau. |
| **`Signal labels`** | Bật | Hiện hoặc ẩn toàn bộ nhãn tín hiệu. |
| **`Buy / Sell Imbalance (BI, SI)`** | Bật | Bật/tắt tín hiệu mất cân bằng mua–bán. Khi tắt, loại này không được tính nên cũng không ảnh hưởng số đếm `×2`/`×3`. |
| **`No Supply / No Demand (NS, ND)`** | Tắt | Bật/tắt tín hiệu thiếu cung/thiếu cầu. Mặc định tắt vì nhạy với sai số của delta ước lượng. |
| **`Change of Behavior (CB)`** | Tắt | Bật/tắt tín hiệu thay đổi hành vi. |
| **`Failed signals`** | Bật | Hiện các nhãn đã bị giá phá vỡ dưới dạng mờ và gạch ngang. Tắt để ẩn hẳn các nhãn đó khỏi chart. |
| **`Floors / Ceilings`** | Bật | Hiện hoặc ẩn đường sàn/trần. |
| **`Floor / Ceiling patterns (2F 2C LC HF)`** | Bật | Đánh dấu mẫu sàn/trần bằng thẻ ở đầu đường và nét đậm hơn. |

### Bộ lọc tín hiệu

Bộ lọc dùng **EMA 200** để xác định chiều xu hướng (giá trên EMA là tăng, dưới là giảm) và **ADX 14** để đo độ mạnh (trên 25 là mạnh). Khi chart chưa đủ 200 nến, EMA chưa có nên tín hiệu được giữ nguyên, không bị lọc.

| Bộ lọc | Giữ lại | Hợp với |
| --- | --- | --- |
| `None` | Tất cả tín hiệu | Quan sát, học cách chỉ báo phản ứng |
| `Smart` | Tín hiệu cùng chiều EMA, cộng mọi tín hiệu khi ADX ≤ 25 | Dùng hằng ngày, cân bằng số lượng và chất lượng |
| `Trend following` | Chỉ tín hiệu cùng chiều EMA 200 | Giao dịch thuận xu hướng, chờ điểm vào sau nhịp hồi |
| `Countertrend` | Chỉ tín hiệu ngược chiều EMA và chỉ khi ADX ≤ 25 | Bắt đảo chiều khi xu hướng đang yếu |

### Gợi ý cho cổ phiếu Việt Nam

Với cổ phiếu Việt Nam trên khung **1D**, số sóng thưa hơn nhiều so với chart tick/range của futures. Để cấu trúc dễ đọc, nên thử **`Reversal × ATR` từ 1,5 đến 2** thay vì để mặc định 1: sóng ít hơn, mỗi sóng đại diện cho một nhịp đẩy có ý nghĩa hơn, và các nhãn cũng không chen vào nhau. Đây là điểm xuất phát, không phải con số cố định cho mọi mã — mã thanh khoản thấp có thể cần mức cao hơn, mã biến động mạnh có thể cần thấp hơn.

---

## 4. Đọc các nhãn trên chart

Tín hiệu **mua** là badge màu xanh nằm dưới đáy nến; tín hiệu **bán** là badge màu đỏ nằm trên đỉnh nến. Nhãn được đặt tại **nến xác nhận** — nến mà sóng vừa được xác nhận kết thúc — chứ không phải tại đỉnh/đáy của sóng. Vì vậy nhãn luôn xuất hiện sau khi giá đã quay đầu đủ mức đảo chiều, và không bao giờ nằm ở quá khứ xa hơn thời điểm đó.

Điều quan trọng: **mọi tín hiệu chỉ được tính khi sóng đã xác nhận**, nên một tín hiệu đã hiện sẽ không biến mất hay dời chỗ về sau. Chỉ sóng cuối — vẽ nét đứt và còn đang chạy — mới thay đổi theo giá mới; nhãn volume/delta của nó cũng cập nhật. Đổi lại, tín hiệu đến trễ hơn so với việc đoán đỉnh/đáy: mức `Reversal × ATR` càng lớn thì tín hiệu càng muộn nhưng càng ít nhiễu.

<img
  src="/assets/blog/wyckoff-wave/wyckoff-wave-labels.png"
  alt="VNM.HOSE khung 1 ngày, nhãn volume và delta ở cuối mỗi sóng Weis cùng nhãn tín hiệu, dữ liệu đến 26/10/2026"
  width="1600"
  height="900"
  loading="lazy"
/>

Trong ảnh trên (VNM.HOSE, 1D, `Reversal × ATR` 1,5, để nguyên hai dòng nhãn mặc định), mỗi sóng có hai dòng số: dòng xa đỉnh/đáy hơn là **tổng volume** của sóng (`Label line 1`), dòng sát đỉnh/đáy là **delta** (`Label line 2`). Delta dương hiển thị màu xanh, âm màu đỏ. Nhãn bị ẩn bớt khi các sóng nằm quá sát nhau, vì vậy không phải sóng nào cũng có đủ hai dòng số.

### Bảng tín hiệu

| Nhãn | Ý tưởng | Điều kiện đi kèm | Vô hiệu khi |
| --- | --- | --- | --- |
| **`#`** Three Stooges | Ba sóng cùng chiều liên tiếp có nỗ lực giảm dần: cầu yếu dần trong ba nhịp tăng, hoặc cung cạn dần trong ba nhịp giảm. Tín hiệu đánh ngược chiều ba sóng đó. | Xét ba sóng cùng chiều gần nhất (cách nhau một sóng). "Nỗ lực" theo lựa chọn `Effort`: side volume, tổng volume hoặc net delta. | Giá đóng cửa vượt cực trị của sóng thứ ba (trên đỉnh với tín hiệu bán, dưới đáy với tín hiệu mua). |
| **`[#]`** Three Stooges cùng xu hướng | Như `#`, nhưng ba sóng đang tạo đỉnh cao hơn/đáy cao hơn (mua) hoặc đỉnh thấp hơn/đáy thấp hơn (bán). | Ngoặc vuông xuất hiện khi cấu trúc hai đỉnh và hai đáy gần nhất đồng thuận với chiều tín hiệu. | Như `#`. |
| **`PB`** Effort / Result Pullback | Sóng hồi tốn nhiều volume nhưng đi được ít giá, không tạo cực trị mới: lực ngược chiều bị hấp thụ. Tín hiệu đánh theo hướng ngược lại sóng hồi. | Volume trên mỗi đơn vị giá (E/R) lớn hơn sóng cùng chiều trước, sóng hồi ngắn hơn, không tạo đáy/đỉnh mới, và nến xác nhận đóng cửa vượt qua điểm kết thúc sóng trước. | Giá đóng cửa vượt cực trị của sóng hồi. |
| **`SP`** Spring | Giá chọc thủng nhẹ xuống dưới đáy vùng giá của ba sóng trước rồi bật lên — cú rũ bỏ để gom hàng. Tín hiệu mua. | Độ xuyên thủng không quá 0,5 ATR; volume bán của sóng spring không lớn hơn sóng giảm trước, tức cung đang cạn. | Giá đóng cửa dưới đáy của sóng spring. |
| **`UT`** UpThrust | Ngược với Spring: giá vượt nhẹ lên trên đỉnh vùng ba sóng trước rồi rơi lại — bẫy mua trong vùng phân phối. Tín hiệu bán. | Độ vượt không quá 0,5 ATR; volume mua của sóng upthrust không lớn hơn sóng tăng trước, tức cầu đang yếu. | Giá đóng cửa trên đỉnh của sóng upthrust. |
| **`BI`** Buy Imbalance | Sóng **giảm** nhưng delta dương: giá đi xuống mà lực mua ước lượng vẫn chiếm ưu thế. Gợi ý lực bán đã yếu. Tín hiệu mua. | Delta của sóng đạt ít nhất +5%. | Giá đóng cửa dưới đáy sóng. |
| **`SI`** Sell Imbalance | Sóng **tăng** nhưng delta âm: lực bán ước lượng lấn trong một nhịp tăng. Tín hiệu bán. | Delta của sóng đạt ít nhất −5%. | Giá đóng cửa trên đỉnh sóng. |
| **`NS`** No Supply | Sóng giảm có volume bán nhỏ hơn hẳn mức thường thấy của các sóng giảm trước: cung đã cạn. Tín hiệu mua. | Volume một phía ≤ 0,5 lần trung bình 5 sóng cùng chiều gần nhất; cần đủ 5 sóng mới tính. Mặc định tắt. | Giá đóng cửa dưới đáy sóng. |
| **`ND`** No Demand | Sóng tăng có volume mua nhỏ hơn hẳn các sóng tăng trước: cầu đã cạn. Tín hiệu bán. | Như `NS`, áp dụng cho sóng tăng. Mặc định tắt. | Giá đóng cửa trên đỉnh sóng. |
| **`CB`** Change of Behavior | Một sóng ngược xu hướng bất ngờ lớn nhất trong 10 sóng gần nhất (theo volume hoặc độ dài): hành vi thị trường đã đổi. | Xu hướng được xét trên các sóng **trước** sóng đó, để sóng lớn không tự xóa xu hướng mà nó được so sánh. Mặc định tắt. | Giá đóng cửa vượt cực trị của sóng `CB`. |

Vài lưu ý khi đọc bảng:

- **`SP`/`UT` không phải mọi cú chọc thủng.** Chỉ những cú xuyên qua vùng giá của ba sóng trước với biên độ nhỏ (≤ 0,5 ATR) và volume một phía không tăng mới được tính. Một cú phá vỡ mạnh kèm volume lớn là chuyện khác, không phải spring/upthrust.
- **`BI`/`SI` và `NS`/`ND` là nhóm nhạy nhất** vì phụ thuộc vào delta ước lượng. Ngưỡng 5% và 0,5 lần được đặt để giảm nhiễu, nhưng không loại bỏ được sai số của phép chia mua/bán.
- **`CB` không phải tín hiệu đảo chiều ngay.** Nó chỉ đánh dấu sóng ngược xu hướng lớn bất thường. Cần đọc cùng vị trí: `CB` xuất hiện ngay dưới một trần hoặc trên một sàn đáng tin hơn `CB` xuất hiện giữa vùng trống.

### Cụm tín hiệu `×2` / `×3`

Nhiều tín hiệu cùng phía trên **cùng một sóng** thường đáng chú ý hơn một tín hiệu đơn lẻ, nên chart gộp chúng thành một nhãn xếp chồng. `#·PB×2` là hai tín hiệu, `PB·#·BI×3` là ba. Thứ tự thành phần cố định: `#`, `PB`, `SP`, `UT`, `BI`, `NS`, `ND`, `CB`.

Số đếm chỉ tính các tín hiệu còn lại **sau** bộ lọc, nên đổi `Signal filter` có thể làm `×3` thành `×2`. Nếu ít nhất một tín hiệu trong nhóm là loại cùng xu hướng, cả nhãn được bao trong ngoặc vuông, ví dụ `[#·PB×2]`.

Cụm tín hiệu không phải "ba lần chắc chắn". Đó là ba luật khác nhau cùng đồng ý trên một sóng — một bằng chứng tốt hơn, nhưng vẫn là suy luận từ dữ liệu nến.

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

## 5. Quy trình sử dụng thực tế

Tín hiệu là **điểm để xem xét kỹ**, chưa phải lệnh vào. Một quy trình 5 bước giúp tránh việc thấy nhãn là vào lệnh:

1. **Chọn khung và độ lớn sóng.** Xác định mình đang giao dịch nhịp nào. Với swing trên cổ phiếu Việt Nam, khung 1D và `Reversal × ATR` 1,5–2 là điểm xuất phát hợp lý. Với crypto 4h, mức 1 thường đủ để thấy các nhịp trong vài tuần.
2. **Đọc bối cảnh trước.** Giá đang trên hay dưới EMA 200? Cấu trúc sóng đang tạo đỉnh/đáy cao hơn hay thấp hơn? Sàn gần nhất và trần gần nhất nằm ở đâu? Nếu đang đi ngang giữa hai mức, tín hiệu đảo chiều có nhiều khả năng chỉ là nhiễu.
3. **So nỗ lực với kết quả.** Nhìn chuỗi volume, delta và độ dài sóng. Sóng đẩy dài nhưng volume giảm dần là dấu hiệu lực yếu; sóng hồi ngắn nhưng E/R cao là dấu hiệu lực ngược chiều bị hấp thụ.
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
- **Vùng đáy có cụm tín hiệu mua.** Tại vùng 55.000, chart xuất hiện cụm `#·SP×2` và `BI` ngay trên một sàn. Đây là chỗ ba luật khác nhau cùng đồng ý: spring chọc thủng nhẹ rồi bật lên, Three Stooges cho thấy nỗ lực bán giảm dần, và delta ước lượng nghiêng về mua. Cụm tín hiệu không đảm bảo đáy, nhưng là vùng đáng dừng lại để đọc tiếp.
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

Điểm cần nhớ: cả hai ví dụ đều có tín hiệu đúng và tín hiệu bị phá. Giá trị của chỉ báo không nằm ở việc đoán đúng mọi nhãn, mà ở chỗ nó buộc bạn đặt ra một **điều kiện vô hiệu** rõ ràng trước khi vào lệnh.

---

## 6. Giới hạn và lưu ý rủi ro

- **Delta là ước lượng từ hình dạng nến**, không phải dữ liệu bid/ask. Các tín hiệu `BI`, `SI`, `NS`, `ND` và một phần `#` vì thế có thể sai ngay từ đầu vào. Hãy xem chúng là gợi ý và kiểm tra thêm bằng cấu trúc giá.
- **Phiên ATO/ATC của cổ phiếu Việt Nam.** Khớp lệnh định kỳ đầu phiên và cuối phiên tạo ra những nến volume lớn nhưng không có phía chủ động thật. Trên khung intraday, nến ATO/ATC có thể làm volume và delta của sóng bị lệch; đừng đọc tín hiệu quanh hai phiên này như tín hiệu liên tục.
- **Tín hiệu đến trễ theo thiết kế.** Sóng chỉ được xác nhận khi giá đã quay đầu đủ mức đảo chiều. `Reversal × ATR` càng lớn, tín hiệu càng muộn nhưng càng ít nhiễu.
- **Sóng cuối thay đổi được.** Đường nét đứt và nhãn của nó cập nhật theo giá mới; các sóng đã xác nhận thì cố định.
- **Cần volume đáng tin.** Với mã có volume bằng 0 hoặc dữ liệu volume không đầy đủ, các nhãn volume/delta và mọi tín hiệu dựa trên volume đều mất ý nghĩa.
- **Các ngưỡng là diễn giải của pnfTrading.** Các con số như 0,5 ATR, 1,5 lần volume trung bình, 5% delta hay 10 sóng lookback là ngưỡng của chỉ báo, không phải chuẩn mực công bố của một tổ chức nào.
- **Không có tín hiệu nào là bảo đảm.** Một cụm `×3` vẫn có thể thất bại; một `SP` vẫn có thể bị phá. Luôn dùng dừng lỗ và khối lượng đã tính trước.

_Bài viết phục vụ mục đích giáo dục, không phải khuyến nghị đầu tư. Các tín hiệu mô tả cấu trúc giá đã diễn ra và không bảo đảm kết quả tương lai._

---

## 7. Xem thêm

- [Hướng dẫn sử dụng biểu đồ Point & Figure](/guide/point-and-figure/point-and-figure-chart-guide/) — cách đọc cấu trúc giá theo cột X/O, một góc nhìn bổ sung cho sóng Weis.
- [Hướng dẫn sử dụng biểu đồ TPO (Market Profile)](/guide/indicators/tpo-market-profile-guide/) — đọc vùng giá trị và đấu giá theo thời gian, hữu ích khi kết hợp với sàn/trần.
