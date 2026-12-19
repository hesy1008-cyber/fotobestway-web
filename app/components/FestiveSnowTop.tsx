/**
 * 顶沿积雪上的挂件：一整排压在雪檐下沿的礼物 / 铃铛 / 糖果
 *
 * 单独成组件是为了层级：这一层 z-index 高于 <SnowCap variant="ribbon" />（z-index 4），
 * 挂件顶端压在雪面上、下半截垂在雪檐下，所以和积雪是"挂在一起"的，而不是漂在图片上的贴纸。
 * 高度用 --snowTopK 缩放，窄屏雪檐变矮时整排一起收。
 */

import { PICS, Item } from "./FestiveGarland";

type Key = keyof typeof PICS;

const KEYS: Key[] = [
  "ball", "snow", "gift", "bell", "candy", "holly", "star", "cane", "ball", "snow", "bell",
  "gift", "candy", "star", "sock", "holly", "ball", "candy", "gift", "snow", "bell", "star",
];
/** 挂件顶端相对花环框的位置：全部咬在雪檐里（-45 ~ -32），下半截垂在雪檐之下 */
const TOP = [-44, -36, -42, -33, -40, -34, -45, -37, -41, -32, -43, -35, -39, -33, -44, -36, -42, -34, -40, -32, -43, -37];
const SIZE = [42, 34, 44, 32, 40, 36, 46, 34, 42, 30, 44, 36, 40, 32, 46, 34, 42, 36, 44, 30, 40, 34];

export default function FestiveSnowTop() {
  return (
    <div className="festiveSnowTop" aria-hidden="true">
      {KEYS.map((k, i) => (
        <span
          key={i}
          className="garlandSlot"
          style={{ left: `${1.8 + i * 4.6}%`, top: `calc(${TOP[i]}px * var(--snowTopK, 1))` }}
        >
          <Item pic={PICS[k]} size={SIZE[i]} thread={0} delay={(i % 6) * 0.55} />
        </span>
      ))}
    </div>
  );
}
