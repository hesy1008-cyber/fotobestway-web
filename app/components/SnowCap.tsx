/**
 * 节日积雪：压在按钮 / 分类卡片 / 问候条边缘的厚雪
 *
 * 雪体质感由位图提供（public/festive/snow-band.webp，1600×200，54KB）：
 * 下缘有圆润垂挂的雪团与融雪尖，底部带冷色暗部表现厚度。
 * 纯 CSS/SVG 拼不出这种体积与颗粒感，因此用一张横向雪带铺满容器。
 *
 * variant 只决定容器尺寸与位置（见 festive.css 的 .snowCap--*）
 */

type Variant = "button" | "card" | "ribbon";

export default function SnowCap({
  variant = "button",
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  return (
    <div
      className={`snowCap snowCap--${variant}${className ? " " + className : ""}`}
      aria-hidden="true"
    />
  );
}
