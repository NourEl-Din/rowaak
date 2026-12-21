"use client";
import { createContext, useContext, useState } from "react";
import { useDemo, useReady, Fine, FINE_STATUS, tenantLabel, fmtMoney } from "@/lib/store";

const d = (at: number) => new Date(at).toLocaleDateString("en-GB");

const Sel = createContext<{ sel?: string; setSel: (id: string) => void }>({ setSel: () => {} });
export function FineSelection({ children }: { children: React.ReactNode }) {
  const [sel, setSel] = useState<string>();
  return <Sel.Provider value={{ sel, setSel }}>{children}</Sel.Provider>;
}
function useSelected(): Fine | undefined {
  const fines = useDemo((s) => s.fines);
  const { sel } = useContext(Sel);
  return fines.find((f) => f.id === sel) ?? fines.find((f) => f.status === "disputed") ?? fines[0];
}

export function FineRows() {
  const ready = useReady();
  const fines = useDemo((s) => s.fines);
  const { setSel } = useContext(Sel);
  const selected = useSelected();
  if (!ready) return null;
  return (
    <>
      {fines.map((f) => (
        <tr key={f.id} onClick={() => setSel(f.id)} className={`h-[52px] cursor-pointer transition-colors ${selected?.id === f.id ? "bg-sand/60" : "hover:bg-sand/40"}`}>
          <td className="px-md py-sm font-numeric text-numeric-md text-primary tabular-nums">#{f.id}</td>
          <td className="px-md py-sm font-label text-label-md text-on-surface">{tenantLabel(f.unit)}</td>
          <td className="px-md py-sm font-body text-body-sm text-on-surface">{f.type}</td>
          <td className="px-md py-sm font-numeric text-numeric-md tabular-nums">{fmtMoney(f.amount)}</td>
          <td className="px-md py-sm font-body text-body-sm text-on-surface-muted">{f.inspector}</td>
          <td className="px-md py-sm font-body text-body-sm text-on-surface-muted tabular-nums">{d(f.createdAt)}</td>
          <td className="px-md py-sm"><span className={`inline-flex px-sm py-xs rounded-full font-body text-body-sm ${FINE_STATUS[f.status].cls}`}>{FINE_STATUS[f.status].label}</span></td>
        </tr>
      ))}
    </>
  );
}

const STEPS: { key: string; label: string }[] = [
  { key: "draft", label: "مسودة" }, { key: "issued", label: "صادرة" }, { key: "disputed", label: "معترض عليها" }, { key: "final", label: "مدفوعة/ملغاة" },
];

export function FineDetail() {
  const ready = useReady();
  const f = useSelected();
  const resolve = useDemo((s) => s.resolveDispute);
  if (!ready || !f) return null;
  const cur = f.status === "issued" ? 1 : f.status === "disputed" ? 2 : 3;
  return (
    <aside className="col-span-12 xl:col-span-5 bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg">
      <div className="flex items-center justify-between gap-md">
        <span className="font-numeric text-numeric-md text-primary">#{f.id}</span>
        <span className={`px-md py-xs rounded-full font-body text-body-sm ${FINE_STATUS[f.status].cls}`}>{FINE_STATUS[f.status].label}</span>
      </div>
      <div className="flex flex-col gap-xs">
        <h2 className="font-headline text-headline-md text-on-surface">{tenantLabel(f.unit)}</h2>
        <p className="font-body text-body-md text-on-surface-muted">{f.type} · <span className="font-numeric">{fmtMoney(f.amount)}</span> · {d(f.createdAt)}</p>
      </div>
      <div className="flex flex-col gap-sm">
        <span className="font-label text-label-md text-on-surface-muted">مسار المخالفة</span>
        <div className="grid grid-cols-4 gap-xs">
          {STEPS.map((s, i) => (
            <div key={s.key} className="flex flex-col items-center gap-xs text-center">
              <span className={`h-1.5 w-full rounded-full ${i <= cur ? (i === cur ? "bg-secondary" : "bg-success") : "bg-sand"}`} />
              <span className={`font-body text-body-sm ${i === cur ? "text-primary font-label" : "text-on-surface-muted"}`}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/stitch/_18/image_1.jpg" alt="إثبات المفتش" className="w-full h-32 object-cover rounded-md border border-outline" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/stitch/_18/image_2.jpg" alt="صورة المستأجر" className="w-full h-32 object-cover rounded-md border border-outline" />
      </div>
      {f.note && <p className="font-body text-body-sm text-on-surface p-md rounded-md bg-surface border border-outline">ملاحظة المفتش ({f.inspector}): {f.note}</p>}
      {f.dispute && (
        <div className="flex flex-col gap-xs p-md rounded-md bg-info-100/60 border border-info/20">
          <span className="font-label text-label-md text-info">نص اعتراض المستأجر</span>
          <p className="font-body text-body-md text-on-surface">«{f.dispute}»</p>
        </div>
      )}
      {f.status === "disputed" && (
        <div className="grid grid-cols-2 gap-sm">
          <button type="button" onClick={() => resolve(f.id, false)} className="h-[44px] rounded-md bg-primary text-on-primary font-label text-label-md flex items-center justify-center gap-xs">
            <span className="material-symbols-outlined text-[18px]">gavel</span>رفض الاعتراض
          </button>
          <button type="button" onClick={() => resolve(f.id, true)} className="h-[44px] rounded-md bg-surface-raised border border-outline text-error font-label text-label-md flex items-center justify-center gap-xs">
            <span className="material-symbols-outlined text-[18px]">cancel</span>إلغاء المخالفة
          </button>
        </div>
      )}
    </aside>
  );
}

export function TenantFineList({ unit = "G-03" }: { unit?: string }) {
  const ready = useReady();
  const all = useDemo((s) => s.fines);
  const pay = useDemo((s) => s.payFine);
  const dispute = useDemo((s) => s.disputeFine);
  const [open, setOpen] = useState<string>();
  const [text, setText] = useState("");
  if (!ready) return null;
  const fines = all.filter((f) => f.unit === unit);
  if (!fines.length) return <p className="text-center text-on-surface-muted font-body text-body-md py-2xl">لا توجد مخالفات. شكراً لالتزامك.</p>;
  return (
    <>
      {fines.map((f) => (
        <article key={f.id} className="bg-surface-raised border border-outline rounded-xl overflow-hidden shadow-sm animate-enter">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stitch/_26/image_1.jpg" alt="صورة الإثبات" className="w-full h-36 object-cover" />
          <div className="p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <span className="font-numeric text-numeric-md text-primary">#{f.id}</span>
              <span className={`px-sm py-xs rounded-full font-body text-body-sm ${FINE_STATUS[f.status].cls}`}>{FINE_STATUS[f.status].label}</span>
            </div>
            <div className="flex flex-col gap-xs">
              <h2 className="font-headline text-headline-md text-on-surface">{f.type}</h2>
              <span className="font-body text-body-sm text-on-surface-muted">أصدرها مفتش الجودة · {d(f.createdAt)}</span>
              {f.note && <span className="font-body text-body-sm text-on-surface">{f.note}</span>}
            </div>
            <div className="flex items-end justify-between">
              <span className="font-body text-body-sm text-on-surface-muted">قيمة المخالفة</span>
              <span className="font-numeric text-numeric-kpi text-on-surface">{fmtMoney(f.amount)}</span>
            </div>
            {f.status === "issued" && open !== f.id && (
              <div className="grid grid-cols-2 gap-sm">
                <button type="button" onClick={() => pay(f.id)} className="h-[48px] rounded-lg bg-primary text-on-primary font-label text-label-md flex items-center justify-center gap-xs">
                  <span className="material-symbols-outlined text-[18px]">payments</span>دفع
                </button>
                <button type="button" onClick={() => { setOpen(f.id); setText(""); }} className="h-[48px] rounded-lg bg-surface-raised border border-outline text-primary font-label text-label-md flex items-center justify-center gap-xs">
                  <span className="material-symbols-outlined text-[18px]">gavel</span>اعتراض
                </button>
              </div>
            )}
            {open === f.id && (
              <div className="flex flex-col gap-sm">
                <label className="font-label text-label-md text-on-surface">سبب الاعتراض</label>
                <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="اشرح السبب، مثلاً: تم إخلاء الممر فوراً"
                  className="w-full p-md rounded-lg bg-surface border border-outline font-body text-body-md focus:outline-none focus:border-primary" />
                <div className="grid grid-cols-2 gap-sm">
                  <button type="button" onClick={() => setOpen(undefined)} className="h-[44px] rounded-lg border border-outline text-on-surface-muted font-label text-label-md">إلغاء</button>
                  <button type="button" onClick={() => { dispute(f.id, text.trim() || "تم إخلاء الممر فوراً بعد التنبيه"); setOpen(undefined); }}
                    className="h-[44px] rounded-lg bg-primary text-on-primary font-label text-label-md">إرسال الاعتراض</button>
                </div>
              </div>
            )}
            {f.status === "disputed" && <span className="font-body text-body-sm text-info">اعتراضك قيد المراجعة من الإدارة</span>}
          </div>
        </article>
      ))}
    </>
  );
}

export function TenantOpenFines({ unit = "G-03" }: { unit?: string }) {
  const ready = useReady();
  const all = useDemo((s) => s.fines);
  const n = all.filter((f) => f.unit === unit && (f.status === "issued" || f.status === "disputed")).length;
  return <>{ready ? ` ${n} مخالفة مفتوحة ` : " "}</>;
}
