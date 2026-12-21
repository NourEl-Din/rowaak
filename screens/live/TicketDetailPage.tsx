"use client";
import TicketScreen from "@/components/live/TicketScreen";
import Screen from "./TicketDetail";
import { useDemo, TECHNICIAN } from "@/lib/store";

export default function TicketDetailPage() {
  const approve = useDemo((s) => s.approve);
  const reject = useDemo((s) => s.reject);
  const assign = useDemo((s) => s.assign);
  return (
    <TicketScreen
      Screen={Screen}
      actions={({ t }) => ({
        "اعتماد وإغلاق": () => approve(t.id),
        "رفض وإعادة فتح": () => reject(t.id, "إعادة فتح من مدير العمليات"),
        "إعادة تعيين": () => assign(t.id, TECHNICIAN),
      })}
    />
  );
}
