import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-10 w-full rounded-xl border border-[#E5D9C5] bg-white px-3.5 py-2 text-sm text-[#291820] placeholder:text-[#8A756B] focus:border-[#C29A58] focus:outline-none focus:ring-2 focus:ring-[#C29A58]/25 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
