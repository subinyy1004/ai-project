import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  format,
  isSameDay as dfIsSameDay,
  isToday as dfIsToday,
  addMinutes as dfAddMinutes,
  startOfMonth,
  endOfMonth,
  getDaysInMonth as dfGetDaysInMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
} from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(date: Date): string {
  return format(date, "HH:mm");
}

export function formatDate(date: Date): string {
  return format(date, "yyyy년 M월 d일 (EEE)");
}

export function formatDateShort(date: Date): string {
  return format(date, "M/d (EEE)");
}

export function getDaysInMonth(year: number, month: number): Date[] {
  const firstDay = startOfMonth(new Date(year, month));
  const lastDay = endOfMonth(new Date(year, month));
  const monthDays = eachDayOfInterval({ start: firstDay, end: lastDay });

  const startPad = firstDay.getDay();
  const leadingDays: Date[] = [];
  for (let i = startPad - 1; i >= 0; i--) {
    const d = new Date(year, month, -i);
    leadingDays.push(d);
  }

  const totalSlots = 42;
  const remaining = totalSlots - leadingDays.length - monthDays.length;
  const trailingDays: Date[] = [];
  for (let i = 1; i <= remaining; i++) {
    trailingDays.push(new Date(year, month + 1, i));
  }

  return [...leadingDays, ...monthDays, ...trailingDays];
}

export function isSameDay(a: Date, b: Date): boolean {
  return dfIsSameDay(a, b);
}

export function isToday(date: Date): boolean {
  return dfIsToday(date);
}

export function addMinutes(date: Date, minutes: number): Date {
  return dfAddMinutes(date, minutes);
}

export function getWeekDays(date: Date): Date[] {
  const start = startOfWeek(date, { weekStartsOn: 0 });
  const end = endOfWeek(date, { weekStartsOn: 0 });
  return eachDayOfInterval({ start, end });
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function getScoreLabel(score: number, maxScore: number): string {
  const ratio = score / maxScore;
  if (ratio >= 0.9) return "★★★★★";
  if (ratio >= 0.7) return "★★★★☆";
  if (ratio >= 0.5) return "★★★☆☆";
  if (ratio >= 0.3) return "★★☆☆☆";
  return "★☆☆☆☆";
}
