import Nav from "@/components/Nav";
import Screen from "@/screens/generated/GateAllowed";

export const metadata = { title: "مسموح بالدخول · رِواق" };

export default function Page() {
  return (
    <Nav to={{ arrow_forward: "/m/gate", "تسجيل دخول": "/m/gate", "تسجيل خروج": "/m/gate" }}>
      <Screen />
    </Nav>
  );
}
