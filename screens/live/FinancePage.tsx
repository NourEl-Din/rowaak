"use client";
import { useEffect, useRef } from "react";
import Wire, { swapText } from "@/components/Wire";
import Screen from "./Finance";
import { FinanceProvider, useFinanceQueue } from "@/components/live/PermitsLive";
import { useDemo, useReady, TENANTS, fmtMoney } from "@/lib/store";

function Inner() {
  const ready = useReady();
  const { selected } = useFinanceQueue();
  const decide = useDemo((s) => s.financeDecision);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ready || !selected) return;
    const t = TENANTS[selected.unit];
    const aside = ref.current?.querySelector("aside") ?? null;
    swapText(aside, [
      ["كافيه ليالي · G-03", `${t.name} · ${t.unit}`],
      ["تصريح أعمال ليلية · 17/12/2026", `${selected.type} · ${selected.date} · #${selected.id}`],
      ["متأخر 35 يوم", t.overdue ? `متأخر ${t.overdue} يوم` : "لا يوجد تأخير"],
      ["48,500 ج.م", fmtMoney(t.debt)],
      ["35 يوم", `${t.overdue} يوم`],
      ["30,000 ج.م", fmtMoney(t.limit)],
    ]);
  }, [ready, selected]);
  return (
    <div ref={ref} key={selected?.id ?? "none"}>
      <Wire
        actions={{
          "موافقة استثنائية": (_el, root) => {
            const box = root.querySelector("#exception-reason-box") as HTMLElement | null;
            const reason = (box?.querySelector("textarea, input") as HTMLTextAreaElement | null)?.value.trim();
            if (box && box.hidden) { box.hidden = false; return; }
            if (selected) decide(selected.id, true, reason || "موافقة استثنائية");
          },
          "موافقة": () => selected && decide(selected.id, true),
          "إيقاف مالي": () => selected && decide(selected.id, false),
        }}
      >
        <Screen />
      </Wire>
    </div>
  );
}

export default function FinancePage() {
  return (
    <FinanceProvider>
      <Inner />
    </FinanceProvider>
  );
}
