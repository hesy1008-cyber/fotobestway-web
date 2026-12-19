/**
 * 圣诞花环框饰：金框四周的松枝花环串 + 挂在上面的饰物
 *
 * 顶部是一条由松枝段交错叠出来的连续花环，把挂绳整条遮住，
 * 彩球 / 雪花 / 铃铛 / 糖果 / 星星 / 礼盒 / 圣诞袜 / 冬青 / 缎带蝴蝶结密插在松枝之间。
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

/** 顶部松枝段：左右交替、镜像、上下微错，叠成一条不断开的松枝花环 */
const BOUGHS: { pic: "wreath-a" | "wreath-b"; left: number; dy: number; flip: boolean; rot: number }[] = [
  { pic: "wreath-a", left: -3, dy: 3, flip: false, rot: -2 },
  { pic: "wreath-b", left: 2.8, dy: -2, flip: true, rot: 1.5 },
  { pic: "wreath-a", left: 8.6, dy: 2, flip: true, rot: -1 },
  { pic: "wreath-b", left: 14.4, dy: -1, flip: false, rot: 2 },
  { pic: "wreath-a", left: 20.2, dy: 3, flip: false, rot: -1.5 },
  { pic: "wreath-b", left: 26, dy: -2, flip: true, rot: 1 },
  { pic: "wreath-a", left: 31.8, dy: 2, flip: true, rot: -2 },
  { pic: "wreath-b", left: 37.6, dy: -1, flip: false, rot: 1.5 },
  { pic: "wreath-a", left: 43.4, dy: 3, flip: false, rot: -1 },
  { pic: "wreath-b", left: 49.2, dy: -2, flip: true, rot: 2 },
  { pic: "wreath-a", left: 55, dy: 2, flip: true, rot: -1.5 },
  { pic: "wreath-b", left: 60.8, dy: -1, flip: false, rot: 1 },
  { pic: "wreath-a", left: 66.6, dy: 3, flip: false, rot: -2 },
  { pic: "wreath-b", left: 72.4, dy: -2, flip: true, rot: 1.5 },
  { pic: "wreath-a", left: 78.2, dy: 2, flip: true, rot: -1 },
  { pic: "wreath-b", left: 84, dy: -1, flip: false, rot: 2 },
  { pic: "wreath-a", left: 89.8, dy: 3, flip: false, rot: -1.5 },
  { pic: "wreath-b", left: 95.6, dy: -2, flip: true, rot: 1 },
  { pic: "wreath-a", left: 101.4, dy: 2, flip: true, rot: -2 },
];

/** 松枝间密插的小饰物（部分压住枝条、部分垂到松枝下缘） */
const SMALL_KEYS = [
  "candy", "ball", "snow", "bell", "holly", "ball", "candy", "star", "bell", "snow",
  "holly", "ball", "candy", "star", "bell", "holly", "ball", "snow", "candy", "star",
  "bell", "holly", "ball", "candy", "snow", "star", "bell", "holly", "ball", "candy",
] as const;
const SMALL_SIZE = [20, 26, 18, 28, 22, 24, 20, 30, 22, 18, 26, 20, 28, 22, 24, 18, 26, 20, 30, 22, 18, 26, 20, 24, 28, 20, 26, 22, 24, 20];
const SMALL_THREAD = [4, 2, 8, 0, 6, 2, 10, 0, 4, 8, 2, 6, 0, 4, 8, 2, 6, 0, 4, 8, 2, 6, 0, 4, 8, 2, 6, 0, 4, 2];
const SMALL_DY = [10, 2, 14, 0, 8, 4, 16, 0, 12, 6, 2, 10, 0, 8, 14, 2, 6, 0, 10, 16, 2, 8, 0, 4, 12, 2, 8, 0, 6, 4];

/** 右侧空档里垂下来的大件（避开 hero 标题区） */
const HANG: { key: keyof typeof PICS; left: number; size: number; thread: number }[] = [
  { key: "cane", left: 62, size: 38, thread: 22 },
  { key: "sock", left: 68, size: 36, thread: 18 },
  { key: "gift", left: 74, size: 34, thread: 26 },
  { key: "bell", left: 80, size: 32, thread: 20 },
  { key: "bow", left: 86, size: 40, thread: 16 },
  { key: "ball", left: 92, size: 30, thread: 24 },
  { key: "holly", left: 96, size: 28, thread: 18 },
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
        {/* 松枝花环底色：交错叠放，整条挂绳都被枝叶盖住 */}
        <div className="wreathBoughs">
          {BOUGHS.map((b, i) => (
            <Image
              key={`b${i}`}
              className="wreathBough"
              src={`/festive/${b.pic}.webp`}
              alt=""
              width={760}
              height={b.pic === "wreath-a" ? 198 : 211}
              style={{
                left: `${b.left}%`,
                top: b.dy,
                transform: `${b.flip ? "scaleX(-1) " : ""}rotate(${b.rot}deg)`,
              }}
              unoptimized
            />
          ))}
        </div>

        {/* 密插在松枝之间的饰物 */}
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

        {/* 右侧空档垂下来的大件 */}
        <div className="garlandTier garlandTier--hang">
          {HANG.map((it, i) => (
            <span key={`h${i}`} className="garlandSlot" style={{ left: `${it.left}%`, top: 8 }}>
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
