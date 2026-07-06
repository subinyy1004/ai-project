"use client";

import { CalendarEvent } from "@/lib/types";
import { cn, formatTime } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { useAppStore } from "@/lib/store";
import { GripVertical } from "lucide-react";

interface EventCardProps {
  event: CalendarEvent;
  compact?: boolean;
}

export function EventCard({ event, compact = false }: EventCardProps) {
  const toggleMoveable = useAppStore((s) => s.toggleMoveable);

  return (
    <div
      className={cn(
        "bg-blue-50 dark:bg-blue-900/20 border-l-2 border-primary rounded-r-md px-2 py-1",
        event.moveable === "moveable" && "border-orange-400 bg-orange-50 dark:bg-orange-900/20",
        compact && "py-0.5"
      )}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="min-w-0 flex-1">
          <p className={cn("text-xs font-medium text-blue-700 dark:text-blue-300 truncate", compact && "text-[10px]")}>
            {event.title}
          </p>
          {!compact && (
            <p className="text-[10px] text-neutral-500 dark:text-neutral-400">
              {formatTime(event.start)} - {formatTime(event.end)}
            </p>
          )}
        </div>
        {event.moveable === "moveable" && !compact && (
          <div className="flex items-center gap-1 shrink-0">
            <GripVertical size={10} className="text-orange-400" />
            <Switch
              checked={event.moveable === "moveable"}
              onChange={() => toggleMoveable(event.id)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
