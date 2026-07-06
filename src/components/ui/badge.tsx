"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "success" | "warning" | "danger" | "neutral" | "primary";
  size?: "sm" | "md";
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = "neutral", size = "sm", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        {
          "h-5 px-2 text-xs": size === "sm",
          "h-6 px-3 text-sm": size === "md",
        },
        {
          "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400": variant === "success",
          "bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400": variant === "warning",
          "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400": variant === "danger",
          "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400": variant === "neutral",
          "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400": variant === "primary",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
