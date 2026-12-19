/**
 * 圣诞框饰挂件：金框四周悬挂的拐杖糖、圣诞袜、彩球、铃铛、糖果
 *
 * 素材是透明底插画位图（256 高，合计约 130KB），全部 pointer-events: none。
 * 顶部挂件集中在标题右侧，避免压住 hero 标题；左右立柱挂件贴框线内侧。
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
};

/** 顶部横排：避开 hero 标题，标题上方只留最短的挂件 */
const TOP: { key: keyof typeof PICS; left: number; size: number; thread: number }[] = [
  { key: "ball", left: 5.5, size: 26, thread: 14 },
  { key: "ball", left: 57, size: 20, thread: 8 },
  { key: "cane", left: 63, size: 42, thread: 12 },
  { key: "candy", left: 70, size: 36, thread: 22 },
  { key: "bell", left: 77, size: 30, thread: 10 },
  { key: "sock", left: 85, size: 40, thread: 20 },
  { key: "ball", left: 92, size: 24, thread: 12 },
];

/** 左侧立柱：挂在金红缎带内侧 */
const LEFT: { key: keyof typeof PICS; top: number; size: number; thread: number }[] = [
  { key: "bell", top: 92, size: 32, thread: 8 },
  { key: "ball", top: 232, size: 28, thread: 10 },
  { key: "sock", top: 372, size: 42, thread: 12 },
];

/** 右侧立柱：只挂在树的上面，避免和圣诞树叠在一起 */
const RIGHT: { key: keyof typeof PICS; top: number; size: number; thread: number }[] = [
  { key: "candy", top: 96, size: 36, thread: 9 },
  { key: "ball", top: 214, size: 30, thread: 12 },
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
            <Item pic={PICS[it.key]} size={it.size} thread={it.thread} delay={i * 0.6} />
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
