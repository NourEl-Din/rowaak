"use client";
import Wire from "@/components/Wire";
import Screen from "./TenantPermits";
import { useDemo } from "@/lib/store";
import { useRouter } from "next/navigation";

const ICON: Record<string, string> = { "دخول بضائع": "local_shipping", "أعمال صيانة": "build", "عمل ليلي": "nightlight", "تركيب لافتات": "signpost" };

export default function TenantPermitsPage() {
  const router = useRouter();
  const request = useDemo((s) => s.requestPermit);
  return (
    <Wire
      actions={{
        arrow_forward: () => router.back(),
        "إرسال الطلب": (_el, root) => {
          const form = root.querySelector("#new-permit-form") as HTMLFormElement | null;
          if (!form) return;
          const type = (form.querySelector("select") as HTMLSelectElement).value || "دخول بضائع";
          const [names, plate] = Array.from(form.querySelectorAll('input[type="text"]')).map((i) => (i as HTMLInputElement).value.trim());
          const date = (form.querySelector('input[type="date"]') as HTMLInputElement).value;
          const time = (form.querySelector('input[type="time"]') as HTMLInputElement).value || "23:00";
          const workers = names ? names.split(/[،,]/).filter(Boolean).length : 2;
          request({
            type, icon: ICON[type] ?? "assignment", unit: "G-03", date: date ? date.split("-").reverse().join("/") : "غداً",
            window: `${time} – ${type === "دخول بضائع" ? "+2 س" : "04:00"}`, workers, contractor: names ? names.split(/[،,]/)[0] : "فريق المحل",
            plate: plate || undefined, driver: type === "دخول بضائع" && names ? names.split(/[،,]/)[0] : undefined,
          });
          form.hidden = true;
          form.reset();
        },
      }}
    >
      <Screen />
    </Wire>
  );
}
