"use client";
import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { swapText } from "@/components/Wire";
import Screen from "@/screens/generated/PublicReportSent";

export default function PublicReportSent() {
  const id = useSearchParams().get("id");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (id) swapText(ref.current, [["TK-1088", id]]);
  }, [id]);
  return (
    <div ref={ref}>
      <Screen />
    </div>
  );
}
