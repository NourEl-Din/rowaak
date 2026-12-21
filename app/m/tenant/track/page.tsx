import { Suspense } from "react";
import Screen from "@/screens/live/TenantTrack";

export const metadata = { title: "متابعة البلاغ · رِواق" };

export default function Page() {
  return (
    <Suspense>
      <Screen />
    </Suspense>
  );
}
