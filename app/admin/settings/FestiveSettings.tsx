"use client";

import { useState } from "react";
import type { FestiveTheme } from "@/app/lib/siteSettings";

type Props = {
  initial: FestiveTheme;
  /** 上次保存时间（ISO 字符串），用于显示"最近更新" */
  initialUpdatedAt?: string | null;
};

const OPTIONS: { value: FestiveTheme; title: string; desc: string }[] = [
  {
    value: "none",
    title: "常规版面",
    desc: "标准红黑首屏，全年默认使用",
  },
  {
    value: "xmas",
    title: "圣诞版面",
    desc: "深绿金色贺卡式首屏，含节日问候条、飘雪与金框装饰",
  },
];

export default function FestiveSettings({ initial, initialUpdatedAt }: Props) {
  const [theme, setTheme] = useState<FestiveTheme>(initial);
  const [savedTheme, setSavedTheme] = useState<FestiveTheme>(initial);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<"saved" | "error" | null>(null);
  const [errorText, setErrorText] = useState("");

  const dirty = theme !== savedTheme;

  async function handleSave() {
    setSaving(true);
    setNotice(null);
    setErrorText("");

    try {
      const res = await fetch("/api/admin/site-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ festiveTheme: theme }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || `保存失败（${res.status}）`);
      }

      const next: FestiveTheme = data?.festiveTheme === "xmas" ? "xmas" : "none";
      setSavedTheme(next);
      setTheme(next);
      setNotice("saved");
    } catch (e) {
      setNotice("error");
      setErrorText(e instanceof Error ? e.message : "保存失败，请重试");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="admin-form">
      <div className="admin-form-section">
        <div className="admin-form-section-title">首页版面</div>
        <p className="admin-form-help">
          选择前台首页首屏使用的版面。保存后立即生效，且只影响首页；产品、关于、新闻等页面保持常规样式。
        </p>

        <div className="festive-options">
          {OPTIONS.map((option) => {
            const active = theme === option.value;
            return (
              <button
                type="button"
                key={option.value}
                onClick={() => {
                  setTheme(option.value);
                  setNotice(null);
                }}
                className={`festive-option${active ? " active" : ""}`}
                aria-pressed={active}
              >
                <span
                  className={`festive-preview festive-preview--${option.value}`}
                  aria-hidden="true"
                >
                  <span className="festive-preview-ribbon" />
                  <span className="festive-preview-title" />
                  <span className="festive-preview-sub" />
                  <span className="festive-preview-btn" />
                </span>

                <span className="festive-option-body">
                  <span className="festive-option-head">
                    <span className="festive-option-radio" aria-hidden="true" />
                    <strong>{option.title}</strong>
                    {savedTheme === option.value && (
                      <span className="festive-option-current">当前使用</span>
                    )}
                  </span>
                  <span className="festive-option-desc">{option.desc}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="admin-form-actions">
          <button
            type="button"
            className="admin-btn admin-btn-primary"
            onClick={handleSave}
            disabled={saving || !dirty}
          >
            {saving ? "保存中…" : dirty ? "保存设置" : "已是最新"}
          </button>

          {notice === "saved" && (
            <span className="festive-notice festive-notice--ok">
              已保存，前台首页立即生效
            </span>
          )}
          {notice === "error" && (
            <span className="festive-notice festive-notice--error">{errorText}</span>
          )}
        </div>

        {initialUpdatedAt && (
          <p className="admin-form-help festive-updated-at">
            最近更新：{new Date(initialUpdatedAt).toLocaleString("zh-CN")}
          </p>
        )}
      </div>
    </div>
  );
}
