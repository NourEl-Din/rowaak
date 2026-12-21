"use client";
import { useRouter } from "next/navigation";
import Wire from "@/components/Wire";
import Screen from "@/screens/generated/QualityFine";
import { useDemo } from "@/lib/store";

export default function QualityFine() {
  const router = useRouter();
  const issue = useDemo((s) => s.issueFine);
  return (
    <Wire
      actions={{
        arrow_forward: () => router.back(),
        "إصدار المخالفة": (_el, root) => {
          const unit = (root.querySelector("select") as HTMLSelectElement | null)?.value || "G-03";
          const btn = (root.querySelector(".violation-btn.border-primary") || root.querySelector(".violation-btn")) as HTMLElement | null;
          const type = btn?.querySelector("[data-design-text-token]")?.textContent?.trim() || "سد مخرج طوارئ";
          const amount = parseInt((btn?.getAttribute("data-amount") || "2000").replace(/\D/g, ""), 10) || 2000;
          const note = (root.querySelector("textarea") as HTMLTextAreaElement | null)?.value.trim();
          issue({ unit, type, amount, note });
          router.push("/m/quality");
        },
      }}
    >
      <Screen />
    </Wire>
  );
}
