import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "gold" | "success" | "warning" | "danger";
}) {
  const styles: Record<string, string> = {
    default: "bg-[#F8F3EA] text-[#50101F] border-[#E5D9C5]",
    gold: "bg-[#F3E8D2] text-[#7A5820] border-[#C29A58]/40",
    success: "bg-emerald-50 text-emerald-800 border-emerald-200",
    warning: "bg-amber-50 text-amber-800 border-amber-200",
    danger: "bg-rose-50 text-rose-800 border-rose-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}
