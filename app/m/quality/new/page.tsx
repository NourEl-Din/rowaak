import { Suspense } from "react";
import Screen from "@/screens/live/QualityNewIssue";

export const metadata = { title: "بلاغ جديد · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen />
    </Suspense>
  );
}
