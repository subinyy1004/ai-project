"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface CalendarHeaderProps {
  year: number;
  month: number;
  viewMode: "month" | "week";
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewModeChange: (mode: "month" | "week") => void;
}

const monthNames = [
  "1월", "2월", "3월", "4월", "5월", "6월",
  "7월", "8월", "9월", "10월", "11월", "12월",
];

export function CalendarHeader({
  year,
  month,
  viewMode,
  onPrev,
  onNext,
  onToday,
  onViewModeChange,
}: CalendarHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <div className="flex items-center gap-2">
        <h1 className="text-lg font-semibold">
          {year}년 {monthNames[month]}
        </h1>
        <button
          onClick={onToday}
          className="text-xs text-primary font-medium px-2 py-1 rounded-md hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"
        >
          오늘
        </button>
      </div>
      <div className="flex items-center gap-1">
        <div className="flex bg-neutral-100 dark:bg-neutral-800 rounded-lg p-0.5 mr-2">
          <button
            onClick={() => onViewModeChange("month")}
            className={cn(
              "px-2.5 py-1 text-xs font-medium rounded-md transition-colors",
              viewMode === "month"
                ? "bg-white dark:bg-neutral-700 shadow-soft text-neutral-900 dark:text-neutral-100"
                : "text-neutral-500 dark:text-neutral-400"
            )}
          >
            월
          </button>
          <button
            onClick={() => onViewModeChange("week")}
            className={cn(
              "px-2.5 py-1 text-xs font-medium rounded-md transition-colors",
              viewMode === "week"
                ? "bg-white dark:bg-neutral-700 shadow-soft text-neutral-900 dark:text-neutral-100"
                : "text-neutral-500 dark:text-neutral-400"
            )}
          >
            주
          </button>
        </div>
        <button
          onClick={onPrev}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={onNext}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
