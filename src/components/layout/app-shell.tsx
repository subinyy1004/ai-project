"use client";

import { ReactNode } from "react";
import { BottomNav } from "./bottom-nav";
import { Toast } from "@/components/shared/toast";
import { usePathname } from "next/navigation";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const hideNav = pathname.includes("/calendar/create");

  return (
    <div className="flex flex-col min-h-screen max-w-lg mx-auto bg-white dark:bg-neutral-900">
      <main className={`flex-1 ${hideNav ? "" : "pb-20"}`}>
        {children}
      </main>
      {!hideNav && <BottomNav />}
      <Toast />
    </div>
  );
}
