import Nav from "@/components/Nav";
import Screen from "@/screens/generated/SupervisorScan";
import { ScanSimulator } from "@/components/live/AttendanceLive";

export const metadata = { title: "مسح بطاقة موظف · رِواق" };

export default function Page() {
  return (
    <Nav to={{ close: "/m/supervisor" }}>
      <Screen />
      <ScanSimulator />
    </Nav>
  );
}
