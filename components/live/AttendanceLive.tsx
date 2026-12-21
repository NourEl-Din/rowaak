"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useDemo, useReady, ATTENDANCE_BASE, SHIFT_PRESENT_BASE, SHIFT_SIZE, SHIFT_PENDING, PERMITS_PENDING_BASE } from "@/lib/store";

export function useShift() {
  const ready = useReady();
  const scanned = useDemo((s) => s.scanned);
  const n = ready ? scanned.length : 0;
  const present = SHIFT_PRESENT_BASE + n;
  return { ready, scanned, present, missing: SHIFT_SIZE - present, pct: Math.round((present / SHIFT_SIZE) * 100) };
}

export function ShiftCount() { const { present } = useShift(); return <>{`${present} / ${SHIFT_SIZE}`}</>; }
export function ShiftPct() { const { pct } = useShift(); return <>{`${pct}%`}</>; }
export function ShiftMissing() { const { missing } = useShift(); return <>{`2 متأخر · ${Math.max(0, missing)} لم يحضر بعد`}</>; }
export function ShiftRing() {
  const { present } = useShift();
  return (
    <circle cx="40" cy="40" r="32" className="stroke-secondary transition-all duration-surface-enter" strokeWidth="7" strokeLinecap="round"
      strokeDasharray="201" strokeDashoffset={String(Math.round(201 * (1 - present / SHIFT_SIZE)))} />
  );
}
export function AttendanceCount() {
  const ready = useReady();
  const scanned = useDemo((s) => s.scanned);
  return <>{ATTENDANCE_BASE + (ready ? scanned.length : 0)}</>;
}
export function AttendanceOf() {
  const ready = useReady();
  const scanned = useDemo((s) => s.scanned);
  return <>{`${ATTENDANCE_BASE + (ready ? scanned.length : 0)}/196`}</>;
}
export function PendingPermits() {
  const ready = useReady();
  const permits = useDemo((s) => s.permits);
  const n = permits.filter((p) => p.status === "finance" || p.status === "review").length;
  return <>{ready ? PERMITS_PENDING_BASE + n : 9}</>;
}

// Marks scanned staff as present in the static team list of the supervisor screen.
export function MarkScannedRows({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scanned, ready } = useShift();
  useEffect(() => {
    if (!ready || !ref.current) return;
    for (const name of scanned) {
      const el = Array.from(ref.current.querySelectorAll("li, div")).find(
        (n) => n.textContent?.includes(name) && n.textContent?.includes("لم يحضر بعد") && n.children.length > 1,
      );
      const chip = el && Array.from(el.querySelectorAll("span")).find((s) => s.textContent?.trim() === "لم يحضر بعد");
      if (chip) {
        chip.textContent = "حاضر الآن";
        chip.className = chip.className.replace(/bg-\S+/g, "").replace(/text-on-surface\S*/g, "") + " bg-success-100 text-success";
      }
    }
  }, [scanned, ready]);
  return <div ref={ref}>{children}</div>;
}

// Simulated badge scan: after a moment the next expected person is marked present.
export function ScanSimulator({ ms = 2200 }: { ms?: number }) {
  const router = useRouter();
  const scan = useDemo((s) => s.scanStaff);
  useEffect(() => {
    const h = setTimeout(() => {
      const name = scan();
      router.push(name ? `/m/supervisor/scanned?name=${encodeURIComponent(name)}` : "/m/supervisor");
    }, ms);
    return () => clearTimeout(h);
  }, [router, scan, ms]);
  return null;
}

export function scannedInfo(name: string | null) {
  return SHIFT_PENDING.find((x) => x.name === name);
}
