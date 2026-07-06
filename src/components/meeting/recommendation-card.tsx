"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Recommendation } from "@/lib/types";
import { formatTime, getScoreLabel, cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/lib/store";
import { ChevronDown, Users, Clock, Info } from "lucide-react";

interface RecommendationCardProps {
  recommendation: Recommendation;
  index: number;
  isSelected: boolean;
  onSelect: (rec: Recommendation) => void;
  onExpand: (rec: Recommendation) => void;
}

export function RecommendationCard({
  recommendation,
  index,
  isSelected,
  onSelect,
  onExpand,
}: RecommendationCardProps) {
  const [expanded, setExpanded] = useState(false);
  const users = useAppStore((s) => s.users);
  const rec = recommendation;

  const stars = getScoreLabel(rec.score, rec.maxScore);
  const scorePercent = Math.round((rec.score / rec.maxScore) * 100);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "available": return "👍";
      case "adjustable": return "△";
      case "difficult": return "🚫";
      default: return "";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
      className={cn(
        "rounded-xl border transition-all cursor-pointer",
        isSelected
          ? "border-primary bg-primary/5 shadow-card"
          : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-700"
      )}
      onClick={() => onSelect(rec)}
    >
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-neutral-400">#{index + 1}</span>
            <span className="text-sm font-bold text-amber-500">{stars}</span>
            <span className="text-xs font-medium text-neutral-500">
              {scorePercent}%
            </span>
          </div>
          <Badge variant={rec.difficultCount === 0 ? "success" : rec.adjustableCount > 0 ? "warning" : "danger"} size="sm">
            {rec.availableCount}/{rec.totalAttendees} 참석
          </Badge>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <Clock size={16} className="text-primary" />
          <span className="text-base font-semibold">
            {formatTime(rec.startTime)}
          </span>
          <span className="text-sm text-neutral-400">
            ({rec.totalAttendees}명)
          </span>
        </div>

        <div className="flex items-center gap-1.5 mb-3">
          <Users size={14} className="text-neutral-400" />
          <div className="flex -space-x-1">
            {rec.attendeeDetails.map((detail) => {
              const user = users.find((u) => u.id === detail.userId);
              if (!user) return null;
              return (
                <div key={detail.userId} className="relative" title={`${user.name}: ${detail.reason}`}>
                  <Avatar name={user.name} size="sm" />
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-2">
          {rec.reason}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex gap-2 text-[11px]">
            <span className="text-success font-medium">👍 {rec.availableCount}</span>
            <span className="text-orange-500 font-medium">△ {rec.adjustableCount}</span>
            {rec.difficultCount > 0 && (
              <span className="text-danger font-medium">🚫 {rec.difficultCount}</span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(!expanded);
            }}
            className="flex items-center gap-1 text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
          >
            <Info size={14} />
            상세
            <motion.div
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={14} />
            </motion.div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-0 border-t border-neutral-100 dark:border-neutral-800 space-y-2">
              {rec.attendeeDetails.map((detail) => {
                const user = users.find((u) => u.id === detail.userId);
                if (!user) return null;
                return (
                  <div key={detail.userId} className="flex items-center gap-2 py-1">
                    <Avatar name={user.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs text-neutral-400 truncate">{detail.reason}</p>
                    </div>
                    <Badge
                      variant={
                        detail.status === "available"
                          ? "success"
                          : detail.status === "adjustable"
                          ? "warning"
                          : "danger"
                      }
                      size="sm"
                    >
                      {detail.status === "available"
                        ? "👍 가능"
                        : detail.status === "adjustable"
                        ? "△ 조정"
                        : "🚫 어려움"}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
