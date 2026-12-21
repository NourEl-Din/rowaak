"use client";
import Link from "next/link";
import { useDemo, useReady, ago } from "@/lib/store";

const PHOTOS = [
  ["/stitch/_14/image_1.jpg", "/stitch/_14/image_2.jpg"],
  ["/stitch/_14/image_3.jpg", "/stitch/_14/image_4.jpg"],
  ["/stitch/_14/image_5.jpg", "/stitch/_14/image_4.jpg"],
];

export function photosFor(id: string) {
  const n = parseInt(id.replace(/\D/g, ""), 10) || 0;
  return PHOTOS[n % PHOTOS.length];
}

export default function QualityQueue() {
  const ready = useReady();
  const tickets = useDemo((s) => s.tickets);
  const list = tickets.filter((t) => t.status === "awaiting_verify");
  return (
    <section className="flex flex-col gap-md">
      <div className="flex items-center justify-between">
        <h2 className="font-label text-label-md text-on-surface">بانتظار تحققي ({ready ? list.length : 0})</h2>
        <span className="font-body text-body-sm text-on-surface-muted">قبل / بعد الإصلاح</span>
      </div>
      {ready &&
        list.map((t) => {
          const [before, after] = photosFor(t.id);
          const last = t.timeline[t.timeline.length - 1];
          return (
            <Link
              key={t.id}
              href={`/m/quality/verify?id=${t.id}`}
              className="w-full bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md animate-enter"
            >
              <div className="flex items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="font-numeric text-numeric-md text-primary tabular-nums">#{t.id}</span>
                  <span className="px-sm py-xs rounded-full bg-sand text-on-surface font-body text-body-sm">{t.category}</span>
                </div>
                <span className="font-body text-body-sm text-on-surface-muted tabular-nums">{ago(last?.at ?? t.createdAt)}</span>
              </div>
              <div className="flex flex-col gap-xs">
                <h3 className="font-label text-label-md text-on-surface">{t.title} — {t.unit}</h3>
                <p className="font-body text-body-sm text-on-surface-muted">الفني: {t.assignee} · {t.floor}</p>
              </div>
              <div className="grid grid-cols-2 gap-sm">
                {[before, after].map((src, i) => (
                  <div key={i} className="relative rounded-md overflow-hidden border border-outline">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={i ? "بعد الإصلاح" : "قبل الإصلاح"} className="w-full h-24 object-cover" />
                    <span className={`absolute bottom-xs right-xs px-sm py-xs rounded-sm font-body text-body-sm ${i ? "bg-success-100 text-success" : "bg-surface-raised text-on-surface border border-outline"}`}>
                      {i ? "بعد" : "قبل"}
                    </span>
                  </div>
                ))}
              </div>
            </Link>
          );
        })}
      {ready && !list.length && <p className="text-center text-on-surface-muted font-body text-body-md py-xl">لا توجد أعمال بانتظار التحقق</p>}
    </section>
  );
}
