"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArchMark } from "./Logo";
import { useDemo, openTicketCount, useReady, PERMITS_PENDING_BASE } from "@/lib/store";

type Item = { label: string; icon: string; href: string; badge?: "tickets" | "permits" };

// One sidebar for every console screen (the Stitch screens each had a slightly different one).
export const NAV: Item[] = [
  { label: "لوحة التحكم", icon: "dashboard", href: "/console" },
  { label: "البلاغات والصيانة", icon: "build", href: "/console/tickets", badge: "tickets" },
  { label: "مكافحة الحشرات", icon: "pest_control", href: "/console/pest-control" },
  { label: "الجودة والمخالفات", icon: "gavel", href: "/console/fines" },
  { label: "المستأجرون", icon: "storefront", href: "/console/tenants" },
  { label: "التصاميم TCD", icon: "architecture", href: "/console/tcd" },
  { label: "الطلبات والتصاريح", icon: "assignment", href: "/console/permits", badge: "permits" },
  { label: "الخدمات المدفوعة", icon: "request_quote", href: "/console/paid-services" },
  { label: "المالية والتحصيل", icon: "payments", href: "/console/finance" },
  { label: "اشتراكات الجراج", icon: "local_parking", href: "/console/parking" },
  { label: "الموظفون والحضور", icon: "badge", href: "/console/attendance" },
  { label: "غرفة التحكم والأمن", icon: "shield", href: "/console/control-room" },
  { label: "المحادثات", icon: "forum", href: "/m/chat" },
  { label: "التقارير", icon: "bar_chart", href: "/console/reports" },
  { label: "الإعدادات", icon: "settings", href: "/console/settings/sla" },
];

function isActive(path: string, href: string) {
  if (href === "/console") return path === "/console";
  if (href.startsWith("/console/settings")) return path.startsWith("/console/settings");
  return path === href || path.startsWith(href + "/");
}

export default function ConsoleSidebar({ dark = false }: { dark?: boolean }) {
  const path = usePathname() || "";
  const tickets = useDemo((s) => openTicketCount(s));
  const ready = useReady();
  const permits = useDemo((s) => s.permits);
  const pending = PERMITS_PENDING_BASE + permits.filter((p) => p.status === "finance" || p.status === "review").length;
  const badges = { tickets, permits: ready ? pending : 9 };
  return (
    <aside
      className={`hidden lg:flex w-[264px] shrink-0 min-h-screen sticky top-0 h-screen overflow-y-auto ${
        dark ? "bg-primary-700 border-dark-outline" : "bg-primary border-primary-700"
      } text-on-primary flex-col justify-between border-l`}
    >
      <div className="flex flex-col gap-lg p-lg">
        <Link href="/" className="flex items-center gap-md pb-md border-b border-primary-500/40" title="فهرس الديمو">
          <div className="w-10 h-10 rounded-md bg-primary-700 border border-secondary/40 flex items-center justify-center shrink-0">
            <ArchMark />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-headline-md text-on-primary leading-tight">رِواق</span>
            <span className="font-body text-body-sm text-on-primary/70">إدارة العمليات</span>
          </div>
        </Link>
        <nav aria-label="القائمة الرئيسية" className="flex flex-col gap-[2px]">
          {NAV.map((it) => {
            const active = isActive(path, it.href);
            const badge = it.badge ? badges[it.badge] : undefined;
            return (
              <Link
                key={it.href}
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex items-center justify-between px-md py-sm rounded-md transition-colors duration-state-change ease-state-change ${
                  active ? "bg-primary-700 text-on-primary" : "text-on-primary/80 hover:bg-primary-500/40 hover:text-on-primary"
                }`}
              >
                {active && <span className="absolute right-0 top-2 bottom-2 w-1 rounded-full bg-secondary" />}
                <span className="flex items-center gap-md">
                  <span className={`material-symbols-outlined text-[20px] ${active ? "text-secondary" : ""}`} style={{ fontVariationSettings: "'wght' 300" }}>
                    {it.icon}
                  </span>
                  <span className={active ? "font-label text-label-md" : "font-body text-body-md"}>{it.label}</span>
                </span>
                {badge !== undefined && (
                  <span className="font-numeric text-numeric-md tabular-nums px-sm rounded-full bg-primary-700 text-secondary">{badge}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="p-lg border-t border-primary-500/40">
        <div className="p-md rounded-md bg-primary-700/70 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-label text-label-md text-on-primary">الوردية الصباحية</span>
            <span className="font-numeric text-numeric-md tabular-nums text-on-primary/70">08:00 - 16:00</span>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
        </div>
      </div>
    </aside>
  );
}
