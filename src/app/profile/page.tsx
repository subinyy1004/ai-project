"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";
import { Clock, Bell, Calendar, Sun, Save } from "lucide-react";
import { useState } from "react";

export default function ProfilePage() {
  const currentUser = useAppStore((s) => s.currentUser);
  const profiles = useAppStore((s) => s.profiles);
  const profile = profiles.find((p) => p.userId === currentUser.id);

  const [workingStart, setWorkingStart] = useState(profile?.workingHours.start || "09:00");
  const [workingEnd, setWorkingEnd] = useState(profile?.workingHours.end || "18:00");
  const [notifications, setNotifications] = useState(profile?.notifications ?? true);
  const [preferredTimes, setPreferredTimes] = useState<string[]>(
    profile?.preferredMeetingTimes || ["10:00", "11:00", "14:00", "15:00", "16:00"]
  );
  const showToast = useAppStore((s) => s.showToast);
  const updateProfile = useAppStore((s) => s.updateProfile);

  const allTimes = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

  const togglePreferredTime = (time: string) => {
    setPreferredTimes((prev) =>
      prev.includes(time) ? prev.filter((t) => t !== time) : [...prev, time].sort()
    );
  };

  const handleSave = () => {
    updateProfile(currentUser.id, {
      workingHours: { start: workingStart, end: workingEnd },
      preferredMeetingTimes: preferredTimes,
      notifications,
    });
    showToast("프로필이 저장되었습니다.", "success");
  };

  return (
    <AppShell>
      <div className="min-h-screen bg-white dark:bg-neutral-900">
        <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
          <h1 className="text-lg font-semibold">Profile</h1>
        </div>

        <div className="px-4 py-6 space-y-6">
          <div className="flex items-center gap-4 px-4 py-4">
            <Avatar name={currentUser.name} size="lg" />
            <div>
              <h2 className="text-base font-semibold">{currentUser.name}</h2>
              <p className="text-sm text-neutral-500">{currentUser.role}</p>
              <p className="text-xs text-neutral-400">{currentUser.email}</p>
            </div>
          </div>

          <Card className="p-4 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
              <Clock size={16} />
              근무시간
            </div>
            <div className="flex items-center gap-3">
              <input
                type="time"
                value={workingStart}
                onChange={(e) => setWorkingStart(e.target.value)}
                className="flex-1 h-10 px-3 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <span className="text-neutral-400">~</span>
              <input
                type="time"
                value={workingEnd}
                onChange={(e) => setWorkingEnd(e.target.value)}
                className="flex-1 h-10 px-3 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </Card>

          <Card className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
              <Sun size={16} />
              회의 선호시간
            </div>
            <p className="text-xs text-neutral-400">선호하는 회의 시간을 선택하세요</p>
            <div className="flex flex-wrap gap-2">
              {allTimes.map((time) => (
                <button
                  key={time}
                  onClick={() => togglePreferredTime(time)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    preferredTimes.includes(time)
                      ? "bg-primary text-white"
                      : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
              <Bell size={16} />
              알림
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">알림 설정</span>
              <Switch checked={notifications} onChange={setNotifications} />
            </div>
          </Card>

          <Button fullWidth size="lg" onClick={handleSave}>
            <Save size={16} />
            저장
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
