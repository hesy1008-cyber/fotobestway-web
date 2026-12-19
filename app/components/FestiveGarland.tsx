/**
 * 圣诞花环框饰：两侧竖向松枝花环 + 从顶沿积雪里垂出来的小挂件
 *
 * 顶沿不再铺整条松枝，只保留一排从雪里钻出来的小饰物；
 * 松枝带改到 banner 左右两边，竖直叠排，饰物挂在松枝带内侧。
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

/** 从雪里垂出来的小饰物（顶沿一整排，高低、大小、露出量都错落） */
const SMALL_KEYS = [
  "ball", "snow", "bell", "candy", "holly", "star", "ball", "gift", "snow", "bell", "candy", "holly",
  "ball", "star", "snow", "bell", "candy", "gift", "holly", "ball", "star", "snow", "bell", "candy",
  "holly", "ball",
] as const;
const SMALL_SIZE = [38, 30, 42, 34, 28, 44, 36, 32, 40, 30, 38, 34, 46, 30, 36, 42, 32, 38, 30, 44, 34, 38, 30, 42, 36, 32];
const SMALL_THREAD = [4, 0, 8, 2, 10, 0, 6, 4, 0, 8, 2, 10, 0, 6, 4, 0, 8, 2, 10, 0, 6, 4, 0, 8, 2, 6];
const SMALL_DY = [8, -6, 14, 2, 20, -2, 10, 4, -8, 16, 0, 22, -4, 12, 6, -2, 18, 0, 10, -10, 14, 2, 20, -6, 8, 16];

/** 右侧空档里垂下来的大件（避开 hero 标题区） */
const HANG: { key: keyof typeof PICS; left: number; size: number; thread: number }[] = [
  { key: "cane", left: 62, size: 34, thread: 8 },
  { key: "sock", left: 68, size: 32, thread: 5 },
  { key: "gift", left: 74, size: 30, thread: 12 },
  { key: "bell", left: 80, size: 28, thread: 6 },
  { key: "bow", left: 86, size: 34, thread: 4 },
  { key: "ball", left: 92, size: 28, thread: 10 },
  { key: "holly", left: 96, size: 26, thread: 5 },
];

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

export default function FestiveGarland() {
  return (
    <div className="festiveGarland" aria-hidden="true">
      {/* 两侧竖直松枝带：贴住 banner 左右边缘，竖版素材平铺，枝头完整包住图片边 */}
      <span className="wreathSide wreathSide--left" />
      <span className="wreathSide wreathSide--right" />

      {/* 顶沿：只留从积雪里垂出来的小饰物，不再铺松枝 */}
      <div className="garlandRow garlandRow--top">
        <div className="garlandTier garlandTier--small">
          {SMALL_KEYS.map((k, i) => (
            <span
              key={`s${i}`}
              className={`garlandSlot${i % 3 === 1 ? " garlandSlot--back" : ""}`}
              style={{ left: `${2.6 + i * 3.78}%`, top: SMALL_DY[i] }}
            >
              <Item
                pic={PICS[k]}
                size={SMALL_SIZE[i]}
                thread={SMALL_THREAD[i]}
                delay={(i % 7) * 0.5}
              />
            </span>
          ))}
        </div>

        <div className="garlandTier garlandTier--hang">
          {HANG.map((it, i) => (
            <span key={`h${i}`} className="garlandSlot" style={{ left: `${it.left}%`, top: 0 }}>
              <Item pic={PICS[it.key]} size={it.size} thread={it.thread} delay={0.6 + i * 0.4} />
            </span>
          ))}
        </div>
      </div>

      <div className="garlandCol garlandCol--left">
        {LEFT.map((it, i) => (
          <span
            key={`l${i}`}
            className={`garlandSlot${i % 3 === 1 ? " garlandSlot--behind" : ""}`}
            style={{ top: it.top, left: it.dx }}
          >
            <Item pic={PICS[it.key]} size={it.size} thread={it.thread} delay={0.9 + i * 0.7} />
          </span>
        ))}
      </div>

      <div className="garlandCol garlandCol--right">
        {RIGHT.map((it, i) => (
          <span
            key={`r${i}`}
            className={`garlandSlot${i % 3 === 2 ? " garlandSlot--behind" : ""}`}
            style={{ top: it.top, left: it.dx }}
          >
            <Item pic={PICS[it.key]} size={it.size} thread={it.thread} delay={1.4 + i * 0.8} />
          </span>
        ))}
      </div>
    </div>
  );
}
