import Nav from "@/components/Nav";
import Screen from "@/screens/live/QualityRound";

export const metadata = { title: "جولة تفتيش · رِواق" };

export default function Page() {
  return (
    <Nav to={{ "بلاغ جديد": "/m/quality/new", "المخالفات": "/m/quality/fine" }}>
      <Screen />
    </Nav>
  );
}
