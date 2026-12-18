/**
 * 节日积雪：压在按钮 / 分类卡片 / 问候条边缘的厚雪
 *
 * 素材都是同三张 AI 真实雪带（标准团块 / 密集圆雪团 / 疏朗大团+融冰）按元素真实比例裁出来的，
 * 铺满时变形率 < 6%，雪团不会被拉长：
 * - snow-btn-*.webp   600×96  （6.25:1）→ 按钮 200×32
 * - snow-card-*.webp  1600×91 （17.6:1）→ 分类卡片雪檐
 * - snow-ledge-b.webp 1600×52 （30.8:1）→ 顶部问候条
 * 按钮与卡片按 index 轮换三张，避免各处雪长得一模一样。
 */

type Variant = "button" | "card" | "ribbon";

const BANDS: Record<Variant, string[]> = {
  button: ["/festive/snow-btn.webp", "/festive/snow-btn-b.webp", "/festive/snow-btn-c.webp"],
  card: ["/festive/snow-card.webp", "/festive/snow-card-b.webp", "/festive/snow-card-c.webp"],
  ribbon: ["/festive/snow-ledge-b.webp"],
};

export default function SnowCap({
  variant = "button",
  index = 0,
  className,
}: {
  variant?: Variant;
  index?: number;
  className?: string;
}) {
  const list = BANDS[variant];
  const i = ((index % list.length) + list.length) % list.length;

  return (
    <div
      className={`snowCap snowCap--${variant}${className ? " " + className : ""}`}
      style={{ backgroundImage: `url("${list[i]}")` }}
      aria-hidden="true"
    />
  );
}
