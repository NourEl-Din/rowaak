"use client";
import Link from "next/link";
import { useDemo, useReady, openTicketCount, ago, Ticket, Activity, STATUS_LABEL } from "@/lib/store";
import { SlaChip, SlaBar, useNow, initials } from "./TicketCard";

const CAT_ICON: Record<string, string> = {
  سباكة: "water_drop", نظافة: "cleaning_services", تكييف: "ac_unit", كهرباء: "bolt", مدني: "door_front", عام: "report",
};

export function OpenCount() {
  const ready = useReady();
  const n = useDemo((s) => openTicketCount(s));
  return <>{ready ? n : 27}</>;
}

// Tickets raised during this demo session, shown on top of the critical list.
function useSessionTickets(): Ticket[] {
  const tickets = useDemo((s) => s.tickets);
  const seededAt = useDemo((s) => s.seededAt);
  return tickets.filter((t) => t.createdAt > seededAt);
}

export function CriticalCount() {
  const ready = useReady();
  const n = useSessionTickets().length;
  return <>{5 + (ready ? n : 0)}</>;
}

export function CriticalRows() {
  const ready = useReady();
  const list = useSessionTickets();
  const now = useNow();
  if (!ready) return null;
  return (
    <>
      {list.map((t) => (
        <Link key={t.id} href={`/console/tickets/${t.id}`} className="py-md first:pt-0 flex flex-wrap items-center justify-between gap-md animate-enter hover:bg-sand/40 rounded-md">
          <div className="flex items-center gap-md min-w-0">
            <div className="w-10 h-10 rounded-md bg-secondary-100 flex items-center justify-center text-secondary-700 shrink-0">
              <span className="material-symbols-outlined text-[20px]">{CAT_ICON[t.category] ?? "report"}</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-md text-on-surface">
                {t.title} <span className="font-numeric text-body-sm text-on-surface-muted">#{t.id}</span>
              </span>
              <span className="font-body text-body-sm text-on-surface-muted">
                {t.unit} · {t.source === "qr" ? "بلاغ زائر بالـ QR" : t.floor} · {STATUS_LABEL[t.status]}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-lg shrink-0">
            <div className="flex items-center gap-sm">
              {t.assignee ? (
                <>
                  <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm">{initials(t.assignee)}</div>
                  <span className="font-body text-body-sm text-on-surface-muted">{t.assignee}</span>
                </>
              ) : (
                <span className="font-body text-body-sm text-warning">غير معيّن</span>
              )}
            </div>
            <div className="flex flex-col items-end gap-xs min-w-[120px]">
              <SlaChip t={t} now={now} />
              <div className="w-24">
                <SlaBar t={t} now={now} />
              </div>
            </div>
          </div>
        </Link>
      ))}
    </>
  );
}

const TONE: Record<Activity["tone"], { cls: string; icon: string }> = {
  ok: { cls: "bg-success-100 text-success", icon: "check_circle" },
  warn: { cls: "bg-warning-100 text-warning", icon: "schedule" },
  bad: { cls: "bg-error-100 text-error", icon: "error" },
  info: { cls: "bg-primary-100 text-primary", icon: "engineering" },
};

export function ActivityRows() {
  const ready = useReady();
  const activity = useDemo((s) => s.activity);
  const seededAt = useDemo((s) => s.seededAt);
  useNow();
  if (!ready) return null;
  return (
    <>
      {activity
        .filter((a) => a.at > seededAt)
        .slice(0, 4)
        .map((a) => (
          <div key={a.at} className="flex items-start gap-md animate-enter">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${TONE[a.tone].cls}`}>
              <span className="material-symbols-outlined text-[18px]">{TONE[a.tone].icon}</span>
            </div>
            <div className="flex flex-col gap-xs">
              <p className="font-body text-body-md text-on-surface">{a.text}</p>
              <span className="font-body text-body-sm text-on-surface-muted">{ago(a.at)}</span>
            </div>
          </div>
        ))}
    </>
  );
}
