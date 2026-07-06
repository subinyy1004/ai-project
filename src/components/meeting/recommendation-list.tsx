"use client";

import { useAppStore } from "@/lib/store";
import { RecommendationCard } from "./recommendation-card";
import { LoadingProgress } from "@/components/shared/loading-progress";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CalendarClock, Sparkles } from "lucide-react";
import { formatTime } from "@/lib/utils";
import { motion } from "framer-motion";

interface RecommendationListProps {
  onNext: () => void;
  onBack: () => void;
}

export function RecommendationList({ onNext, onBack }: RecommendationListProps) {
  const recommendations = useAppStore((s) => s.recommendations);
  const isLoading = useAppStore((s) => s.isLoading);
  const selectedRecommendation = useAppStore((s) => s.selectedRecommendation);
  const selectRecommendation = useAppStore((s) => s.selectRecommendation);
  const createMeetingInput = useAppStore((s) => s.createMeetingInput);

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen bg-white dark:bg-neutral-900">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-semibold">AI 추천 시간</h1>
        </div>
        <LoadingProgress />
      </div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <div className="flex flex-col min-h-screen bg-white dark:bg-neutral-900">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-semibold">AI 추천 시간</h1>
        </div>
        <EmptyState
          icon={<CalendarClock size={48} />}
          title="추천 시간이 없습니다"
          description="모두가 가능한 시간은 없습니다. 가장 부담이 적은 시간을 추천합니다."
          actionLabel="다시 시도"
          onAction={() => {
            const state = useAppStore.getState();
            state.generateRecommendations();
          }}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="sticky top-0 z-10 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-semibold">AI 추천 시간</h1>
            <p className="text-xs text-neutral-500">
              {createMeetingInput.attendeeIds?.length}명의 일정을 분석했어요
            </p>
          </div>
          <Sparkles size={20} className="text-primary" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {recommendations.map((rec, i) => (
          <RecommendationCard
            key={rec.id}
            recommendation={rec}
            index={i}
            isSelected={selectedRecommendation?.id === rec.id}
            onSelect={selectRecommendation}
            onExpand={selectRecommendation}
          />
        ))}
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="px-4 py-3 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900"
      >
        <Button
          fullWidth
          size="lg"
          onClick={onNext}
          disabled={!selectedRecommendation}
        >
          {selectedRecommendation
            ? `${formatTime(selectedRecommendation.startTime)} 선택하기`
            : "시간을 선택해 주세요"}
        </Button>
      </motion.div>
    </div>
  );
}
