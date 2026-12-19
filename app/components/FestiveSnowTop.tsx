/**
 * 积雪表面上的挂件：压在雪团上、嵌在雪檐缝隙里
 *
 * 单独成组件是为了层级：这一层 z-index 高于 <SnowCap variant="ribbon" />（z-index 4），
 * 所以挂件是"压在雪上面"的；而 FestiveGarland 里的垂挂组在雪下面，是"从雪里钻出来"的。
 * 高度用 --snowTopK 缩放，窄屏雪带变矮时整组一起收。
 */

import { PICS, Item } from "./FestiveGarland";

type Key = keyof typeof PICS;

const SNOW_TOP: { key: Key; left: number; top: number; size: number }[] = [
  { key: "ball", left: 4.5, top: -64, size: 48 },
  { key: "star", left: 13, top: -30, size: 42 },
  { key: "gift", left: 21, top: -58, size: 44 },
  { key: "bell", left: 30, top: -18, size: 46 },
  { key: "snow", left: 39, top: -46, size: 40 },
  { key: "holly", left: 48, top: -70, size: 38 },
  { key: "candy", left: 57, top: -24, size: 48 },
  { key: "bow", left: 66, top: -54, size: 46 },
  { key: "ball", left: 75, top: -20, size: 42 },
  { key: "gift", left: 84, top: -62, size: 44 },
  { key: "star", left: 93, top: -34, size: 40 },
];

export default function FestiveSnowTop() {
  return (
    <div className="festiveSnowTop" aria-hidden="true">
      {SNOW_TOP.map((it, i) => (
        <span
          key={i}
          className="garlandSlot"
          style={{ left: `${it.left}%`, top: `calc(${it.top}px * var(--snowTopK, 1))` }}
        >
          <Item pic={PICS[it.key]} size={it.size} thread={0} delay={(i % 5) * 0.6} />
        </span>
      ))}
    </div>
  );
}
