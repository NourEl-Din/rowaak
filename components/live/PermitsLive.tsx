"use client";
import { createContext, useContext, useState } from "react";
import { useDemo, useReady, Permit, PERMIT_STATUS, TENANTS, tenantLabel, fmtMoney, ago } from "@/lib/store";

// Approval chain from the spec: finance first, then the permits team, then security at the gate.
function Chain({ p }: { p: Permit }) {
  const steps: { label: string; state: "done" | "now" | "bad" | "todo" }[] = [
    { label: "الموافقة المالية", state: p.status === "finance" ? "now" : p.status === "hold" ? "bad" : "done" },
    { label: "فريق التصاريح", state: p.status === "review" ? "now" : p.status === "approved" ? "done" : p.status === "rejected" ? "bad" : "todo" },
    { label: "الأمن (مسح عند البوابة)", state: p.status === "approved" ? "now" : "todo" },
  ];
  const cls = { done: "bg-success-100 text-success", now: "bg-warning-100 text-warning", bad: "bg-error-100 text-error", todo: "bg-sand text-on-surface-muted" };
  const mark = { done: " ✓", now: " ⏳", bad: " ✕", todo: "" };
  return (
    <div className="flex flex-wrap items-center gap-sm">
      {steps.map((s, i) => (
        <span key={s.label} className="flex items-center gap-sm">
          {i > 0 && <span className="text-on-surface-muted">←</span>}
          <span className={`inline-flex items-center px-sm py-xs rounded-full font-body text-body-sm ${cls[s.state]}`}>{s.label}{mark[s.state]}</span>
        </span>
      ))}
    </div>
  );
}

export function ConsolePermitList() {
  const ready = useReady();
  const permits = useDemo((s) => s.permits);
  const decide = useDemo((s) => s.permitDecision);
  const [tab, setTab] = useState<"pending" | "all">("pending");
  if (!ready) return null;
  const list = tab === "pending" ? permits.filter((p) => p.status === "finance" || p.status === "review" || p.status === "hold") : permits;
  return (
    <div className="flex flex-col gap-md">
      <div className="inline-flex self-start p-xs rounded-md bg-sand border border-outline gap-xs">
        {([["pending", "بانتظار الموافقة"], ["all", "الكل"]] as const).map(([k, l]) => (
          <button key={k} type="button" onClick={() => setTab(k)}
            className={`h-[36px] px-md rounded-sm font-label text-label-md ${tab === k ? "bg-primary text-on-primary" : "text-on-surface-muted hover:text-on-surface"}`}>
            {l} ({k === "pending" ? permits.filter((p) => ["finance", "review", "hold"].includes(p.status)).length : permits.length})
          </button>
        ))}
      </div>
      {list.map((p) => {
        const t = TENANTS[p.unit];
        return (
          <article key={p.id} className={`bg-surface-raised border rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md animate-enter ${p.status === "review" ? "border-2 border-primary" : p.status === "hold" ? "border-error/40" : "border-outline"}`}>
            <div className="flex flex-wrap items-start justify-between gap-md">
              <div className="flex items-start gap-md">
                <div className="w-10 h-10 rounded-md bg-primary-100 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">{p.icon}</span>
                </div>
                <div className="flex flex-col gap-xs">
                  <div className="flex flex-wrap items-center gap-sm">
                    <h2 className="font-headline text-headline-md text-on-surface">{p.type}</h2>
                    <span className="font-numeric text-body-sm tabular-nums text-on-surface-muted">#{p.id}</span>
                  </div>
                  <span className="font-label text-label-md text-primary">{t?.name} · وحدة {p.unit}</span>
                </div>
              </div>
              <span className={`px-md py-xs rounded-full font-body text-body-sm ${PERMIT_STATUS[p.status].cls}`}>{PERMIT_STATUS[p.status].label}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-md p-md rounded-md bg-surface border border-outline font-body text-body-sm">
              <span className="flex items-center gap-xs"><span className="material-symbols-outlined text-[18px] text-primary">schedule</span>{p.date} · {p.window}</span>
              <span className="flex items-center gap-xs"><span className="material-symbols-outlined text-[18px] text-primary">engineering</span>{p.contractor} · {p.workers} عمال</span>
              <span className="flex items-center gap-xs"><span className="material-symbols-outlined text-[18px] text-primary">{p.plate ? "directions_car" : "attach_file"}</span>{p.plate ?? "2 مرفقات"}</span>
            </div>
            {p.status === "hold" && t && (
              <div className="flex items-center gap-sm p-md rounded-md bg-error-100 text-error font-body text-body-sm">
                <span className="material-symbols-outlined text-[18px]">block</span>
                مديونية {fmtMoney(t.debt)} متأخرة {t.overdue} يوم. التصريح موقوف لحين تسوية المالية.
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-md pt-sm border-t border-outline">
              <Chain p={p} />
              {p.status === "review" && (
                <div className="flex items-center gap-sm">
                  <button type="button" onClick={() => decide(p.id, false)} className="h-[36px] px-md rounded-md bg-surface-raised text-primary border border-outline hover:bg-sand font-label text-label-md">رفض</button>
                  <button type="button" onClick={() => decide(p.id, true)} className="h-[36px] px-lg rounded-md bg-primary text-on-primary hover:bg-primary-500 font-label text-label-md">اعتماد</button>
                </div>
              )}
              {p.status === "finance" && <span className="font-body text-body-sm text-on-surface-muted">في قائمة المالية · {ago(p.createdAt)}</span>}
            </div>
          </article>
        );
      })}
      {!list.length && <p className="text-center text-on-surface-muted font-body text-body-md py-xl">لا توجد طلبات بانتظار الموافقة</p>}
    </div>
  );
}

// Finance queue: rows pick the permit that the side panel's buttons act on.
const FinanceSel = createContext<{ sel?: string; setSel: (id: string) => void }>({ setSel: () => {} });
export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [sel, setSel] = useState<string>();
  return <FinanceSel.Provider value={{ sel, setSel }}>{children}</FinanceSel.Provider>;
}
export function useFinanceQueue() {
  const permits = useDemo((s) => s.permits);
  const queue = permits.filter((p) => p.status === "finance");
  const { sel } = useContext(FinanceSel);
  const selected = queue.find((p) => p.id === sel) ?? queue[0];
  return { queue, selected };
}

export function FinanceRows() {
  const ready = useReady();
  const { queue, selected } = useFinanceQueue();
  const { setSel } = useContext(FinanceSel);
  if (!ready) return null;
  return (
    <>
      {queue.map((p) => {
        const t = TENANTS[p.unit];
        const late = t.overdue > 30 ? "bg-error-100 text-error" : t.overdue > 0 ? "bg-warning-100 text-warning" : "bg-success-100 text-success";
        return (
          <tr key={p.id} onClick={() => setSel(p.id)} className={`h-[52px] cursor-pointer transition-colors ${selected?.id === p.id ? "bg-sand/60" : "hover:bg-sand/40"}`}>
            <td className="px-md py-sm font-label text-label-md text-on-surface">{tenantLabel(p.unit)}</td>
            <td className="px-md py-sm font-body text-body-sm text-on-surface">{p.type} <span className="text-on-surface-muted font-numeric">#{p.id}</span></td>
            <td className="px-md py-sm font-body text-body-sm text-on-surface-muted">{p.date}</td>
            <td className={`px-md py-sm font-numeric text-numeric-md tabular-nums ${t.debt ? "text-error" : "text-on-surface"}`}>{fmtMoney(t.debt)}</td>
            <td className="px-md py-sm"><span className={`inline-flex px-sm py-xs rounded-full font-body text-body-sm tabular-nums ${late}`}>{t.overdue} يوم</span></td>
          </tr>
        );
      })}
      {!queue.length && (
        <tr><td colSpan={5} className="px-md py-xl text-center text-on-surface-muted font-body text-body-md">لا توجد طلبات بانتظار الإخلاء المالي</td></tr>
      )}
    </>
  );
}

export function FinanceSelected() {
  const ready = useReady();
  const { selected } = useFinanceQueue();
  if (!ready || !selected) return null;
  const t = TENANTS[selected.unit];
  return (
    <div className="flex items-center justify-between gap-sm p-md rounded-md bg-primary-100 text-primary font-label text-label-md">
      <span>{t.name} · {selected.unit} · {selected.type} #{selected.id}</span>
      <span className="font-numeric">{fmtMoney(t.debt)}</span>
    </div>
  );
}

export function TenantPermitList({ unit = "G-03" }: { unit?: string }) {
  const ready = useReady();
  const permits = useDemo((s) => s.permits);
  const seededAt = useDemo((s) => s.seededAt);
  if (!ready) return null;
  const mine = permits.filter((p) => p.unit === unit && p.createdAt > seededAt);
  return (
    <>
      {mine.map((p) => (
        <div key={p.id} className="bg-surface-raised border border-outline rounded-lg p-lg flex flex-col gap-sm animate-enter">
          <div className="flex items-center justify-between">
            <span className="font-numeric text-numeric-md text-primary">#{p.id} · {p.type}</span>
            <span className={`px-sm py-xs rounded-full font-body text-body-sm ${PERMIT_STATUS[p.status].cls}`}>{PERMIT_STATUS[p.status].label}</span>
          </div>
          <span className="font-body text-body-sm text-on-surface-muted">{p.date} · {p.window} · {p.workers} عمال {p.plate ? `· ${p.plate}` : ""}</span>
          {p.status === "approved" && (
            <span className="flex items-center gap-xs text-success font-label text-label-md">
              <span className="material-symbols-outlined text-[18px]">qr_code_2</span> التصريح جاهز، اعرض الكود للأمن عند البوابة
            </span>
          )}
        </div>
      ))}
    </>
  );
}
