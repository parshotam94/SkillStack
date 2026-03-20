
"use client";

import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { OfflineStatus } from "@/components/layout/offline-status";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
      <OfflineStatus />
    </div>
  );
}
