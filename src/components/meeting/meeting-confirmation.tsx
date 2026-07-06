"use client";

import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Clock, Check } from "lucide-react";
import { formatTime, formatDate } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface MeetingConfirmationProps {
  onBack: () => void;
}

export function MeetingConfirmation({ onBack }: MeetingConfirmationProps) {
  const selectedRecommendation = useAppStore((s) => s.selectedRecommendation);
  const createMeetingInput = useAppStore((s) => s.createMeetingInput);
  const currentUser = useAppStore((s) => s.currentUser);
  const users = useAppStore((s) => s.users);
  const createMeeting = useAppStore((s) => s.createMeeting);
  const showToast = useAppStore((s) => s.showToast);
  const resetCreation = useAppStore((s) => s.resetCreation);
  const router = useRouter();

  const [confirming, setConfirming] = useState(false);

  if (!selectedRecommendation) return null;

  const attendees = users.filter((u) =>
    createMeetingInput.attendeeIds?.includes(u.id)
  );

  const handleConfirm = () => {
    setConfirming(true);
    createMeeting();
    showToast("회의가 생성되었습니다.", "success");
    setTimeout(() => {
      resetCreation();
      router.push("/calendar");
    }, 800);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-neutral-900">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
        <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-semibold">참석 확인</h1>
      </div>

      <div className="flex-1 px-4 py-6 space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-1">{createMeetingInput.title}</h2>
          <p className="text-sm text-neutral-500">
            {formatDate(selectedRecommendation.startTime)}
          </p>
          <div className="flex items-center justify-center gap-2 mt-1">
            <Clock size={16} className="text-neutral-400" />
            <span className="text-base font-semibold">
              {formatTime(selectedRecommendation.startTime)} ~ {formatTime(selectedRecommendation.endTime)}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
            참석자 ({attendees.length}명)
          </p>
          {attendees.map((user, i) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800/50"
            >
              <div className="flex items-center gap-2">
                <Avatar name={user.name} size="sm" />
                <span className="text-sm font-medium">{user.name}</span>
              </div>
              <div className="flex gap-1">
                <Button size="sm" variant="primary" className="h-8 px-3 text-xs">
                  참석
                </Button>
                <Button size="sm" variant="ghost" className="h-8 px-3 text-xs">
                  조정 요청
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
            메모 (선택)
          </p>
          <textarea
            placeholder="참석자에게 전달할 메모가 있다면 입력하세요"
            className="w-full h-20 px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none placeholder:text-neutral-400"
          />
        </div>
      </div>

      <div className="px-4 py-3 border-t border-neutral-200 dark:border-neutral-800">
        <Button
          fullWidth
          size="lg"
          onClick={handleConfirm}
          disabled={confirming}
        >
          {confirming ? (
            <span className="flex items-center gap-2">
              <Check size={18} />
              생성 완료
            </span>
          ) : (
            "회의 생성하기"
          )}
        </Button>
      </div>
    </div>
  );
}
