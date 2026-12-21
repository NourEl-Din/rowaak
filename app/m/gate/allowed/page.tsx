import { Suspense } from "react";
import Screen from "@/screens/live/GateResult";

export const metadata = { title: "مسموح بالدخول · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen allowed />
    </Suspense>
  );
}
