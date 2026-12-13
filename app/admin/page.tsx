"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [message, setMessage] = useState(
    "سایت در حال تعمیر و نگهداری است. لطفاً کمی بعد مراجعه کنید."
  );
  const [statusText, setStatusText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/maintenance", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        setMaintenanceMode(Boolean(data.enabled));
        if (data.message) setMessage(data.message);
      })
      .catch(() => {
        setStatusText("خطا در دریافت وضعیت از سرور.");
      })
      .finally(() => setLoading(false));
  }, []);

  const saveMaintenance = async (nextEnabled: boolean, nextMessage: string) => {
    setSaving(true);
    setStatusText("");
    try {
      const res = await fetch("/api/maintenance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: nextEnabled, message: nextMessage }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusText(data.error || "خطا در ذخیره وضعیت.");
        return;
      }
      setMaintenanceMode(Boolean(data.enabled));
      setMessage(data.message || nextMessage);
      setStatusText(
        data.enabled
          ? "حالت تعمیر و نگهداری فعال و ذخیره شد."
          : "حالت تعمیر و نگهداری غیرفعال و ذخیره شد."
      );
    } catch {
      setStatusText("خطا در ارتباط با سرور.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <main style={{ padding: 24 }}>در حال بارگذاری وضعیت...</main>;
  }

  return (
    <main style={{ maxWidth: 640, margin: "40px auto", padding: 24 }}>
      <h1>پنل مدیریت سایت</h1>
      <p>
        وضعیت فعلی:{" "}
        <strong>
          {maintenanceMode ? "در حالت تعمیر و نگهداری" : "عادی و فعال"}
        </strong>
      </p>

      <button
        type="button"
        disabled={saving}
        onClick={() => saveMaintenance(!maintenanceMode, message)}
        style={{
          padding: "10px 18px",
          fontSize: 16,
          cursor: "pointer",
          marginTop: 12,
        }}
      >
        {maintenanceMode
          ? "خروج از حالت تعمیر و نگهداری"
          : "فعال کردن حالت تعمیر و نگهداری"}
      </button>

      <div style={{ marginTop: 20 }}>
        <label htmlFor="maint-msg" style={{ display: "block", marginBottom: 6 }}>
          پیام نمایشی به کاربران:
        </label>
        <input
          id="maint-msg"
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ width: "100%", padding: 8 }}
        />
        <button
          type="button"
          disabled={saving}
          onClick={() => saveMaintenance(maintenanceMode, message)}
          style={{ marginTop: 10, padding: "8px 14px", cursor: "pointer" }}
        >
          ذخیره پیام
        </button>
      </div>

      {statusText && <p style={{ marginTop: 14 }}>{statusText}</p>}
    </main>
  );
}