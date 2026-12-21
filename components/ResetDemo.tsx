"use client";
import { useDemo } from "@/lib/store";
import { syncEnabled } from "@/lib/sync";

export default function ResetDemo() {
  const reset = useDemo((s) => s.reset);
  return (
    <>
    <span
      className="h-[48px] px-lg rounded-md bg-primary-700/60 font-body text-body-sm flex items-center gap-sm"
      title={syncEnabled ? "كل الأجهزة بتشوف نفس الديمو لحظياً" : "البيانات محفوظة في المتصفح ده بس"}
    >
      <span className={`w-2 h-2 rounded-full ${syncEnabled ? "bg-success-100" : "bg-secondary"}`} />
      {syncEnabled ? "متزامن بين الأجهزة" : "وضع محلي"}
    </span>
    <button
      type="button"
      onClick={reset}
      className="h-[48px] px-xl rounded-md border border-on-primary/30 font-label text-label-md flex items-center gap-sm hover:bg-primary-500/40"
      title="يرجّع كل البيانات لأول الديمو"
    >
      <span className="material-symbols-outlined">restart_alt</span>
      إعادة الديمو من الأول
    </button>
    </>
  );
}
