"use client";
import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Wire, { swapText } from "@/components/Wire";
import AllowedScreen from "@/screens/generated/GateAllowed";
import DeniedScreen from "@/screens/generated/GateDenied";
import { useDemo, useReady, tenantLabel } from "@/lib/store";

const REASON: Record<string, string> = { hold: "التصريح موقوف مالياً", rejected: "التصريح مرفوض", finance: "التصريح لم يُعتمد بعد", review: "التصريح لم يُعتمد بعد" };

export default function GateResult({ allowed }: { allowed: boolean }) {
  const router = useRouter();
  const id = useSearchParams().get("id");
  const ready = useReady();
  const p = useDemo((s) => s.permits.find((x) => x.id === id));
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ready || !p) return;
    const driver = p.driver ?? p.contractor;
    swapText(ref.current, allowed
      ? [["#PR-2207", `#${p.id}`], ["دخول بضائع", p.type], ["كافيه ليالي · G-03", tenantLabel(p.unit)], ["محمود عبد الرحمن", driver], [" ق ص ع 4821 ", ` ${p.plate ?? "—"} `], [" 18:00 – 22:00 ", ` ${p.window} `]]
      : [[" التصريح موقوف مالياً ", ` ${REASON[p.status] ?? "التصريح غير صالح"} `], [" #PR-2184 ", ` #${p.id} `], [" توريد أغذية ", ` ${p.type} `], ["مطعم الشام · FC-04", tenantLabel(p.unit)], ["سعيد محمود · أ ب ج 1194", `${driver} · ${p.plate ?? "—"}`]]);
  }, [ready, p, allowed]);
  const Screen = allowed ? AllowedScreen : DeniedScreen;
  return (
    <div ref={ref} key={ready ? id ?? "x" : "loading"}>
      <Wire actions={{ arrow_forward: () => router.push("/m/gate"), "تسجيل دخول": () => router.push("/m/gate"), "تسجيل خروج": () => router.push("/m/gate"), "إبلاغ المشرف": () => router.push("/m/gate") }}>
        <Screen />
      </Wire>
    </div>
  );
}
