import { Suspense } from "react";
import Screen from "@/screens/live/GateResult";

export const metadata = { title: "ممنوع الدخول · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen allowed={false} />
    </Suspense>
  );
}
