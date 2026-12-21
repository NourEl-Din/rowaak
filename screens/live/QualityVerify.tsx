"use client";
import TicketScreen from "@/components/live/TicketScreen";
import Screen from "@/screens/generated/QualityVerify";
import { useDemo } from "@/lib/store";

export default function QualityVerify() {
  const approve = useDemo((s) => s.approve);
  const reject = useDemo((s) => s.reject);
  return (
    <TicketScreen
      Screen={Screen}
      actions={({ t, router }) => ({
        "اعتماد وإغلاق": () => {
          approve(t.id);
          router.push("/m/quality");
        },
        "تأكيد الرفض": (_el, root) => {
          const reason =
            (root.querySelector("textarea") as HTMLTextAreaElement | null)?.value.trim() ||
            (root.querySelector("select") as HTMLSelectElement | null)?.selectedOptions[0]?.textContent?.trim() ||
            "لم يُصلح";
          reject(t.id, reason);
          router.push("/m/quality");
        },
      })}
    />
  );
}
