import { Suspense } from "react";
import Screen from "@/screens/live/TicketDetailPage";

export const metadata = { title: "تفاصيل بلاغ · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen />
    </Suspense>
  );
}
