import Nav from "@/components/Nav";
import Screen from "@/screens/generated/TenantQuote";

export const metadata = { title: "عرض السعر · رِواق" };

export default function Page() {
  return (
    <Nav to={{ arrow_forward: "back", "موافقة والدفع": "/m/tenant/accounts", "رفض": "/m/tenant" }}>
      <Screen />
    </Nav>
  );
}
