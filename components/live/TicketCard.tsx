"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Ticket, slaState, fmtMinutes, PRIORITY_LABEL, SOURCE_LABEL, useDemo } from "@/lib/store";

export function useNow(ms = 30_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const h = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(h);
  }, [ms]);
  return now;
}

export function initials(name?: string) {
  if (!name) return "";
  const p = name.split(/\s+/);
  return (p[0]?.[0] || "") + (p[1]?.[0] || "");
}

const prioCls = {
  urgent: "bg-error-100 text-error",
  high: "bg-warning-100 text-warning",
  normal: "bg-sand text-on-surface-muted",
};

export function SlaChip({ t, now }: { t: Ticket; now: number }) {
  if (t.status === "closed") return <span className="px-sm rounded-full bg-success-100 text-success font-body text-body-sm">مغلق</span>;
  if (t.status === "awaiting_verify") return <span className="px-sm rounded-full bg-info-100 text-info font-body text-body-sm">بانتظار الجودة</span>;
  const s = slaState(t, now);
  const cls = s.state === "late" ? "bg-error-100 text-error" : s.state === "risk" ? "bg-warning-100 text-warning" : "bg-success-100 text-success";
  const label = s.state === "late" ? `متأخر ${fmtMinutes(-s.left)}` : s.state === "risk" ? `متبقي ${fmtMinutes(s.left)}` : "في الوقت";
  return <span className={`px-sm rounded-full font-body text-body-sm tabular-nums ${cls}`}>{label}</span>;
}

export function SlaBar({ t, now }: { t: Ticket; now: number }) {
  const s = slaState(t, now);
  const done = t.status === "closed" || t.status === "awaiting_verify";
  const color = done ? "bg-success" : s.state === "late" ? "bg-error" : "bg-secondary";
  return (
    <div className="w-full h-1 rounded-full bg-sand overflow-hidden">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${done ? 100 : Math.max(6, s.ratio * 100)}%` }} />
    </div>
  );
}

export default function TicketCard({ t, now, fresh }: { t: Ticket; now: number; fresh?: boolean }) {
  const assign = useDemo((s) => s.assign);
  const src = SOURCE_LABEL[t.source];
  return (
    <article
      className={`bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm hover:border-primary-500 transition-colors ${
        fresh ? "animate-enter animate-flash" : ""
      }`}
    >
      <Link href={`/console/tickets/${t.id}`} className="flex flex-col gap-sm">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-xs font-numeric text-body-sm tabular-nums text-on-surface-muted">
            <span className="material-symbols-outlined text-[16px]" title={src.label}>{src.icon}</span>#{t.id}
          </span>
          <span className={`px-sm py-xs rounded-full font-body text-body-sm ${prioCls[t.priority]}`}>{PRIORITY_LABEL[t.priority]}</span>
        </div>
        <h3 className="font-label text-label-md text-on-surface">{t.title}</h3>
        <div className="flex items-center justify-between text-on-surface-muted">
          <span className="font-body text-body-sm tabular-nums">{t.unit} · {t.floor}</span>
          <span className="px-sm rounded-full bg-sand text-on-surface font-body text-body-sm">{t.category}</span>
        </div>
        {t.status === "on_hold" && t.holdReason && (
          <div className="flex items-center gap-xs text-warning font-body text-body-sm">
            <span className="material-symbols-outlined text-[16px]">pause_circle</span>
            {t.holdReason} · استئناف متوقع غداً
          </div>
        )}
      </Link>
      <div className="pt-sm border-t border-outline flex flex-col gap-xs">
        <div className="flex items-center justify-between gap-xs">
          {t.assignee ? (
            <span className="flex items-center gap-xs">
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-[11px]">{initials(t.assignee)}</span>
              <span className="font-body text-body-sm text-on-surface-muted">{t.assignee}</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => assign(t.id)}
              className="flex items-center gap-xs h-7 px-sm rounded-md bg-primary text-on-primary font-label text-[13px] hover:bg-primary-500"
            >
              <span className="material-symbols-outlined text-[16px]">person_add</span>
              تعيين فني
            </button>
          )}
          <SlaChip t={t} now={now} />
        </div>
        <SlaBar t={t} now={now} />
      </div>
    </article>
  );
}
