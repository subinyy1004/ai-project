"use client";

import { useAppStore } from "@/lib/store";
import { Meeting } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { formatDate, formatTime } from "@/lib/utils";
import { motion } from "framer-motion";
import { CalendarCheck, CalendarClock, Clock, Calendar, Users, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

const tabs = ["내가 만든 회의", "참석 요청"] as const;

export function MeetingList() {
  const meetings = useAppStore((s) => s.meetings);
  const currentUser = useAppStore((s) => s.currentUser);
  const confirmAttendance = useAppStore((s) => s.confirmAttendance);
  const showToast = useAppStore((s) => s.showToast);
  const router = useRouter();

  const myMeetings = meetings.filter((m) => m.organizerId === currentUser.id);
  const pendingRequests = meetings.filter(
    (m) =>
      m.organizerId !== currentUser.id &&
      m.confirmationStatus[currentUser.id] === "pending"
  );

  const handleConfirm = (meetingId: string, userId: string, status: "confirmed" | "adjustment_requested") => {
    confirmAttendance(meetingId, userId, status);
    showToast(
      status === "confirmed"
        ? "참석이 확정되었습니다."
        : "조정 요청이 전송되었습니다.",
      "success"
    );
  };

  if (meetings.length === 0) {
    return (
      <EmptyState
        icon={<CalendarCheck size={48} />}
        title="아직 회의가 없습니다"
        actionLabel="회의 만들기"
        onAction={() => router.push("/calendar/create")}
      />
    );
  }

  return (
    <div className="px-4 py-4 space-y-4">
      {pendingRequests.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-orange-500 mb-3 flex items-center gap-1">
            <CalendarClock size={16} />
            참석 요청 ({pendingRequests.length})
          </h2>
          <div className="space-y-3">
            {pendingRequests.map((meeting, i) => (
              <MeetingRequestCard
                key={meeting.id}
                meeting={meeting}
                index={i}
                onConfirm={handleConfirm}
              />
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 mb-3">
          내 회의 ({myMeetings.length})
        </h2>
        {myMeetings.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-sm text-neutral-400">아직 만든 회의가 없습니다</p>
          </div>
        ) : (
          <div className="space-y-3">
            {myMeetings.map((meeting, i) => (
              <MeetingCard key={meeting.id} meeting={meeting} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MeetingCard({ meeting, index }: { meeting: Meeting; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-sm font-semibold flex-1">{meeting.title}</h3>
          <Badge
            variant={
              meeting.status === "confirmed" ? "success" : "warning"
            }
            size="sm"
          >
            {meeting.status === "confirmed" ? "확정" : "대기중"}
          </Badge>
        </div>
        <div className="flex items-center gap-3 text-xs text-neutral-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {formatDate(meeting.startTime)}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {formatTime(meeting.startTime)} ~ {formatTime(meeting.endTime)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex -space-x-1">
            {meeting.attendees.map((user) => (
              <Avatar key={user.id} name={user.name} size="sm" />
            ))}
          </div>
          <span className="text-xs text-neutral-400">
            {meeting.attendees.length}명
          </span>
        </div>
      </Card>
    </motion.div>
  );
}

function MeetingRequestCard({
  meeting,
  index,
  onConfirm,
}: {
  meeting: Meeting;
  index: number;
  onConfirm: (meetingId: string, userId: string, status: "confirmed" | "adjustment_requested") => void;
}) {
  const currentUser = useAppStore((s) => s.currentUser);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="p-4 border-orange-200 dark:border-orange-900">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-sm font-semibold flex-1">{meeting.title}</h3>
          <Badge variant="warning" size="sm">참석 필요</Badge>
        </div>
        <div className="flex items-center gap-3 text-xs text-neutral-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {formatDate(meeting.startTime)}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {formatTime(meeting.startTime)} ~ {formatTime(meeting.endTime)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="primary"
            className="flex-1 h-9 text-xs"
            onClick={() => onConfirm(meeting.id, currentUser.id, "confirmed")}
          >
            참석
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="flex-1 h-9 text-xs"
            onClick={() => onConfirm(meeting.id, currentUser.id, "adjustment_requested")}
          >
            조정 요청
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
