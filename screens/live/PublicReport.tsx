"use client";
import { useRouter } from "next/navigation";
import Wire from "@/components/Wire";
import Screen from "@/screens/generated/PublicReport";
import { useDemo } from "@/lib/store";

const LOCATION = { unit: "دورة مياه الرجال · بوابة 2", floor: "الدور الأرضي", label: "دورة مياه الرجال · بوابة 2" };

export default function PublicReport() {
  const router = useRouter();
  const create = useDemo((s) => s.createPublicReport);
  return (
    <Wire
      actions={{
        "إرسال": (_el, root) => {
          const tile = root.querySelector(".issue-tile.bg-primary-100");
          const issue = tile?.querySelector("[data-design-text-token]")?.textContent?.trim() || "أخرى";
          const note = (root.querySelector('input[type="text"]') as HTMLInputElement | null)?.value.trim();
          const id = create(issue, LOCATION, note || undefined);
          router.push(`/r/sent?id=${id}`);
        },
      }}
    >
      <Screen />
    </Wire>
  );
}
