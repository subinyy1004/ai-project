"use client";

import { useAppStore } from "@/lib/store";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowLeft, Check, Search } from "lucide-react";
import { useState } from "react";

interface AttendeeSelectProps {
  onNext: () => void;
  onBack: () => void;
}

export function AttendeeSelect({ onNext, onBack }: AttendeeSelectProps) {
  const users = useAppStore((s) => s.users);
  const attendeeIds = useAppStore((s) => s.createMeetingInput.attendeeIds || []);
  const toggleAttendee = useAppStore((s) => s.toggleAttendee);
  const currentUser = useAppStore((s) => s.currentUser);
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(
    (u) =>
      u.id !== currentUser.id &&
      (search === "" || u.name.includes(search) || u.role.includes(search))
  );

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-neutral-900">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
        <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-semibold">참석자 선택</h1>
      </div>

      <div className="px-4 py-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="이름 또는 역할 검색"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-4 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 space-y-1">
        {filteredUsers.map((user) => {
          const selected = attendeeIds.includes(user.id);
          return (
            <button
              key={user.id}
              onClick={() => toggleAttendee(user.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all",
                selected
                  ? "bg-primary/5 border border-primary/20"
                  : "hover:bg-neutral-50 dark:hover:bg-neutral-800/50 border border-transparent"
              )}
            >
              <Avatar name={user.name} size="md" />
              <div className="flex-1 text-left">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-neutral-500">{user.role}</p>
              </div>
              <div
                className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                  selected
                    ? "bg-primary border-primary"
                    : "border-neutral-300 dark:border-neutral-600"
                )}
              >
                {selected && <Check size={14} className="text-white" />}
              </div>
            </button>
          );
        })}
      </div>

      <div className="px-4 py-3 border-t border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-neutral-500">
            {attendeeIds.length}명 선택
          </span>
          {attendeeIds.length > 0 && (
            <div className="flex -space-x-1">
              {attendeeIds.slice(0, 5).map((id) => {
                const user = users.find((u) => u.id === id);
                if (!user) return null;
                return <Avatar key={id} name={user.name} size="sm" />;
              })}
            </div>
          )}
        </div>
        <Button
          fullWidth
          size="lg"
          onClick={onNext}
          disabled={attendeeIds.length === 0}
        >
          다음 ({attendeeIds.length}명)
        </Button>
      </div>
    </div>
  );
}
