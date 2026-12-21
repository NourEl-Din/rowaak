import Nav from "@/components/Nav";
import Screen from "@/screens/generated/Gate";

export const metadata = { title: "بوابة التحميل · رِواق" };

export default function Page() {
  return (
    <Nav to={{ "مسح رمز QR": "/m/gate/allowed", "تحقق": "/m/gate/denied" }}>
      <Screen />
    </Nav>
  );
}
