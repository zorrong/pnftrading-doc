---
title: "Bài 1: Đọc thị trường bằng sóng — ba quy luật Wyckoff"
description: "So sánh hai con sóng liên tiếp để nhận ra phe nào đang bị cản: ba quy luật Wyckoff, phân biệt nỗ lực (volume, thời gian) với kết quả (độ dài sóng) trên chart nến pnfTrading."
date: 2027-01-01
lastUpdated: 2027-01-01
sidebar:
  order: 23
  label: "Wyckoff Wave · 1. Đọc sóng & 3 quy luật"
---

Sau khi đọc xong bài này, bạn sẽ biết cách **nhìn giá như một chuỗi sóng nối tiếp nhau**, đặt hai con sóng cạnh nhau và chỉ ra được phe nào đang làm chủ, phe nào đang bị chặn lại.

> Chuỗi 6 bài này hướng dẫn cách đọc thực tế cho người đã quen xem nến nhưng mới tiếp cận phân tích sóng Wyckoff. Danh sách đầy đủ từng tuỳ chọn cài đặt nằm tại [Hướng dẫn sử dụng Wyckoff Wave Signals](/guide/indicators/wyckoff-wave-signals-guide/).

---

## 1. Vì sao đọc theo sóng thay vì từng nến lẻ?

Trên biểu đồ nến thường, một cây nến ngược chiều dài dễ làm người xem tưởng xu hướng đã gãy. Thực tế, thị trường vận động như trò kéo co: đẩy một nhịp, hồi một nhịp rồi mới quyết định đi tiếp hay đảo chiều.

**Wyckoff Wave Signals** trên biểu đồ nến pnfTrading gom các nến cùng nhịp thành **một con sóng** bằng đường nối zigzag, rồi cộng dồn khối lượng (`volume`) và chênh lệch mua/bán (`delta`) của cả con sóng. Nhờ đó bạn lọc bớt nhiễu từng nến và trả lời thẳng: **cả đợt đẩy giá vừa rồi tốn bao nhiêu lực và đi được bao xa?**

Chỉ sóng vẽ **nét liền** mới đã được xác nhận sau khi giá đảo chiều đủ ngưỡng cài đặt. Sóng cuối cùng vẽ **nét đứt** vẫn đang chạy và còn cập nhật theo giá mới.

---

## 2. Ba quy luật Wyckoff nhìn ngay trên con sóng

### Cung và cầu

- **Cân bằng:** các sóng tăng và giảm có độ dài gần tương đương, giá xoay trong biên ngang. Đuổi lệnh giữa biên rất dễ bị quét hai đầu.
- **Mất cân bằng:** sóng theo chiều thắng thế kéo dài rõ rệt cả về biên độ lẫn khối lượng, còn sóng ngược chiều ngắn lại. Việc của bạn là tìm thời điểm thị trường chuyển sang mất cân bằng.

### Nguyên nhân và kết quả

Một nhịp chạy lớn thường cần giai đoạn tích luỹ hoặc phân phối đủ lâu phía trước (**nguyên nhân**). Trên chart sóng, đó là chuỗi sóng giằng co tạo nền, trước khi xuất hiện các sóng mở rộng mạnh về cả độ dài lẫn khối lượng để tạo **kết quả**.

### Nỗ lực và kết quả (trọng tâm khi so hai sóng)

Hãy tách rạch ròi hai vế trên mỗi con sóng:

- **Độ dài sóng (`Length`) là thước đo duy nhất của kết quả:** quãng giá thực tế đi được.
- **Khối lượng (`Volume`) và thời gian (`Time` — số nến) là nỗ lực:** nguồn lực và số phiên bỏ ra.

Khi so sóng B với sóng A cùng chiều trước đó:

- **Đồng thuận:** sóng dài hơn đi kèm volume lớn hơn — phe đẩy giá đang hiệu quả.
- **Bị cản (nỗ lực lớn, kết quả nhỏ):** sóng B tốn volume tương đương hoặc nhiều hơn sóng A nhưng chỉ đi được quãng giá ngắn hẳn đi (ví dụ bằng một nửa). Phe đối diện đang đứng chặn và hấp thụ lực đẩy.

Trên cổ phiếu Việt Nam khung ngày (`1D`), sóng thưa hơn chart ngắn hạn và delta chỉ là ước lượng (`~`), nên **so độ dài sóng với tổng volume** là cách đọc chắc chắn nhất.

---

## 3. Ba dấu hiệu nhịp sóng sắp đổi

- **Sóng thuận chiều ngắn dần, sóng ngược chiều dài dần:** đang giảm nhưng sóng bật lên bắt đầu lớn hơn về độ dài, thời gian và volume, còn sóng giảm mới lại ngắn đi.
- **Sóng lớn nhưng không đi tiếp:** sóng rất to về volume xuất hiện nhưng nhịp sau không nối dài được cực trị — thường là bẫy hoặc vùng hấp thụ; hãy chờ xem phản ứng kế tiếp trước khi kết luận.
- **Sóng trong sóng:** khi giá tiến tới vùng hỗ trợ/kháng cự lớn, bật thêm `Direction boxes` (hộp hướng) giúp nhìn nhịp tăng/giảm nhỏ bên trong con sóng zigzag lớn.

---

## 4. Ví dụ thực tế: so sóng trên FPT khung 1D

- **Mã:** `FPT` · **Nguồn:** `VN` · **Khung:** `1D` (`1Y`) · **Khoảng ngày:** `04/06/2026 – 17/12/2026`.
- **Thiết lập:** `Reversal × ATR = 1.5`, kèm pane `Wave / box histogram` đặt ở `Waves · Volume`.

<img
  src="/assets/guide/indicators/wyckoff-wave/wyckoff-01-fpt-1d-waves.webp"
  alt="Biểu đồ nến FPT khung 1D từ 04/06 đến 17/12/2026 bật Wyckoff Wave Signals (Reversal 1.5 ATR) và pane Waves · Volume so sánh nỗ lực và kết quả giữa các sóng"
  width="1440"
  height="900"
  loading="lazy"
/>

Đọc từ trái sang phải đúng những gì thấy trên ảnh:

1. **Ba sóng giảm tháng 6–7 (`127.0M` → `72.3M` → `46.9M`):** các cột đỏ trên `Waves · Volume` thấp dần rất rõ khi giá về vùng `55–56`. Áp lực bán rút dần mở đường cho cú hồi mạnh lên lại vùng `65` (`42.8M`).
2. **Đỉnh tháng 9 bị cản (`88.6M` rồi `22.1M`):** nhịp đẩy lên gần `67` tốn `88.6M` cổ phiếu (`~ +2.7M`). Sau nhịp chỉnh ngắn, sóng tăng cuối quanh ngày `17–20/09` chỉ còn `22.1M` với delta ước lượng âm (`~ -2.6M`, badge đỏ `BI`) và không bứt xa được đỉnh cũ — phe mua đang hụt lực.
3. **Mất cân bằng nghiêng về bên bán (`96.1M` → `105.4M` → `147.3M`):** ngay sau đó các sóng giảm kéo dài cả độ dài lẫn volume, đẩy giá từ vùng `66` xuống dưới đường nét đứt `44.05` (đáy râu sóng `147.3M` cuối tháng 11 ở vùng `43.x`, còn `44.05` là giá hiện tại ngày `17/12`), trong khi các cột hồi xanh xen giữa rất nhỏ.

> Trên ảnh, mọi số delta đều mang dấu **`~`** (ước lượng từ hình dạng nến). Vì vậy ở ví dụ này, **độ dài sóng** đi cùng **cột `Waves · Volume`** là hai căn cứ chính.

---

## 5. Lỗi hay gặp

- **Chỉ nhìn volume mà quên độ dài sóng:** volume lớn kèm sóng dài là lực mạnh; cùng volume đó nhưng sóng ngắn mới là bị cản.
- **Ra quyết định trên sóng nét đứt cuối cùng:** sóng chưa xác nhận vẫn có thể kéo dài thêm nhiều phiên.
- **Giữ `Reversal × ATR = 1` trên cổ phiếu VN `1D`:** dễ cắt giá thành quá nhiều sóng vụn; thử `1,5–2` làm điểm xuất phát (mức gợi ý của pnfTrading, không phải chuẩn cố định).
- **Đọc sóng tách rời vùng giá:** sóng bị cản ngay tại đỉnh/đáy cũ hoặc đường hỗ trợ/kháng cự đáng giá hơn nhiều so với sóng giữa vùng trống.

---

## 6. Tóm tắt nhanh

- Đọc theo sóng gom nhiễu từng nến thành từng nhịp cung–cầu rõ ràng.
- **Độ dài sóng = kết quả**; **volume và thời gian = nỗ lực**. Luôn so sóng hiện tại với sóng cùng chiều trước đó.
- Sóng thuận chiều co lại trong khi sóng ngược chiều nở ra là cảnh báo sớm đổi nhịp.
- Đừng vội tin một sóng lớn đơn lẻ khi chưa thấy bước đi tiếp theo.

---

**Tiếp theo trong chuỗi bài:**

- Bài sau: [Bài 2: Delta, mất cân bằng và cạn lực (`BI`, `NS`, `ND` và hai pane)](/guide/indicators/wyckoff-wave-02-delta-mat-can-bang-va-can-luc/)
- Tra cứu cài đặt: [Hướng dẫn sử dụng Wyckoff Wave Signals](/guide/indicators/wyckoff-wave-signals-guide/)
