/**
 * 圣诞花环框饰：两侧竖向松枝花环 + 挂在松枝表面的礼物挂件
 *
 * 松枝带只在 banner 左右两边，竖直叠排并延伸到积雪下方；
 * 顶沿积雪上的挂件在 <FestiveSnowTop />（层级高于积雪），这里只管两侧。
 * 全部素材为透明底插画位图，pointer-events: none。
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
  bow: { src: "garland-bow", w: 256, h: 265 },
};

export { PICS };

/** 左侧松枝带上的挂件：dx 让每件在松枝带宽度内左右错落 */
const LEFT: { key: keyof typeof PICS; top: number; size: number; thread: number; dx: number }[] = [
  { key: "bell", top: 24, size: 44, thread: 6, dx: -14 },
  { key: "holly", top: 100, size: 36, thread: 9, dx: 4 },
  { key: "ball", top: 166, size: 42, thread: 6, dx: -8 },
  { key: "star", top: 236, size: 44, thread: 6, dx: 8 },
  { key: "sock", top: 300, size: 50, thread: 8, dx: -10 },
  { key: "snow", top: 378, size: 34, thread: 6, dx: 6 },
  { key: "candy", top: 444, size: 46, thread: 8, dx: -6 },
  { key: "ball", top: 512, size: 38, thread: 6, dx: 10 },
  { key: "gift", top: 570, size: 42, thread: 8, dx: -12 },
];

/** 右侧松枝带上的挂件（避开右下角圣诞树） */
const RIGHT: { key: keyof typeof PICS; top: number; size: number; thread: number; dx: number }[] = [
  { key: "gift", top: 26, size: 44, thread: 6, dx: 0 },
  { key: "ball", top: 98, size: 38, thread: 9, dx: -12 },
  { key: "snow", top: 168, size: 42, thread: 6, dx: 8 },
  { key: "candy", top: 238, size: 44, thread: 8, dx: -6 },
  { key: "star", top: 308, size: 38, thread: 6, dx: 10 },
  { key: "holly", top: 374, size: 34, thread: 9, dx: -10 },
  { key: "bell", top: 440, size: 42, thread: 6, dx: 4 },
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

export { Item };

export default function FestiveGarland() {
  return (
    <div className="festiveGarland" aria-hidden="true">
      {/* 两侧竖直松枝带：贴住 banner 左右边缘，竖版素材平铺，枝头完整包住图片边 */}
      <span className="wreathSide wreathSide--left" />
      <span className="wreathSide wreathSide--right" />

      {/* 两侧挂件全部压在松枝表面（z-index 高于松枝带），左右错落 */}
      <div className="garlandCol garlandCol--left">
        {LEFT.map((it, i) => (
          <span key={`l${i}`} className="garlandSlot" style={{ top: it.top, left: it.dx }}>
            <Item pic={PICS[it.key]} size={it.size} thread={it.thread} delay={0.9 + i * 0.7} />
          </span>
        ))}
      </div>

      <div className="garlandCol garlandCol--right">
        {RIGHT.map((it, i) => (
          <span key={`r${i}`} className="garlandSlot" style={{ top: it.top, left: it.dx }}>
            <Item pic={PICS[it.key]} size={it.size} thread={it.thread} delay={1.4 + i * 0.8} />
          </span>
        ))}
      </div>
    </div>
  );
}
