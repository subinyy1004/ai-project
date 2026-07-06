"use client";

import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { useAppStore } from "@/lib/store";

export function LoadingProgress() {
  const isLoading = useAppStore((s) => s.isLoading);
  const progress = useAppStore((s) => s.loadingProgress);
  const text = useAppStore((s) => s.loadingText);

  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center py-16 px-8"
    >
      <div className="w-full max-w-xs space-y-4">
        <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 text-center">
          {text}
        </p>
        <Progress value={progress} />
      </div>
    </motion.div>
  );
}
