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

/** 两侧竖排松枝段：每段横枝旋转 90° 后沿竖直方向叠放，6 段互相压叠成一整条 */
const SIDE_SEGS = [0, 1, 2, 3, 4, 5] as const;

/** 从雪里垂出来的小饰物（顶沿一整排，尺寸与露出量错落） */
const SMALL_KEYS = [
  "candy", "ball", "snow", "bell", "holly", "ball", "candy", "star", "bell", "snow",
  "holly", "ball", "candy", "star", "bell", "holly", "ball", "snow", "candy", "star",
  "bell", "holly", "ball", "candy", "snow", "star", "bell", "holly", "ball", "candy",
] as const;
const SMALL_SIZE = [22, 28, 20, 30, 24, 26, 22, 32, 24, 20, 28, 22, 30, 24, 26, 20, 28, 22, 32, 24, 20, 28, 22, 26, 30, 22, 28, 24, 26, 22];
const SMALL_THREAD = [0, 2, 0, 1, 0, 3, 0, 2, 0, 1, 0, 2, 0, 3, 0, 1, 0, 2, 0, 3, 0, 1, 0, 2, 0, 3, 0, 1, 0, 2];
const SMALL_DY = [0, 4, 0, 2, 8, 0, 4, 0, 10, 2, 0, 6, 0, 2, 8, 0, 4, 0, 6, 12, 0, 4, 0, 2, 8, 0, 6, 2, 10, 0];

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

/** 左侧松枝带上的挂件 */
const LEFT: { key: keyof typeof PICS; top: number; size: number; thread: number }[] = [
  { key: "bell", top: 26, size: 30, thread: 4 },
  { key: "holly", top: 88, size: 26, thread: 6 },
  { key: "ball", top: 148, size: 28, thread: 4 },
  { key: "star", top: 208, size: 30, thread: 4 },
  { key: "sock", top: 268, size: 34, thread: 5 },
  { key: "snow", top: 330, size: 24, thread: 4 },
  { key: "candy", top: 388, size: 32, thread: 5 },
  { key: "ball", top: 446, size: 26, thread: 4 },
  { key: "gift", top: 504, size: 28, thread: 5 },
];

/** 右侧松枝带上的挂件（避开右下角圣诞树） */
const RIGHT: { key: keyof typeof PICS; top: number; size: number; thread: number }[] = [
  { key: "gift", top: 30, size: 30, thread: 4 },
  { key: "ball", top: 90, size: 26, thread: 6 },
  { key: "snow", top: 150, size: 28, thread: 4 },
  { key: "candy", top: 210, size: 30, thread: 5 },
  { key: "star", top: 270, size: 26, thread: 4 },
  { key: "holly", top: 330, size: 24, thread: 6 },
  { key: "bell", top: 390, size: 28, thread: 4 },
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
      {/* 两侧竖直松枝带 */}
      <div className="wreathSide wreathSide--left">
        {SIDE_SEGS.map((i) => (
          <span
            key={`sl${i}`}
            className="wreathSideSeg"
            style={{ top: `calc((100% - var(--wreathSegH)) * ${i / (SIDE_SEGS.length - 1)})` }}
          >
            <Image
              className="wreathSideBough"
              src={`/festive/wreath-${i % 2 ? "a" : "b"}.webp`}
              alt=""
              width={760}
              height={i % 2 ? 198 : 211}
              style={{ transform: `translate(-50%, -50%) rotate(${i % 2 ? -90 : 90}deg)` }}
              unoptimized
            />
          </span>
        ))}
      </div>

      <div className="wreathSide wreathSide--right">
        {SIDE_SEGS.map((i) => (
          <span
            key={`sr${i}`}
            className="wreathSideSeg"
            style={{ top: `calc((100% - var(--wreathSegH)) * ${i / (SIDE_SEGS.length - 1)})` }}
          >
            <Image
              className="wreathSideBough"
              src={`/festive/wreath-${i % 2 ? "b" : "a"}.webp`}
              alt=""
              width={760}
              height={i % 2 ? 211 : 198}
              style={{ transform: `translate(-50%, -50%) rotate(${i % 2 ? 90 : -90}deg)` }}
              unoptimized
            />
          </span>
        ))}
      </div>

      {/* 顶沿：只留从积雪里垂出来的小饰物，不再铺松枝 */}
      <div className="garlandRow garlandRow--top">
        <div className="garlandTier garlandTier--small">
          {SMALL_KEYS.map((k, i) => (
            <span
              key={`s${i}`}
              className={`garlandSlot${i % 3 === 1 ? " garlandSlot--back" : ""}`}
              style={{ left: `${3.2 + i * 3.23}%`, top: SMALL_DY[i] }}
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
    </div>
  );
}
