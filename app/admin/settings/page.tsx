import Link from "next/link";
import { prisma } from "@/app/lib/prisma";
import { FESTIVE_THEME_KEY, getFestiveTheme } from "@/app/lib/siteSettings";
import FestiveSettings from "./FestiveSettings";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const festive = await getFestiveTheme();

  // 读取最近更新时间（表未建时静默跳过）
  let updatedAt: string | null = null;
  try {
    const row = await prisma.siteSetting.findUnique({
      where: { key: FESTIVE_THEME_KEY },
      select: { updatedAt: true },
    });
    updatedAt = row?.updatedAt ? row.updatedAt.toISOString() : null;
  } catch {
    updatedAt = null;
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">节日版面</h1>
          <p className="admin-page-subtitle">
            控制首页首屏的节日主题，切换后立即生效
          </p>
        </div>
        <Link href="/admin" className="admin-btn admin-btn-secondary">
          ← 返回控制台
        </Link>
      </div>

      <FestiveSettings initial={festive} initialUpdatedAt={updatedAt} />
    </div>
  );
}
