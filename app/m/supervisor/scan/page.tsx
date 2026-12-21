import Nav from "@/components/Nav";
import Screen from "@/screens/generated/SupervisorScan";
import AutoAdvance from "@/components/AutoAdvance";
export const metadata = { title: "مسح بطاقة موظف · رِواق" };

export default function Page() {
  return (
    <Nav to={{ close: "/m/supervisor", "إدخال الرقم الوظيفي": "/m/supervisor/scanned" }}>
      <Screen />
      <AutoAdvance to="/m/supervisor/scanned" />
    </Nav>
  );
}
