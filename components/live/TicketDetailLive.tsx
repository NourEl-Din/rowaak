"use client";
import { useDemo, useReady, STATUS_LABEL, TicketStatus } from "@/lib/store";
import { useTicket } from "./TicketScreen";
import { initials } from "./TicketCard";

const CHIP: Record<TicketStatus, string> = {
  new: "bg-info-100 text-info",
  assigned: "bg-secondary-100 text-secondary-700",
  in_progress: "bg-primary-100 text-primary",
  awaiting_verify: "bg-warning-100 text-warning",
  on_hold: "bg-sand text-on-surface-muted",
  closed: "bg-success-100 text-success",
};

export function StatusChip() {
  const t = useTicket();
  return (
    <span className={`inline-flex items-center gap-xs px-md py-xs rounded-full font-label text-label-md ${CHIP[t.status]}`}>
      {STATUS_LABEL[t.status]}
    </span>
  );
}

const STEPS: { label: string; at: TicketStatus[] }[] = [
  { label: "تم الاستلام", at: ["new"] },
  { label: "تم التعيين", at: ["assigned", "on_hold"] },
  { label: "قيد التنفيذ", at: ["in_progress"] },
  { label: "بانتظار التحقق", at: ["awaiting_verify"] },
  { label: "مغلق", at: ["closed"] },
];

export function Stepper() {
  const t = useTicket();
  const cur = STEPS.findIndex((s) => s.at.includes(t.status));
  return (
    <div className="grid grid-cols-5 gap-sm items-start">
      {STEPS.map((s, i) => {
        const done = i < cur || t.status === "closed";
        const active = i === cur && t.status !== "closed";
        return (
          <div key={s.label} className="flex flex-col items-center gap-xs text-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-numeric text-body-sm tabular-nums transition-colors duration-surface-enter ${
                done ? "bg-success text-surface-raised" : active ? "bg-primary text-on-primary ring-4 ring-secondary/40" : "bg-sand border border-outline text-on-surface-muted"
              }`}
            >
              {done ? <span className="material-symbols-outlined text-[18px]">check</span> : i + 1}
            </div>
            <span className={active ? "font-label text-label-md text-primary" : `font-body text-body-sm ${done ? "text-on-surface" : "text-on-surface-muted"}`}>
              {s.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const hhmm = (at: number) => new Date(at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

// Live entries on top; the Stitch sample history stays only for TK-1042.
export function LiveTimeline() {
  const t = useTicket();
  const ready = useReady();
  const seededAt = useDemo((s) => s.seededAt);
  if (!ready) return null;
  const entries = (t.id === "TK-1042" ? t.timeline.filter((e) => e.at > seededAt) : t.timeline).slice().reverse();
  return (
    <>
      {entries.map((e) => (
        <div key={e.at + e.text} className="flex items-start gap-md animate-enter">
          <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm shrink-0">{initials(e.who)}</div>
          <div className="flex-1 bg-surface border border-outline rounded-md p-md flex flex-col gap-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-on-surface">{e.who}</span>
              <span className="font-numeric text-body-sm tabular-nums text-on-surface-muted">{hhmm(e.at)}</span>
            </div>
            <p className="font-body text-body-sm text-on-surface">{e.text}</p>
          </div>
        </div>
      ))}
    </>
  );
}

export function SampleHistory({ children }: { children: React.ReactNode }) {
  const t = useTicket();
  return t.id === "TK-1042" ? <>{children}</> : null;
}

export function useCommentSubmit() {
  const t = useTicket();
  const comment = useDemo((s) => s.comment);
  return (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.querySelector("input, textarea") as HTMLInputElement | null;
    const v = input?.value.trim();
    if (!v || !input) return;
    comment(t.id, v);
    input.value = "";
  };
}

export function CommentForm(props: React.FormHTMLAttributes<HTMLFormElement>) {
  const onSubmit = useCommentSubmit();
  return <form {...props} onSubmit={onSubmit} />;
}
