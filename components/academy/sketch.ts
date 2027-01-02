/** Hàm dùng chung cho PnfSketch.astro và CandleSketch.astro. */
export type Tone = 'up' | 'down' | 'warn' | 'neutral';

export const toneColor: Record<Tone, string> = {
  up: 'var(--sl-color-green-high)',
  down: 'var(--sl-color-red-high)',
  warn: 'var(--sl-color-orange-high)',
  neutral: 'var(--sl-color-gray-2)',
};

export const FONT = 13;
const LINE = 17;

/** Ước lượng bề rộng chữ ở cỡ FONT, hơi dư để không bị cắt. */
export const textWidth = (text: string): number => [...text].length * 7.3;

/** Đẩy các nhãn ở lề phải theo chiều dọc để không đè nhau, giữ trong [min, max]. */
export function spread<T extends { y: number }>(
  items: T[],
  min: number,
  max: number
): (T & { labelY: number })[] {
  const out = [...items].sort((p, q) => p.y - q.y).map((item) => ({ ...item, labelY: item.y }));
  for (let i = 0; i < out.length; i++)
    out[i].labelY = Math.max(out[i].labelY, i ? out[i - 1].labelY + LINE : min);
  for (let i = out.length - 1; i >= 0; i--)
    out[i].labelY = Math.min(out[i].labelY, i === out.length - 1 ? max : out[i + 1].labelY - LINE);
  return out;
}

export interface Box {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** Dời nhãn từng nấc theo hướng `dir` tới khi không đè vùng nào đã có. */
export function place(x: number, y: number, text: string, dir: -1 | 1, taken: Box[]): number {
  const half = textWidth(text) / 2;
  let at = y;
  for (let n = 0; n < 60; n++) {
    const box = { x1: x - half, x2: x + half, y1: at - FONT + 1, y2: at + 3 };
    if (!taken.some((t) => box.x1 < t.x2 && box.x2 > t.x1 && box.y1 < t.y2 && box.y2 > t.y1)) {
      taken.push(box);
      return at;
    }
    at += dir * 4;
  }
  return at;
}
