"use client";
import { useDemo } from "@/lib/store";

export default function ResetDemo() {
  const reset = useDemo((s) => s.reset);
  return (
    <button
      type="button"
      onClick={reset}
      className="h-[48px] px-xl rounded-md border border-on-primary/30 font-label text-label-md flex items-center gap-sm hover:bg-primary-500/40"
      title="يرجّع كل البيانات لأول الديمو"
    >
      <span className="material-symbols-outlined">restart_alt</span>
      إعادة الديمو من الأول
    </button>
  );
}
