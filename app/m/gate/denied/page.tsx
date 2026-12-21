import Nav from "@/components/Nav";
import Screen from "@/screens/generated/GateDenied";

export const metadata = { title: "ممنوع الدخول · رِواق" };

export default function Page() {
  return (
    <Nav to={{ arrow_forward: "/m/gate", "إبلاغ المشرف": "/m/gate" }}>
      <Screen />
    </Nav>
  );
}
