import Nav from "@/components/Nav";
import Screen from "@/screens/live/Tickets";

export const metadata = { title: "البلاغات (كانبان) · رِواق" };

export default function Page() {
  return (
    <Nav to={{ "بلاغ جديد": "/m/quality/new" }}>
      <Screen />
    </Nav>
  );
}
