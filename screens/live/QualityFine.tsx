"use client";
import { useRouter } from "next/navigation";
import Wire from "@/components/Wire";
import Screen from "@/screens/generated/QualityFine";
import { useDemo } from "@/lib/store";

export default function QualityFine() {
  const router = useRouter();
  const notify = useDemo((s) => s.notify);
  return (
    <Wire
      actions={{
        arrow_forward: () => router.back(),
        "إصدار المخالفة": () => {
          notify("صدرت مخالفة لكافيه ليالي · G-03 ووصلت للمستأجر", "bad");
          router.push("/m/quality");
        },
      }}
    >
      <Screen />
    </Wire>
  );
}
