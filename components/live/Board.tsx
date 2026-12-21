"use client";
import { useEffect, useRef, useState } from "react";
import { TicketStatus, useDemo, useReady } from "@/lib/store";
import TicketCard, { useNow } from "./TicketCard";

const COLUMNS: { key: TicketStatus; label: string; dot: string }[] = [
  { key: "new", label: "جديد", dot: "bg-info" },
  { key: "assigned", label: "تم التعيين", dot: "bg-secondary" },
  { key: "in_progress", label: "قيد التنفيذ", dot: "bg-primary-500" },
  { key: "awaiting_verify", label: "بانتظار التحقق من الجودة", dot: "bg-warning" },
  { key: "on_hold", label: "معلّق", dot: "bg-on-surface-muted" },
  { key: "closed", label: "مغلق", dot: "bg-success" },
];

// Tickets currently changing get a brief highlight.
function useFresh(ids: string[]) {
  const seen = useRef<Map<string, string>>(new Map());
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const tickets = useDemo((s) => s.tickets);
  useEffect(() => {
    const changed = new Set<string>();
    for (const t of tickets) {
      const prev = seen.current.get(t.id);
      if (prev !== undefined && prev !== t.status) changed.add(t.id);
      if (prev === undefined && seen.current.size > 0) changed.add(t.id);
      seen.current.set(t.id, t.status);
    }
    if (changed.size) setFresh(changed);
  }, [tickets, ids.length]);
  return fresh;
}

export default function Board() {
  const ready = useReady();
  const tickets = useDemo((s) => s.tickets);
  const now = useNow();
  const fresh = useFresh(tickets.map((t) => t.id));
  if (!ready) return <div className="h-[600px]" />;
  return (
    <section aria-label="لوحة البلاغات" className="flex gap-md items-start overflow-x-auto pb-md">
      {COLUMNS.map((c) => {
        const list = tickets.filter((t) => t.status === c.key);
        return (
          <div key={c.key} className="w-[264px] shrink-0 bg-sand/70 border border-outline rounded-lg p-md flex flex-col gap-md">
            <header className="flex items-center justify-between px-xs">
              <div className="flex items-center gap-sm">
                <h2 className="font-label text-label-md text-on-surface">{c.label}</h2>
                <span className="font-numeric text-numeric-md tabular-nums px-sm rounded-full bg-surface-raised border border-outline text-on-surface-muted">
                  {list.length}
                </span>
              </div>
              <span className={`w-2 h-2 rounded-full ${c.dot}`} />
            </header>
            <div className="flex flex-col gap-md">
              {list.map((t) => (
                <TicketCard key={t.id} t={t} now={now} fresh={fresh.has(t.id)} />
              ))}
              {!list.length && <p className="text-center text-on-surface-muted font-body text-body-sm py-lg">لا توجد بلاغات</p>}
            </div>
          </div>
        );
      })}
    </section>
  );
}
