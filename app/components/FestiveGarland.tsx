/**
 * 圣诞框饰挂件：金框四周悬挂的拐杖糖、圣诞袜、彩球、铃铛、糖果、星星、雪花、礼盒、冬青
 *
 * 素材是透明底插画位图（长边 256，合计约 240KB），全部 pointer-events: none。
 * 顶部沿金线密排，挂线长短与尺寸交错，避免整齐排列的死板感；左右立柱贴框线内侧。
 */

import Image from "next/image";

type Pic = { src: string; w: number; h: number };

const PICS: Record<string, Pic> = {
  cane: { src: "garland-cane", w: 182, h: 256 },
  sock: { src: "garland-sock", w: 187, h: 256 },
  ball: { src: "garland-ball", w: 195, h: 256 },
  bell: { src: "garland-bell", w: 189, h: 256 },
  candy: { src: "garland-candy", w: 256, h: 167 },
  pine: { src: "garland-pine", w: 256, h: 243 },
  star: { src: "garland-star", w: 256, h: 253 },
  snow: { src: "garland-snow", w: 213, h: 256 },
  gift: { src: "garland-gift", w: 256, h: 253 },
  holly: { src: "garland-holly", w: 256, h: 242 },
};

/**
 * 顶部横排：沿金色挂绳从 3% 排到 97%，间距约 4%，
 * 尺寸 18–42px、挂线 4–26px 交错，挂满整条绳
 */
const TOP: { key: keyof typeof PICS; left: number; size: number; thread: number }[] = [
  { key: "ball", left: 3, size: 28, thread: 12 },
  { key: "star", left: 7, size: 34, thread: 6 },
  { key: "holly", left: 11, size: 26, thread: 18 },
  { key: "cane", left: 15, size: 40, thread: 10 },
  { key: "snow", left: 19, size: 22, thread: 22 },
  { key: "bell", left: 23, size: 30, thread: 8 },
  { key: "gift", left: 27, size: 36, thread: 16 },
  { key: "ball", left: 31, size: 20, thread: 4 },
  { key: "candy", left: 35, size: 38, thread: 20 },
  { key: "star", left: 39, size: 24, thread: 12 },
  { key: "sock", left: 43, size: 32, thread: 8 },
  { key: "snow", left: 47, size: 26, thread: 24 },
  { key: "bell", left: 51, size: 36, thread: 10 },
  { key: "holly", left: 55, size: 24, thread: 18 },
  { key: "ball", left: 59, size: 30, thread: 6 },
  { key: "cane", left: 63, size: 42, thread: 14 },
  { key: "gift", left: 67, size: 26, thread: 22 },
  { key: "star", left: 71, size: 32, thread: 8 },
  { key: "candy", left: 75, size: 36, thread: 16 },
  { key: "snow", left: 79, size: 22, thread: 6 },
  { key: "bell", left: 83, size: 30, thread: 20 },
  { key: "sock", left: 87, size: 38, thread: 10 },
  { key: "holly", left: 91, size: 26, thread: 14 },
  { key: "ball", left: 95, size: 24, thread: 8 },
  { key: "cane", left: 99, size: 20, thread: 18 },
];

/** 左侧立柱：挂在金红缎带内侧 */
const LEFT: { key: keyof typeof PICS; top: number; size: number; thread: number }[] = [
  { key: "bell", top: 70, size: 32, thread: 8 },
  { key: "holly", top: 132, size: 26, thread: 12 },
  { key: "ball", top: 194, size: 28, thread: 10 },
  { key: "star", top: 256, size: 30, thread: 6 },
  { key: "sock", top: 318, size: 38, thread: 14 },
  { key: "snow", top: 380, size: 24, thread: 8 },
  { key: "candy", top: 438, size: 34, thread: 12 },
  { key: "ball", top: 496, size: 26, thread: 6 },
];

/** 右侧立柱：避开右下角圣诞树 */
const RIGHT: { key: keyof typeof PICS; top: number; size: number; thread: number }[] = [
  { key: "gift", top: 74, size: 34, thread: 9 },
  { key: "ball", top: 136, size: 26, thread: 12 },
  { key: "snow", top: 198, size: 30, thread: 6 },
  { key: "candy", top: 258, size: 32, thread: 14 },
  { key: "star", top: 318, size: 26, thread: 8 },
];

function Item({
  pic,
  size,
  thread,
  delay,
}: {
  pic: Pic;
  size: number;
  thread: number;
  delay: number;
}) {
  return (
    <span className="garlandItem">
      <span className="garlandSway" style={{ animationDelay: `${delay}s` }}>
        <span className="garlandThread" style={{ height: thread }} />
        <Image
          className="garlandPic"
          src={`/festive/${pic.src}.webp`}
          alt=""
          width={pic.w}
          height={pic.h}
          style={{ width: size, height: "auto" }}
          unoptimized
        />
      </span>
    </span>
  );
}

export default function FestiveGarland() {
  return (
    <div className="festiveGarland" aria-hidden="true">
      <div className="garlandRow garlandRow--top">
        {TOP.map((it, i) => (
          <span
            key={`t${i}`}
            className="garlandSlot"
            style={{ left: `${it.left}%` }}
          >
            <Item pic={PICS[it.key]} size={it.size} thread={it.thread} delay={(i % 7) * 0.5} />
          </span>
        ))}
      </div>

      <div className="garlandCol garlandCol--left">
        {LEFT.map((it, i) => (
          <span key={`l${i}`} className="garlandSlot" style={{ top: it.top }}>
            <Item pic={PICS[it.key]} size={it.size} thread={it.thread} delay={0.9 + i * 0.7} />
          </span>
        ))}
      </div>

      <div className="garlandCol garlandCol--right">
        {RIGHT.map((it, i) => (
          <span key={`r${i}`} className="garlandSlot" style={{ top: it.top }}>
            <Item pic={PICS[it.key]} size={it.size} thread={it.thread} delay={1.4 + i * 0.8} />
          </span>
        ))}
      </div>

      {/* 左下角的松枝铃铛，给金框收个尾 */}
      <span className="garlandPine">
        <Image
          src="/festive/garland-pine.webp"
          alt=""
          width={256}
          height={243}
          style={{ width: 84, height: "auto" }}
          unoptimized
        />
      </span>
    </div>
  );
}
