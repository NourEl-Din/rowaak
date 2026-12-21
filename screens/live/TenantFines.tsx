// Based on design/stitch/_26 (generated); fines come from the demo store.
import { TenantFineList, TenantOpenFines } from "@/components/live/FinesLive";
import Link from "next/link";

export default function TenantFines() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col justify-between relative">
        <header className="bg-surface-raised border-b border-outline px-lg py-md flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <Link href="/m/tenant" aria-label="رجوع" className="w-10 h-10 rounded-md flex items-center justify-center text-primary hover:bg-sand">
              <span className="material-symbols-outlined text-[22px]">
                {"arrow_forward"}
              </span>
            </Link>
            <div className="flex flex-col">
              <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                {"المخالفات"}
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"كافيه ليالي · G-03"}
              </span>
            </div>
          </div>
          <span data-design-text-token="label-md" className="px-sm py-xs rounded-full bg-error-100 text-error font-label text-label-md">
            <TenantOpenFines />
          </span>
        </header>
        <main className="flex-1 px-lg py-lg pb-36 flex flex-col gap-lg">
          <TenantFineList />
          <div id="fine-feedback" hidden className="p-md rounded-lg bg-success-100 border border-success/40 text-success font-label text-label-md text-center" data-design-text-token="label-md"></div>
        </main>
        <div className="fixed bottom-20 left-4 flex flex-col items-end gap-sm z-30">
          <button type="button" aria-label="نداء طوارئ SOS" className="h-[44px] px-md rounded-full bg-error text-surface-raised shadow-md inline-flex items-center gap-xs font-label text-label-md hover:opacity-95">
            <span className="material-symbols-outlined text-[18px]">
              {"emergency"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"SOS"}
            </span>
          </button>
          {" "}
          <button type="button" aria-label="خدمة العملاء" className="h-[44px] px-md rounded-full bg-primary text-on-primary shadow-md inline-flex items-center gap-xs font-label text-label-md hover:bg-primary-700">
            <span className="material-symbols-outlined text-[18px]">
              {"support_agent"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"خدمة العملاء"}
            </span>
          </button>
        </div>
        <nav aria-label="التنقل السفلي" className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-sm py-xs grid grid-cols-5 items-center z-20">
          <Link href="/m/tenant" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"home"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"الرئيسية"}
            </span>
          </Link>
          {" "}
          <Link href="/m/tenant/track" aria-current="page" className="h-[48px] flex flex-col items-center justify-center gap-xs text-primary">
            <span className="material-symbols-outlined text-[22px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
              {"receipt_long"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"طلباتي"}
            </span>
          </Link>
          {" "}
          <Link href="/m/tenant/permits" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"assignment"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"التصاريح"}
            </span>
          </Link>
          {" "}
          <Link href="/m/tenant" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"notifications"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"الإشعارات"}
            </span>
          </Link>
          {" "}
          <Link href="/m/tenant/accounts" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"person"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"حسابي"}
            </span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
