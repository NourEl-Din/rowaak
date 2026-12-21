import Nav from "@/components/Nav";
import Screen from "@/screens/generated/Login";

export const metadata = { title: "تسجيل الدخول · رِواق" };

export default function Page() {
  return (
    <Nav to={{ "دخول": "/console" }}>
      <Screen />
    </Nav>
  );
}
