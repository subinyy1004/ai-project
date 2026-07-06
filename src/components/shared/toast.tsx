"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, X } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Toast() {
  const toast = useAppStore((s) => s.toast);
  const clearToast = useAppStore((s) => s.clearToast);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(clearToast, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, clearToast]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-24 left-4 right-4 z-50 max-w-lg mx-auto"
        >
          <div
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl shadow-elevated border",
              toast.type === "success"
                ? "bg-white dark:bg-neutral-800 border-green-200 dark:border-green-800"
                : "bg-white dark:bg-neutral-800 border-red-200 dark:border-red-800"
            )}
          >
            {toast.type === "success" ? (
              <CheckCircle size={20} className="text-success shrink-0" />
            ) : (
              <XCircle size={20} className="text-danger shrink-0" />
            )}
            <span className="text-sm font-medium flex-1">{toast.message}</span>
            <button onClick={clearToast} className="shrink-0">
              <X size={16} className="text-neutral-400" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
