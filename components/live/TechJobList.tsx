"use client";
import Link from "next/link";
import { useState } from "react";
import { useDemo, useReady, TECHNICIAN, Ticket, PRIORITY_LABEL } from "@/lib/store";
import { SlaChip, useNow } from "./TicketCard";

const CAT_ICON: Record<string, string> = {
  سباكة: "water_drop", نظافة: "cleaning_services", تكييف: "ac_unit", كهرباء: "bolt", مدني: "door_front", "سلالم ومصاعد": "escalator", عام: "build",
};
const DOT = { urgent: "bg-error", high: "bg-warning", normal: "bg-primary" };
const PRIO = { urgent: "bg-error-100 text-error", high: "bg-warning-100 text-warning", normal: "bg-primary-100 text-primary" };

type Tab = "new" | "progress" | "verify";

function JobCard({ t, now }: { t: Ticket; now: number }) {
  return (
    <Link
      href={t.status === "in_progress" ? `/m/tech/job/complete?id=${t.id}` : `/m/tech/job?id=${t.id}`}
      className="w-full bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md animate-enter"
    >
      <div className="flex items-center justify-between gap-sm">
        <div className="flex items-center gap-sm">
          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${DOT[t.priority]}`} aria-hidden="true" />
          <span className="font-numeric text-numeric-md text-on-surface tabular-nums">#{t.id}</span>
          <span className={`px-sm py-xs rounded-full font-body text-body-sm ${PRIO[t.priority]}`}>{PRIORITY_LABEL[t.priority]}</span>
        </div>
        <SlaChip t={t} now={now} />
      </div>
      <div className="flex items-start gap-md">
        <div className="w-10 h-10 rounded-md bg-primary-100 text-primary flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[22px]">{CAT_ICON[t.category] ?? "build"}</span>
        </div>
        <div className="flex flex-col gap-xs min-w-0 flex-1">
          <h2 className="font-label text-label-md text-on-surface">{t.title} — {t.category}</h2>
          <p className="font-body text-body-sm text-on-surface-muted">{t.unit} · {t.floor}</p>
        </div>
      </div>
      <div className="pt-sm border-t border-outline flex items-center justify-between gap-sm text-on-surface-muted">
        <div className="flex items-center gap-xs">
          <span className="material-symbols-outlined text-[16px] text-primary">{t.source === "qr" ? "qr_code_2" : "directions_walk"}</span>
          <span className="font-body text-body-sm">{t.source === "qr" ? "بلاغ زائر بالـ QR" : "على بُعد 80 م"}</span>
        </div>
        <span className="text-primary inline-flex items-center gap-xs">
          <span className="font-body text-body-sm">{t.status === "in_progress" ? "إنهاء المهمة" : "التفاصيل"}</span>
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
        </span>
      </div>
    </Link>
  );
}

export default function TechJobList() {
  const ready = useReady();
  const tickets = useDemo((s) => s.tickets);
  const now = useNow();
  const mine = tickets.filter((t) => t.assignee === TECHNICIAN);
  const groups: Record<Tab, Ticket[]> = {
    new: mine.filter((t) => t.status === "assigned"),
    progress: mine.filter((t) => t.status === "in_progress"),
    verify: mine.filter((t) => t.status === "awaiting_verify" || t.status === "closed"),
  };
  const [tab, setTab] = useState<Tab | null>(null);
  const active: Tab = tab ?? (groups.new.length ? "new" : "progress");
  const tabs: { key: Tab; label: string }[] = [
    { key: "new", label: "جديدة" },
    { key: "progress", label: "قيد التنفيذ" },
    { key: "verify", label: "بانتظار التحقق" },
  ];
  return (
    <>
      <nav aria-label="حالة المهام" className="px-lg pb-md">
        <div className="grid grid-cols-3 gap-xs p-xs rounded-md bg-sand border border-outline">
          {tabs.map((x) => (
            <button
              key={x.key}
              type="button"
              aria-pressed={active === x.key}
              onClick={() => setTab(x.key)}
              className={`py-sm px-xs rounded-sm flex items-center justify-center gap-xs transition-colors duration-state-change font-label text-[13px] ${
                active === x.key ? "bg-surface-raised text-primary border border-outline" : "text-on-surface-muted hover:text-on-surface"
              }`}
            >
              {x.label} ({ready ? groups[x.key].length : 0})
            </button>
          ))}
        </div>
      </nav>
      <main className="flex-1 px-lg flex flex-col gap-md pb-[140px]">
        {ready && groups[active].map((t) => <JobCard key={t.id} t={t} now={now} />)}
        {ready && !groups[active].length && (
          <p className="text-center text-on-surface-muted font-body text-body-md py-2xl">لا توجد مهام هنا الآن</p>
        )}
      </main>
    </>
  );
}
