"use client";
import { createContext, useContext, useEffect, useRef } from "react";
import { useRouter, useSearchParams, useParams } from "next/navigation";
import Wire, { WireHandler, swapText } from "@/components/Wire";
import { useDemo, useReady, Ticket, PRIORITY_LABEL, SOURCE_LABEL, slaState, fmtMinutes } from "@/lib/store";

const TicketCtx = createContext<Ticket | null>(null);
export const useTicket = () => useContext(TicketCtx)!;

type Ctx = { t: Ticket; router: ReturnType<typeof useRouter> };

// The Stitch screens were drawn for ticket TK-1042. This wrapper shows any ticket in the
// same design by swapping the baked-in text, and wires the screen's buttons to the store.
export default function TicketScreen({
  Screen,
  actions,
}: {
  Screen: React.ComponentType;
  actions?: (ctx: Ctx) => Record<string, WireHandler>;
}) {
  const router = useRouter();
  const params = useParams<{ id?: string }>();
  const search = useSearchParams();
  const id = params?.id || search.get("id") || "TK-1042";
  const ready = useReady();
  const t = useDemo((s) => s.tickets.find((x) => x.id === id) || s.tickets.find((x) => x.id === "TK-1042")!);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || t.id === "TK-1042") return;
    const s = slaState(t);
    const sla = s.left < 0 ? `متأخر ${fmtMinutes(-s.left)}` : `متبقي ${fmtMinutes(s.left)}`;
    const d = new Date(t.createdAt);
    const opened = `${d.toLocaleDateString("en-GB")} · ${d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
    const desc = t.description ?? t.title;
    swapText(ref.current, [
      ["المبلّغ: إدارة محل B-14", `المبلّغ: ${t.reporter ?? "زائر"}`],
      ["نورة العتيبي · محل B-14 (أزياء النخبة)", t.reporter ?? "زائر"],
      ["تطبيق المستأجر", SOURCE_LABEL[t.source].label],
      ["16/12/2026 · 09:45", opened],
      [" لاحظنا تسريباً مستمراً للمياه من السقف المستعار فوق ركن العرض الأمامي في محل B-14 منذ الساعة 09:30 صباحاً، مما تسبب في تجمع مياه على الأرضية الرخامية بالقرب من المدخل. تم وضع حاجز تحذيري مؤقت لحين وصول فريق الصيانة. ", desc],
      [" يوجد تسريب مياه مستمر من سقف منطقة التحضير الخلفية بالقرب من فتحة الصيانة، مما تسبب في تجمع مياه على الأرضية. ", desc],
      ["TK-1042", t.id],
      ["تسريب مياه في السقف", t.title],
      ["محل B-14", t.unit],
      ["B-14", t.unit],
      ["الدور الأرضي", t.floor],
      ["متأخر 15 د", sla],
      ["عاجل", PRIORITY_LABEL[t.priority]],
      ["سباكة", t.category],
    ]);
  }, [ready, t]);

  const base: Record<string, WireHandler> = { arrow_forward: () => router.back() };
  return (
    <div ref={ref} key={ready ? t.id : "loading"}>
      <TicketCtx.Provider value={t}>
        <Wire actions={{ ...base, ...(actions ? actions({ t, router }) : {}) }}>
          <Screen />
        </Wire>
      </TicketCtx.Provider>
    </div>
  );
}
