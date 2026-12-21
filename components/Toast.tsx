"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useDemo } from "@/lib/store";
import { startSync } from "@/lib/sync";

// Shows the latest event from anywhere in the demo (another window included).
export default function Toast() {
  const toast = useDemo((s) => s.toast);
  const dismiss = useDemo((s) => s.dismissToast);
  const path = usePathname();
  useEffect(() => startSync(), []);
  useEffect(() => {
    if (!toast) return;
    const h = setTimeout(dismiss, 4500);
    return () => clearTimeout(h);
  }, [toast, dismiss]);
  // The tour page shows the screens in frames, which show their own toasts; old toasts from an earlier visit are skipped.
  if (!toast || path === "/tour" || Date.now() - toast.id > 6000) return null;
  return (
    <div className="fixed bottom-lg left-lg z-[100] max-w-sm animate-enter" role="status">
      <div className="flex items-center gap-md bg-primary text-on-primary rounded-lg px-lg py-md shadow-[0_16px_40px_rgba(15,59,60,.25)] border border-secondary/40">
        <span className="material-symbols-outlined text-secondary">notifications_active</span>
        <span className="font-label text-label-md">{toast.text}</span>
        <button onClick={dismiss} className="text-on-primary/70 hover:text-on-primary" aria-label="إغلاق">
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>
    </div>
  );
}
