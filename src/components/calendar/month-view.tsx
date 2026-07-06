"use client";

import { useMemo } from "react";
import { CalendarHeader } from "./calendar-header";
import { DayCell } from "./day-cell";
import { getDaysInMonth, isSameDay } from "@/lib/utils";
import { useAppStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";

const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

export function MonthView() {
  const selectedDate = useAppStore((s) => s.selectedDate);
  const setSelectedDate = useAppStore((s) => s.setSelectedDate);
  const viewMode = useAppStore((s) => s.viewMode);
  const setViewMode = useAppStore((s) => s.setViewMode);

  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();

  const days = useMemo(() => getDaysInMonth(year, month), [year, month]);

  const handlePrev = () => {
    const d = new Date(year, month - 1, 1);
    setSelectedDate(d);
  };

  const handleNext = () => {
    const d = new Date(year, month + 1, 1);
    setSelectedDate(d);
  };

  const handleToday = () => {
    setSelectedDate(new Date());
  };

  return (
    <div>
      <CalendarHeader
        year={year}
        month={month}
        viewMode={viewMode}
        onPrev={handlePrev}
        onNext={handleNext}
        onToday={handleToday}
        onViewModeChange={setViewMode}
      />
      <div className="px-3">
        <div className="grid grid-cols-7 mb-1">
          {dayNames.map((name) => (
            <div
              key={name}
              className="text-center text-[11px] font-medium text-neutral-400 dark:text-neutral-500 py-1"
            >
              {name}
            </div>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${year}-${month}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.15 }}
            className="grid grid-cols-7"
          >
            {days.map((date, i) => {
              const day = {
                date,
                events: [],
                isCurrentMonth: date.getMonth() === month,
                isToday: isSameDay(date, new Date()),
              };
              return (
                <DayCell
                  key={i}
                  day={day}
                  isSelected={isSameDay(date, selectedDate)}
                  onSelect={setSelectedDate}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
