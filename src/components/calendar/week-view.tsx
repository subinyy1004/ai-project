"use client";

import { useMemo } from "react";
import { getWeekDays, formatTime, isSameDay } from "@/lib/utils";
import { useAppStore } from "@/lib/store";
import { CalendarHeader } from "./calendar-header";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const hourLabels = Array.from({ length: 10 }, (_, i) => `${i + 8}:00`);

export function WeekView() {
  const selectedDate = useAppStore((s) => s.selectedDate);
  const setSelectedDate = useAppStore((s) => s.setSelectedDate);
  const viewMode = useAppStore((s) => s.viewMode);
  const setViewMode = useAppStore((s) => s.setViewMode);
  const events = useAppStore((s) => s.events);

  const weekDays = useMemo(() => getWeekDays(selectedDate), [selectedDate]);

  const weekStart = weekDays[0];

  const handlePrev = () => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() - 7);
    setSelectedDate(d);
  };

  const handleNext = () => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + 7);
    setSelectedDate(d);
  };

  const handleToday = () => {
    setSelectedDate(new Date());
  };

  return (
    <div>
      <CalendarHeader
        year={selectedDate.getFullYear()}
        month={selectedDate.getMonth()}
        viewMode={viewMode}
        onPrev={handlePrev}
        onNext={handleNext}
        onToday={handleToday}
        onViewModeChange={setViewMode}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={weekStart.toISOString()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="overflow-x-auto scrollbar-hide"
        >
          <div className="flex min-w-0 px-3">
            <div className="w-10 shrink-0 pt-7">
              {hourLabels.map((h) => (
                <div key={h} className="h-12 flex items-start justify-end pr-2">
                  <span className="text-[10px] text-neutral-400">{h}</span>
                </div>
              ))}
            </div>
            <div className="flex-1 grid grid-cols-7">
              {weekDays.map((day, dayIdx) => {
                const dayEvents = events.filter((e) => isSameDay(e.start, day));
                return (
                  <div key={dayIdx} className="border-l border-neutral-200 dark:border-neutral-800">
                    <div
                      className={cn(
                        "text-center py-1 text-xs font-medium",
                        isSameDay(day, new Date())
                          ? "text-primary"
                          : "text-neutral-500"
                      )}
                    >
                      {day.getDate()}
                    </div>
                    <div className="relative">
                      {hourLabels.map((_, hourIdx) => (
                        <div
                          key={hourIdx}
                          className="h-12 border-b border-neutral-100 dark:border-neutral-800"
                        />
                      ))}
                      {dayEvents.map((event) => {
                        const top = ((event.start.getHours() - 8) * 60 + event.start.getMinutes()) * (48 / 60);
                        const height = ((event.end.getTime() - event.start.getTime()) / 60000) * (48 / 60);
                        return (
                          <div
                            key={event.id}
                            className={cn(
                              "absolute left-0.5 right-0.5 rounded-md px-1.5 py-0.5 overflow-hidden border-l-2",
                              event.moveable === "moveable"
                                ? "bg-orange-50 dark:bg-orange-900/20 border-orange-400"
                                : "bg-blue-50 dark:bg-blue-900/20 border-primary"
                            )}
                            style={{ top: `${top}px`, height: `${Math.max(height, 16)}px` }}
                          >
                            <p className="text-[10px] font-medium truncate leading-tight">
                              {event.title}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
