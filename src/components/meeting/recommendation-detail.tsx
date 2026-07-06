"use client";

import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { formatTime, formatDate } from "@/lib/utils";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface RecommendationDetailProps {
  onNext: () => void;
  onBack: () => void;
}

export function RecommendationDetail({ onNext, onBack }: RecommendationDetailProps) {
  const selectedRecommendation = useAppStore((s) => s.selectedRecommendation);
  const users = useAppStore((s) => s.users);
  const events = useAppStore((s) => s.events);
  const toggleMoveable = useAppStore((s) => s.toggleMoveable);
  const router = useRouter();

  if (!selectedRecommendation) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge variant="success" size="md">👍 가능</Badge>;
      case "adjustable":
        return <Badge variant="warning" size="md">△ 조정 가능</Badge>;
      case "difficult":
        return <Badge variant="danger" size="md">🚫 집중 업무</Badge>;
      default:
        return null;
    }
  };

  const getUserEvents = (userId: string) => {
    return events.filter((e) => e.userId === userId);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-neutral-900">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
        <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-semibold">추천 상세</h1>
      </div>

      <div className="px-4 py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
        <div className="flex items-center gap-3 mb-1">
          <Clock size={18} className="text-primary" />
          <span className="text-xl font-bold">
            {formatTime(selectedRecommendation.startTime)}
          </span>
          <span className="text-sm text-neutral-400">
            ~ {formatTime(selectedRecommendation.endTime)}
          </span>
        </div>
        <p className="text-sm text-neutral-500 ml-7">{selectedRecommendation.reason}</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {selectedRecommendation.attendeeDetails.map((detail, i) => {
          const user = users.find((u) => u.id === detail.userId);
          if (!user) return null;
          const userEvents = getUserEvents(detail.userId);
          const overlappingEvents = userEvents.filter(
            (e) =>
              e.start < selectedRecommendation.endTime &&
              e.end > selectedRecommendation.startTime
          );

          return (
            <motion.div
              key={detail.userId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="px-4 py-3 border-b border-neutral-100 dark:border-neutral-800"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Avatar name={user.name} size="sm" />
                  <span className="text-sm font-medium">{user.name}</span>
                  <span className="text-xs text-neutral-400">{user.role}</span>
                </div>
                {getStatusBadge(detail.status)}
              </div>

              {overlappingEvents.length > 0 && (
                <div className="ml-10 space-y-1">
                  {overlappingEvents.map((event) => (
                    <div key={event.id} className="flex items-center justify-between py-1">
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${event.moveable === "moveable" ? "bg-orange-400" : "bg-primary"}`} />
                        <span className="text-xs text-neutral-600 dark:text-neutral-400 truncate">{event.title}</span>
                        <span className="text-[10px] text-neutral-400 shrink-0">
                          {formatTime(event.start)}
                        </span>
                      </div>
                      {event.moveable === "moveable" && (
                        <Switch
                          checked={event.moveable === "moveable"}
                          onChange={() => toggleMoveable(event.id)}
                          label="이동 가능"
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}

              {detail.reason && (
                <p className="text-xs text-neutral-400 mt-1 ml-10">{detail.reason}</p>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="px-4 py-3 border-t border-neutral-200 dark:border-neutral-800">
        <Button fullWidth size="lg" onClick={onNext}>
          이 시간으로 회의 생성
        </Button>
      </div>
    </div>
  );
}
