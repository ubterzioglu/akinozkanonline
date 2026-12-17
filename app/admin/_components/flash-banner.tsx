import type { ReactNode } from "react";

interface FlashBannerProps {
  tone: "success" | "error";
  children: ReactNode;
}

const toneClasses = {
  success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  error: "border-rose-500/30 bg-rose-500/10 text-rose-300"
} as const;

export function FlashBanner({ tone, children }: Readonly<FlashBannerProps>) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-lg border px-4 py-3 text-sm font-medium ${toneClasses[tone]}`}
    >
      {children}
    </div>
  );
}
