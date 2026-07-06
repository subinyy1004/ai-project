"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { MonthView } from "@/components/calendar/month-view";
import { WeekView } from "@/components/calendar/week-view";
import { useAppStore } from "@/lib/store";
import { EventCard } from "@/components/calendar/event-card";
import { ErrorState } from "@/components/shared/error-state";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { MoveableToggle } from "@/components/meeting/moveable-toggle";
import { CalendarEvent } from "@/lib/types";
import { isSameDay, formatTime, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Clock } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CalendarPage() {
  const viewMode = useAppStore((s) => s.viewMode);
  const selectedDate = useAppStore((s) => s.selectedDate);
  const events = useAppStore((s) => s.events);
  const error = useAppStore((s) => s.error);
  const setError = useAppStore((s) => s.setError);
  const router = useRouter();

  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  const dayEvents = events.filter((e) => isSameDay(e.start, selectedDate));

  if (error) {
    return (
      <AppShell>
        <div className="min-h-screen bg-white dark:bg-neutral-900 flex items-center justify-center">
          <ErrorState
            title="데이터를 불러오지 못했습니다"
            description={error}
            onRetry={() => setError(null)}
          />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-white dark:bg-neutral-900">
        {viewMode === "month" ? <MonthView /> : <WeekView />}

        <div className="px-4 mt-2 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-neutral-600 dark:text-neutral-400">
              {selectedDate.getMonth() + 1}월 {selectedDate.getDate()}일 일정
            </h2>
            <span className="text-xs text-neutral-400">
              {dayEvents.length}개
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDate.toISOString()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-1"
            >
              {dayEvents.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-sm text-neutral-400">일정이 없습니다</p>
                </div>
              ) : (
                dayEvents.map((event) => (
                  <button
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className="w-full text-left"
                  >
                    <EventCard key={event.id} event={event} />
                  </button>
                ))
              )}
            </motion.div>
          </AnimatePresence>

          {dayEvents.filter((e) => e.moveable === "moveable").length > 0 && (
            <div className="mt-4">
              <MoveableToggle events={dayEvents.filter((e) => e.moveable === "moveable")} />
            </div>
          )}
        </div>
      </div>

      <BottomSheet
        open={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        title="일정 상세"
      >
        {selectedEvent && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold">{selectedEvent.title}</h3>
              <div className="flex items-center gap-2 mt-2 text-sm text-neutral-500">
                <Clock size={14} />
                <span>{formatTime(selectedEvent.start)} ~ {formatTime(selectedEvent.end)}</span>
              </div>
              <p className="text-xs text-neutral-400 mt-1">
                {formatDate(selectedEvent.start)}
              </p>
            </div>
            <Badge
              variant={selectedEvent.moveable === "moveable" ? "warning" : "primary"}
              size="sm"
            >
              {selectedEvent.moveable === "moveable" ? "이동 가능" : "고정"}
            </Badge>
          </div>
        )}
      </BottomSheet>

      <button
        onClick={() => router.push("/calendar/create")}
        className="fixed bottom-24 right-4 z-30 w-14 h-14 bg-primary text-white rounded-2xl shadow-elevated flex items-center justify-center active:scale-95 transition-transform"
      >
        <Plus size={24} />
      </button>
    </AppShell>
  );
}
