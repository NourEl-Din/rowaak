"use client";
import TicketScreen from "@/components/live/TicketScreen";
import Screen from "@/screens/generated/TechJobComplete";
import { useDemo } from "@/lib/store";

export default function TechJobComplete() {
  const submit = useDemo((s) => s.submitForVerification);
  return (
    <TicketScreen
      Screen={Screen}
      actions={({ t, router }) => ({
        "إرسال للتحقق": (_el, root) => {
          const note = (root.querySelector("textarea") as HTMLTextAreaElement | null)?.value.trim();
          submit(t.id, note);
          router.push("/m/tech");
        },
      })}
    />
  );
}
