import { Suspense } from "react";
import Screen from "@/screens/live/GatePage";

export const metadata = { title: "بوابة التحميل · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen />
    </Suspense>
  );
}
