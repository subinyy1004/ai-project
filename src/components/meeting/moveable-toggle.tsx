"use client";

import { useAppStore } from "@/lib/store";
import { CalendarEvent } from "@/lib/types";
import { Switch } from "@/components/ui/switch";
import { formatTime } from "@/lib/utils";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface MoveableToggleProps {
  events: CalendarEvent[];
  className?: string;
}

export function MoveableToggle({ events, className }: MoveableToggleProps) {
  const toggleMoveable = useAppStore((s) => s.toggleMoveable);

  if (events.length === 0) return null;

  return (
    <div className={cn("space-y-2", className)}>
      <p className="text-xs font-medium text-neutral-500">이동 가능한 일정</p>
      {events.map((event) => (
        <div
          key={event.id}
          className="flex items-center justify-between px-3 py-2 rounded-lg bg-neutral-50 dark:bg-neutral-800/50"
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <GripVertical size={14} className="text-neutral-300 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{event.title}</p>
              <p className="text-xs text-neutral-400">
                {formatTime(event.start)} - {formatTime(event.end)}
              </p>
            </div>
          </div>
          <Switch
            checked={event.moveable === "moveable"}
            onChange={() => toggleMoveable(event.id)}
          />
        </div>
      ))}
    </div>
  );
}
