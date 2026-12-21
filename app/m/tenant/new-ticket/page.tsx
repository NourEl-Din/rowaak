import { Suspense } from "react";
import Screen from "@/screens/live/TenantNewTicket";

export const metadata = { title: "بلاغ صيانة جديد · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen />
    </Suspense>
  );
}
