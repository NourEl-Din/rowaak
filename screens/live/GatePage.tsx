"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Wire from "@/components/Wire";
import Screen from "@/screens/generated/Gate";
import { useDemo, PERMIT_STATUS, tenantLabel } from "@/lib/store";

// The camera is simulated: "scanning" opens a sheet with the permits' QR codes to pick from.
export default function GatePage() {
  const router = useRouter();
  const permits = useDemo((s) => s.permits);
  const scan = useDemo((s) => s.gateScan);
  const [open, setOpen] = useState(false);
  const go = (id: string) => {
    const r = scan(id.trim().replace(/^#/, "").toUpperCase());
    router.push(`/m/gate/${r.allowed ? "allowed" : "denied"}?id=${encodeURIComponent(id.trim().replace(/^#/, "").toUpperCase())}`);
  };
  return (
    <>
      <Wire
        actions={{
          "مسح رمز QR": () => setOpen(true),
          "تحقق": (_el, root) => {
            const v = (root.querySelector('input[type="text"], input:not([type])') as HTMLInputElement | null)?.value;
            if (v) go(v);
            else setOpen(true);
          },
        }}
      >
        <Screen />
      </Wire>
      {open && (
        <div className="fixed inset-0 z-50 bg-primary-700/60 flex items-end" onClick={() => setOpen(false)}>
          <div className="w-full max-w-[390px] mx-auto bg-surface-raised rounded-t-xl p-lg flex flex-col gap-md animate-enter max-h-[80%] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-on-surface">امسح تصريح</h2>
              <button onClick={() => setOpen(false)} aria-label="إغلاق" className="text-on-surface-muted"><span className="material-symbols-outlined">close</span></button>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted">محاكاة الكاميرا: اختار التصريح اللي السواق ماسكه.</p>
            {permits.map((p) => (
              <button key={p.id} type="button" onClick={() => go(p.id)} className="flex items-center gap-md p-md rounded-lg border border-outline hover:bg-sand text-right">
                <span className="material-symbols-outlined text-[32px] text-primary">qr_code_2</span>
                <span className="flex-1 flex flex-col">
                  <span className="font-label text-label-md text-on-surface">#{p.id} · {p.type}</span>
                  <span className="font-body text-body-sm text-on-surface-muted">{tenantLabel(p.unit)}</span>
                </span>
                <span className={`px-sm py-xs rounded-full font-body text-[12px] ${PERMIT_STATUS[p.status].cls}`}>{PERMIT_STATUS[p.status].label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
