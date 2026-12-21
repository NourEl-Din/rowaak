"use client";
import TicketScreen from "@/components/live/TicketScreen";
import Screen from "@/screens/generated/TechJob";
import { useDemo } from "@/lib/store";

export default function TechJob() {
  const accept = useDemo((s) => s.accept);
  const start = useDemo((s) => s.start);
  return (
    <TicketScreen
      Screen={Screen}
      actions={({ t, router }) => ({
        "قبول المهمة": (el) => {
          accept(t.id);
          el.setAttribute("disabled", "");
          el.classList.add("opacity-60");
          const label = Array.from(el.querySelectorAll("span")).find((s) => s.textContent?.includes("قبول المهمة"));
          if (label) label.textContent = "تم قبول المهمة";
        },
        "بدء العمل": () => {
          start(t.id);
          router.push(`/m/tech/job/complete?id=${t.id}`);
        },
      })}
    />
  );
}
