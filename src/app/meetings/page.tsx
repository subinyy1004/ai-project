"use client";

import { AppShell } from "@/components/layout/app-shell";
import { MeetingList } from "@/components/meeting/meeting-list";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function MeetingsPage() {
  const router = useRouter();

  return (
    <AppShell>
      <div className="min-h-screen bg-white dark:bg-neutral-900">
        <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
          <h1 className="text-lg font-semibold">Meetings</h1>
        </div>
        <MeetingList />
      </div>

      <button
        onClick={() => router.push("/calendar/create")}
        className="fixed bottom-24 right-4 z-30 w-14 h-14 bg-primary text-white rounded-2xl shadow-elevated flex items-center justify-center active:scale-95 transition-transform"
      >
        <Plus size={24} />
      </button>
    </AppShell>
  );
}
