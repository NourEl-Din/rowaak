"use client";
import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { swapText } from "@/components/Wire";
import Screen from "@/screens/generated/SupervisorScanned";
import { scannedInfo } from "@/components/live/AttendanceLive";

export default function SupervisorScanned() {
  const name = useSearchParams().get("name");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const s = scannedInfo(name);
    if (!s) return;
    const now = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    swapText(ref.current, [["محمود السيد", s.name], ["الدور الأول - المنطقة ب", s.zone], ["06:58", now]]);
  }, [name]);
  return <div ref={ref}><Screen /></div>;
}
