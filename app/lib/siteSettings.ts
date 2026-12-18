import { prisma } from "@/app/lib/prisma";

/**
 * 站点开关存储
 * 表 Structure: SiteSetting(key PK, value, updatedAt)
 * 当前用途：festiveTheme = "none" | "xmas"
 */

/** 节日版面开关的 key */
export const FESTIVE_THEME_KEY = "festiveTheme";

/** 可用版面值 */
export type FestiveTheme = "none" | "xmas";

export const FESTIVE_THEMES: FestiveTheme[] = ["none", "xmas"];

function normalize(value: string | null | undefined): FestiveTheme {
  return value === "xmas" ? "xmas" : "none";
}

/**
 * 读取节日版面开关。
 *
 * 重要：任何时候都不能让首页因为读配置而失败。
 * 生产上如果 SiteSetting 表还没建（没跑建表 SQL），Prisma 会抛 P2021，
 * 这里统一吞掉并降级为 "none"，首页照常输出常规版面。
 */
export async function getFestiveTheme(): Promise<FestiveTheme> {
  try {
    const row = await prisma.siteSetting.findUnique({
      where: { key: FESTIVE_THEME_KEY },
      select: { value: true },
    });
    return normalize(row?.value);
  } catch {
    return "none";
  }
}
