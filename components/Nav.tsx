"use client";
import { useRouter } from "next/navigation";
import Wire from "./Wire";

// Turns buttons in a converted screen into links: { "button text": "/route" | "back" }.
export default function Nav({ to, children }: { to: Record<string, string>; children: React.ReactNode }) {
  const router = useRouter();
  const actions = Object.fromEntries(
    Object.entries(to).map(([k, href]) => [k, () => (href === "back" ? router.back() : router.push(href))]),
  );
  return <Wire actions={actions}>{children}</Wire>;
}
