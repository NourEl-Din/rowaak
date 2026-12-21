"use client";
import { useRouter } from "next/navigation";
import Wire from "@/components/Wire";
import Screen from "@/screens/generated/QualityNewIssue";
import { useDemo, Priority } from "@/lib/store";

const ZONES: Record<string, { unit: string; floor: string }> = {
  "محل B-14": { unit: "B-14", floor: "الدور الأرضي" },
  "كافيه ليالي · G-03": { unit: "G-03", floor: "الدور الأرضي" },
  "بوابة 2 · الدور الأرضي": { unit: "بوابة 2", floor: "الدور الأرضي" },
  "ردهة المطاعم F-02": { unit: "F-02", floor: "ساحة المطاعم" },
};
const DEPTS = ["تكييف", "كهرباء", "سلالم ومصاعد", "سباكة", "نظافة", "مدني", "مكافحة حشرات"];
const URG: Record<string, Priority> = { عالية: "urgent", متوسطة: "high", منخفضة: "normal" };

export default function QualityNewIssue() {
  const router = useRouter();
  const create = useDemo((s) => s.createTicket);
  const pick = (el: HTMLElement, root: HTMLElement, group: string[]) => {
    root.querySelectorAll("button").forEach((b) => {
      if (group.includes((b.textContent || "").trim())) {
        b.classList.remove("ring-2", "ring-primary", "bg-primary-100");
        b.dataset.on = "";
      }
    });
    el.classList.add("ring-2", "ring-primary", "bg-primary-100");
    el.dataset.on = "1";
  };
  const chosen = (root: HTMLElement, group: string[]) =>
    Array.from(root.querySelectorAll("button")).find((b) => b.dataset.on === "1" && group.includes((b.textContent || "").trim()))?.textContent?.trim();
  const actions: Record<string, (el: HTMLElement, root: HTMLElement) => void> = {
    arrow_forward: () => router.back(),
    "إرسال البلاغ": (_el, root) => {
      const zone = ZONES[chosen(root, Object.keys(ZONES)) ?? "بوابة 2 · الدور الأرضي"];
      const dept = chosen(root, DEPTS) ?? "نظافة";
      const note = (root.querySelector("textarea") as HTMLTextAreaElement | null)?.value.trim();
      create({
        title: note ? note.slice(0, 40) : `ملاحظة جودة · ${dept}`,
        description: note || undefined,
        ...zone, category: dept, priority: URG[chosen(root, Object.keys(URG)) ?? "متوسطة"], source: "quality", reporter: "طارق العتيبي · الجودة",
      });
      router.push("/m/quality");
    },
  };
  for (const k of Object.keys(ZONES)) actions[k] = (el, root) => pick(el, root, Object.keys(ZONES));
  for (const k of DEPTS) actions[k] = (el, root) => pick(el, root, DEPTS);
  for (const k of Object.keys(URG)) actions[k] = (el, root) => pick(el, root, Object.keys(URG));
  return (
    <Wire actions={actions}>
      <Screen />
    </Wire>
  );
}
