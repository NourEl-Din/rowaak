import Nav from "@/components/Nav";
import Screen from "@/screens/live/SupervisorShift";
import { MarkScannedRows } from "@/components/live/AttendanceLive";

export const metadata = { title: "تسجيل الحضور · رِواق" };

export default function Page() {
  return (
    <Nav to={{ "مسح بطاقة موظف": "/m/supervisor/scan" }}>
      <MarkScannedRows>
        <Screen />
      </MarkScannedRows>
    </Nav>
  );
}
