
"use client";

import { useState, useEffect } from "react";
import { WifiOff, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

export function OfflineStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const [showStatus, setShowStatus] = useState(false);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const handleOnline = () => {
      setIsOnline(true);
      setShowStatus(true);
      setTimeout(() => setShowStatus(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowStatus(true);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!showStatus && isOnline) return null;

  return (
    <div 
      className={cn(
        "fixed bottom-6 right-6 z-[100] animate-in slide-in-from-bottom-4 flex items-center gap-3 px-5 py-3 rounded-2xl shadow-2xl border transition-all duration-500",
        isOnline 
          ? "bg-emerald-500 text-white border-emerald-400" 
          : "bg-slate-900 text-white border-slate-800"
      )}
    >
      {isOnline ? (
        <>
          <Wifi className="w-5 h-5 animate-pulse" />
          <span className="text-sm font-bold font-headline">Back Online</span>
        </>
      ) : (
        <>
          <WifiOff className="w-5 h-5 text-accent animate-pulse" />
          <span className="text-sm font-bold font-headline">Working Offline</span>
        </>
      )}
    </div>
  );
}
