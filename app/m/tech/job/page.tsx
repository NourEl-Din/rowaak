import { Suspense } from "react";
import Screen from "@/screens/live/TechJob";

export const metadata = { title: "تفاصيل المهمة · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen />
    </Suspense>
  );
}
