import { Suspense } from "react";
import Screen from "@/screens/live/TechJobComplete";

export const metadata = { title: "إنهاء المهمة · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen />
    </Suspense>
  );
}
