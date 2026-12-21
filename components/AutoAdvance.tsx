"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Simulates a camera scan: moves on to the result after a short pause.
export default function AutoAdvance({ to, ms = 2500 }: { to: string; ms?: number }) {
  const router = useRouter();
  useEffect(() => {
    const h = setTimeout(() => router.push(to), ms);
    return () => clearTimeout(h);
  }, [router, to, ms]);
  return null;
}
