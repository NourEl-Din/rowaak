import Nav from "@/components/Nav";
import Screen from "@/screens/generated/SupervisorShift";

export const metadata = { title: "تسجيل الحضور · رِواق" };

export default function Page() {
  return (
    <Nav to={{ "مسح بطاقة موظف": "/m/supervisor/scan" }}>
      <Screen />
    </Nav>
  );
}
