import Nav from "@/components/Nav";
import Screen from "@/screens/generated/SupervisorScanned";

export const metadata = { title: "تم تسجيل الحضور · رِواق" };

export default function Page() {
  return (
    <Nav to={{ close: "/m/supervisor", "مسح التالي": "/m/supervisor/scan", "تعيين منطقة": "/m/supervisor" }}>
      <Screen />
    </Nav>
  );
}
