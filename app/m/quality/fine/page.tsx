import { Suspense } from "react";
import Screen from "@/screens/live/QualityFine";

export const metadata = { title: "إصدار مخالفة · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen />
    </Suspense>
  );
}
