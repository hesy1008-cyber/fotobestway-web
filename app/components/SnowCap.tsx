/**
 * 节日积雪：压在按钮 / 分类卡片 / 问候条边缘的厚雪
 *
 * 素材都是同三张 AI 真实雪带（标准团块 / 密集圆雪团 / 疏朗大团+融冰）按元素真实比例裁出来的，
 * 铺满时变形率 < 6%，雪团不会被拉长：
 * - snow-btn-fix.webp   389×56  → 按钮 236×34
 * - snow-card-fix.webp  850×56  → 分类卡片雪檐
 * - snow-ledge-b.webp   1600×52 （30.8:1）→ 顶部问候条
 * 按钮与卡片都固定用一张：多张素材左右边界不一致，轮换会让各处雪左右错位、露边。
 */

type Variant = "button" | "card" | "ribbon";

const BANDS: Record<Variant, string[]> = {
  // 按钮只留一张：多张素材的左右边界不一样，轮换会让每张轮播图的雪左右错位
  button: ["/festive/snow-btn-fix.webp"],
  // 卡片同样只留一张：850×56 的最密窗口，左右两端满覆盖，铺满整卡不漏边
  card: ["/festive/snow-card-fix.webp"],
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
