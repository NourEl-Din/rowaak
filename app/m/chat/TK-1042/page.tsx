import Nav from "@/components/Nav";
import Screen from "@/screens/generated/ChatTicket";

export const metadata = { title: "محادثة البلاغ · رِواق" };

export default function Page() {
  return (
    <Nav to={{ arrow_forward: "/m/chat" }}>
      <Screen />
    </Nav>
  );
}
