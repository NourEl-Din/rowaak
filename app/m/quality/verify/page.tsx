import { Suspense } from "react";
import Screen from "@/screens/live/QualityVerify";

export const metadata = { title: "التحقق من الإصلاح · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen />
    </Suspense>
  );
}
