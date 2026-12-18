import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdminRole } from "@/app/lib/auth";
import {
  FESTIVE_THEME_KEY,
  FESTIVE_THEMES,
  type FestiveTheme,
} from "@/app/lib/siteSettings";

export const dynamic = "force-dynamic";

function normalize(value: unknown): FestiveTheme {
  return value === "xmas" ? "xmas" : "none";
}

/** 读取当前节日版面设置 */
export async function GET(req: NextRequest) {
  const role = await requireAdminRole(req);
  if (!role) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const row = await prisma.siteSetting.findUnique({
      where: { key: FESTIVE_THEME_KEY },
      select: { value: true, updatedAt: true },
    });

    return NextResponse.json({
      festiveTheme: normalize(row?.value),
      updatedAt: row?.updatedAt ?? null,
    });
  } catch (e) {
    console.error("read site settings error:", e);
    // 表未建时返回默认值而不是 500，前端仍可正常显示
    return NextResponse.json({ festiveTheme: "none", updatedAt: null });
  }
}

/**
 * 更新节日版面
 * body: { festiveTheme: "none" | "xmas" }
 */
export async function POST(req: NextRequest) {
  const role = await requireAdminRole(req);
  if (!role) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // 版面属于全站视觉，只允许完整管理员修改
  if (role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const theme = normalize(body?.festiveTheme);

    if (body?.festiveTheme && !FESTIVE_THEMES.includes(body.festiveTheme)) {
      return NextResponse.json({ error: "invalid festiveTheme" }, { status: 400 });
    }

    const saved = await prisma.siteSetting.upsert({
      where: { key: FESTIVE_THEME_KEY },
      create: { key: FESTIVE_THEME_KEY, value: theme },
      update: { value: theme },
    });

    // 首页是 ISR(300s)，必须主动失效，否则要等 5 分钟才看到切换结果
    revalidatePath("/", "layout");

    return NextResponse.json({
      ok: true,
      festiveTheme: normalize(saved.value),
    });
  } catch (e) {
    console.error("save site settings error:", e);
    return NextResponse.json(
      { error: "failed to save site settings" },
      { status: 500 }
    );
  }
}
