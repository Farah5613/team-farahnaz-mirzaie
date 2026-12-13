"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function MaintenanceBanner() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (pathname?.startsWith("/admin")) {
      setEnabled(false);
      return;
    }

    fetch("/api/maintenance", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        setEnabled(Boolean(data.enabled));
        setMessage(data.message || "");
      })
      .catch(() => {});
  }, [pathname]);

  if (!enabled || pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <div
      style={{
        backgroundColor: "#fff3cd",
        color: "#664d03",
        borderBottom: "1px solid #ffecb5",
        padding: "12px 16px",
        textAlign: "center",
        fontWeight: 500,
      }}
    >
      {message || "سایت در حال تعمیر و نگهداری است. لطفاً کمی بعد مراجعه کنید."}
    </div>
  );
}