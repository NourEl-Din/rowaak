"use client";
import { useRouter } from "next/navigation";
import Wire from "@/components/Wire";
import Screen from "@/screens/generated/TenantNewTicket";
import { useDemo, Priority } from "@/lib/store";

const CATS = ["سباكة", "كهرباء", "تكييف", "نظافة", "أخرى"];
const PRIOS: Record<string, Priority> = { عاجل: "urgent", عالي: "high", عادي: "normal" };

// Category and urgency chips become selectable; "إرسال البلاغ" opens a real ticket.
export default function TenantNewTicket() {
  const router = useRouter();
  const create = useDemo((s) => s.createTicket);
  const pick = (el: HTMLElement, root: HTMLElement, group: string[]) => {
    root.querySelectorAll("button").forEach((b) => {
      if (group.includes((b.textContent || "").trim())) {
        b.classList.remove("bg-primary", "text-on-primary", "border-primary");
        b.dataset.on = "";
      }
    });
    el.classList.add("bg-primary", "text-on-primary", "border-primary");
    el.dataset.on = "1";
  };
  const chosen = (root: HTMLElement, group: string[]) =>
    Array.from(root.querySelectorAll("button")).find((b) => b.dataset.on === "1" && group.includes((b.textContent || "").trim()))?.textContent?.trim();
  const actions: Record<string, (el: HTMLElement, root: HTMLElement) => void> = {
    arrow_forward: () => router.back(),
    "إرسال البلاغ": (_el, root) => {
      const desc = (root.querySelector("textarea") as HTMLTextAreaElement | null)?.value.trim();
      const category = chosen(root, CATS) ?? "سباكة";
      const prio = PRIOS[chosen(root, Object.keys(PRIOS)) ?? "عالي"];
      const id = create({
        title: desc ? desc.split(/[.،\n]/)[0].slice(0, 40) : `مشكلة ${category}`,
        description: desc || undefined,
        unit: "G-03", floor: "الدور الأرضي", category: category === "أخرى" ? "عام" : category, priority: prio,
        source: "tenant", reporter: "كافيه ليالي · G-03",
      });
      router.push(`/m/tenant/track?id=${id}`);
    },
  };
  for (const c of CATS) actions[c] = (el, root) => pick(el, root, CATS);
  for (const p of Object.keys(PRIOS)) actions[p] = (el, root) => pick(el, root, Object.keys(PRIOS));
  return (
    <Wire actions={actions}>
      <Screen />
    </Wire>
  );
}
