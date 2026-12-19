/**
 * 全站飘雪层（节日模式）
 * 由 app/[locale]/layout.tsx 在 festiveTheme === "xmas" 时渲染，
 * 因此除首页外的 about / products / news / support / contact 等页面也都有飘雪。
 * 纯 CSS，无图片请求；fixed 覆盖视口，pointer-events: none 不拦截任何点击。
 */

const FLAKE_COUNT = 34;

export function SnowFlakes() {
  return (
    <>
      {Array.from({ length: FLAKE_COUNT }, (_, i) => (
        <span key={i} className="festiveFlake" />
      ))}
    </>
  );
}

export default function FestiveGlobalSnow() {
  return (
    <div className="festiveGlobalSnow" aria-hidden="true">
      <SnowFlakes />
    </div>
  );
}
