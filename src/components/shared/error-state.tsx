"use client";

import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "오류가 발생했습니다",
  description = "다시 시도해 주세요",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      <AlertCircle size={40} className="text-danger mb-4" />
      <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100 mb-1">{title}</h3>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">{description}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="secondary" size="md">
          다시 시도
        </Button>
      )}
    </div>
  );
}
