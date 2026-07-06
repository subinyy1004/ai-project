"use client";

import { CalendarDay, CalendarEvent } from "@/lib/types";
import { cn, isSameDay } from "@/lib/utils";
import { EventCard } from "./event-card";
import { useAppStore } from "@/lib/store";
import { motion } from "framer-motion";

interface DayCellProps {
  day: CalendarDay;
  isSelected: boolean;
  onSelect: (date: Date) => void;
}

export function DayCell({ day, isSelected, onSelect }: DayCellProps) {
  const events = useAppStore((s) => s.events).filter((e) =>
    isSameDay(e.start, day.date)
  );

  return (
    <button
      onClick={() => onSelect(day.date)}
      className={cn(
        "relative flex flex-col items-center pt-1 pb-1 rounded-lg transition-colors min-h-[48px]",
        !day.isCurrentMonth && "opacity-30",
        isSelected && "bg-primary/10"
      )}
    >
      <span
        className={cn(
          "text-xs font-medium w-7 h-7 flex items-center justify-center rounded-full",
          day.isToday && "bg-primary text-white",
          isSelected && !day.isToday && "bg-primary/20 text-primary"
        )}
      >
        {day.date.getDate()}
      </span>
      {events.length > 0 && (
        <div className="flex gap-0.5 mt-0.5">
          {events.slice(0, 3).map((e) => (
            <div
              key={e.id}
              className={cn(
                "w-1 h-1 rounded-full",
                e.moveable === "moveable" ? "bg-orange-400" : "bg-primary"
              )}
            />
          ))}
          {events.length > 3 && (
            <span className="text-[8px] text-neutral-400">+{events.length - 3}</span>
          )}
        </div>
      )}
    </button>
  );
}
