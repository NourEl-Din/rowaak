import Screen from "@/screens/live/Fines";
import { FineSelection } from "@/components/live/FinesLive";

export const metadata = { title: "المخالفات · رِواق" };

export default function Page() {
  return (
    <FineSelection>
      <Screen />
    </FineSelection>
  );
}
