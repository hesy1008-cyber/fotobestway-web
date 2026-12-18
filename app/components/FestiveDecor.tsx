/**
 * 首页圣诞装饰层
 * 纯 CSS/SVG 实现，不请求任何图片资源（避免增加带宽与首屏请求）。
 * 全部元素 pointer-events: none，不拦截轮播与按钮点击。
 */

const RIBBON_FULL: Record<string, string> = {
  en: "Merry Christmas & Happy New Year — Factory Direct, Global Shipping",
  zh: "圣诞快乐 · 新年快乐 — 工厂直供，全球发货",
  ar: "عيد ميلاد مجيد وسنة جديدة سعيدة — سعر المصنع، شحن عالمي",
};

const RIBBON_SHORT: Record<string, string> = {
  en: "Merry Christmas",
  zh: "圣诞快乐",
  ar: "عيد ميلاد مجيد",
};

const FLAKE_COUNT = 26;

export default function FestiveDecor({ locale = "en" }: { locale?: string }) {
  const full = RIBBON_FULL[locale] || RIBBON_FULL.en;
  const short = RIBBON_SHORT[locale] || RIBBON_SHORT.en;

  return (
    <div className="festiveDecor" aria-hidden="true">
      {/* 顶部节日问候条 */}
      <div className="festiveRibbon">
        <span className="festiveRibbonStar" />
        <span className="festiveRibbonFull">{full}</span>
        <span className="festiveRibbonShort">{short}</span>
        <span className="festiveRibbonStar" />
      </div>

      {/* 贺卡式金色内框 + 四角菱形 */}
      <div className="festiveFrame">
        <span className="festiveCorner festiveCorner--tl" />
        <span className="festiveCorner festiveCorner--tr" />
        <span className="festiveCorner festiveCorner--bl" />
        <span className="festiveCorner festiveCorner--br" />
      </div>

      {/* 飘雪 */}
      <div className="festiveSnow">
        {Array.from({ length: FLAKE_COUNT }, (_, i) => (
          <span key={i} className="festiveFlake" />
        ))}
      </div>

      {/* 角落圣诞树 */}
      <div className="festiveTree">
        <span className="festiveTreeStar" />
        <span className="festiveTreeLayer festiveTreeLayer--top" />
        <span className="festiveTreeLayer festiveTreeLayer--mid" />
        <span className="festiveTreeLayer festiveTreeLayer--bottom" />
        <span className="festiveTreeTrunk" />
      </div>

      {/* 下沿雪坡 */}
      <div className="festiveSnowDrift" />
    </div>
  );
}
