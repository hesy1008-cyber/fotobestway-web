import Image from "next/image";

/**
 * 角落圣诞树：透明底扁平插画位图
 * 原图 1330×1773 已裁切缩放为 320×427（约 120KB），由 next/image 输出优化格式
 * 外层 wrap 负责定位，底部叠一层雪堆，让树"立在雪里"而不是悬空
 */
export default function FestiveTree() {
  return (
    <div className="festiveTreeWrap" aria-hidden="true">
      <Image
        className="festiveTree"
        src="/festive/xmas-tree.png"
        alt=""
        width={320}
        height={427}
        sizes="214px"
        unoptimized
        draggable={false}
      />
      <span className="festiveTreeBase" />
    </div>
  );
}
