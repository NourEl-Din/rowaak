import { Suspense } from "react";
import Screen from "@/screens/live/PublicReportSent";

export const metadata = { title: "تم استلام البلاغ · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen />
    </Suspense>
  );
}
