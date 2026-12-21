"use client";
// Based on design/stitch/_25 (generated); new permit requests go to the demo store.
import { TenantPermitList } from "@/components/live/PermitsLive";
import Link from "next/link";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const toggleBtn = document.getElementById('new-permit-toggle');\n      const form = document.getElementById('new-permit-form');\n      const closeBtn = document.getElementById('close-permit-form');\n      if (toggleBtn && form) {\n        toggleBtn.addEventListener('click', function () {\n          form.hidden = !form.hidden;\n        });\n      }\n      if (closeBtn && form) {\n        closeBtn.addEventListener('click', function () {\n          form.hidden = true;\n        });\n      }\n      if (form) {\n        form.addEventListener('submit', function (e) {\n          e.preventDefault();\n          form.hidden = true;\n        });\n      }\n    })();\n  ";

export default function TenantPermits() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col justify-between relative">
        <header className="bg-surface-raised border-b border-outline px-lg py-md flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm">
            <Link href="/m/tenant" aria-label="رجوع" className="w-10 h-10 rounded-md flex items-center justify-center text-primary hover:bg-sand">
              <span className="material-symbols-outlined text-[22px]">
                {"arrow_forward"}
              </span>
            </Link>
            <div className="flex flex-col">
              <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                {"التصاريح"}
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"كافيه ليالي · G-03"}
              </span>
            </div>
          </div>
          <button type="button" id="new-permit-toggle" className="h-[40px] px-md rounded-lg bg-primary text-on-primary hover:bg-primary-700 font-label text-label-md inline-flex items-center gap-xs shrink-0 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[18px]">
              {"add"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"طلب تصريح جديد"}
            </span>
          </button>
        </header>
        <main className="flex-1 px-lg py-lg pb-36 flex flex-col gap-lg">
          <form id="new-permit-form" hidden className="bg-surface-raised border-2 border-primary/40 rounded-xl p-lg space-y-md shadow-sm">
            <div className="flex items-center justify-between pb-sm border-b border-outline">
              <h2 data-design-text-token="label-md" className="font-label text-label-md text-primary">
                {"طلب تصريح جديد"}
              </h2>
              <button type="button" id="close-permit-form" aria-label="إغلاق النموذج" className="text-on-surface-muted hover:text-on-surface">
                <span className="material-symbols-outlined text-[20px]">
                  {"close"}
                </span>
              </button>
            </div>
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"نوع التصريح"}
              </span>
              <select className="w-full h-[44px] px-md rounded-lg bg-surface border border-outline text-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <option>
                  {"دخول بضائع"}
                </option>
                <option>
                  {"أعمال صيانة"}
                </option>
                <option>
                  {"عمل ليلي"}
                </option>
                <option>
                  {"تركيب لافتات"}
                </option>
              </select>
            </label>
            <div className="grid grid-cols-2 gap-sm">
              <label className="flex flex-col gap-xs">
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"التاريخ"}
                </span>
                {" "}
                <input type="date" className="w-full h-[44px] px-sm rounded-lg bg-surface border border-outline text-on-surface font-numeric text-numeric-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="2026-12-18" />
              </label>
              {" "}
              <label className="flex flex-col gap-xs">
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"الوقت"}
                </span>
                {" "}
                <input type="time" className="w-full h-[44px] px-sm rounded-lg bg-surface border border-outline text-on-surface font-numeric text-numeric-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="18:00" />
              </label>
            </div>
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"أسماء العمال"}
              </span>
              {" "}
              <input type="text" placeholder="مثال: محمود عبد الرحمن، سعيد علي" className="w-full h-[44px] px-md rounded-lg bg-surface border border-outline text-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
            </label>
            {" "}
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"رقم السيارة"}
              </span>
              {" "}
              <input type="text" placeholder="مثال: ق ص ع 4821" className="w-full h-[44px] px-md rounded-lg bg-surface border border-outline text-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
            </label>
            {" "}
            <button type="submit" className="w-full h-[48px] rounded-lg bg-primary text-on-primary hover:bg-primary-700 font-label text-label-md transition-colors duration-state-change">
              <span data-design-text-token="label-md">
                {"إرسال الطلب"}
              </span>
            </button>
          </form>
          <TenantPermitList />
          <section className="bg-surface-raised border border-success/40 rounded-xl p-lg space-y-md shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-primary" dir="ltr">
                  {"#PR-2207"}
                </span>
                <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"دخول بضائع · رصيف 1"}
                </h2>
              </div>
              <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                {"نشط الآن"}
              </span>
            </div>
            <div className="bg-sand/60 border border-outline rounded-lg p-md flex items-center gap-md">
              <div className="w-20 h-20 rounded-md bg-surface-raised border border-outline p-xs flex items-center justify-center shrink-0">
                <svg viewBox="0 0 64 64" className="w-full h-full text-primary" fill="currentColor" aria-label="رمز QR للتصريح #PR-2207">
                  <rect x="4" y="4" width="20" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="4"></rect>
                  {" "}
                  <rect x="10" y="10" width="8" height="8"></rect>
                  {" "}
                  <rect x="40" y="4" width="20" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="4"></rect>
                  {" "}
                  <rect x="46" y="10" width="8" height="8"></rect>
                  {" "}
                  <rect x="4" y="40" width="20" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="4"></rect>
                  {" "}
                  <rect x="10" y="46" width="8" height="8"></rect>
                  {" "}
                  <rect x="28" y="8" width="6" height="6"></rect>
                  {" "}
                  <rect x="28" y="20" width="6" height="6"></rect>
                  {" "}
                  <rect x="8" y="28" width="6" height="6"></rect>
                  {" "}
                  <rect x="20" y="28" width="12" height="6"></rect>
                  {" "}
                  <rect x="38" y="28" width="8" height="6"></rect>
                  {" "}
                  <rect x="52" y="28" width="8" height="6"></rect>
                  {" "}
                  <rect x="28" y="40" width="6" height="8"></rect>
                  {" "}
                  <rect x="40" y="40" width="8" height="8"></rect>
                  {" "}
                  <rect x="52" y="40" width="8" height="6"></rect>
                  {" "}
                  <rect x="40" y="52" width="14" height="8"></rect>
                </svg>
              </div>
              <div className="space-y-xs min-w-0">
                <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                  {"اليوم · 18:00 – 22:00"}
                </div>
                <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"السائق: محمود عبد الرحمن"}
                </div>
                <div data-design-text-token="body-sm" className="font-body text-body-sm text-primary">
                  {"لوحة: ق ص ع 4821"}
                </div>
              </div>
            </div>
          </section>
          <section aria-label="سجل التصاريح" className="space-y-sm">
            <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"تصاريح أخرى"}
            </h2>
            <div className="space-y-sm">
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="space-y-xs">
                  <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"#PR-2214 · أعمال صيانة ليلية"}
                  </div>
                  <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"غداً 23:00 · 3 عمال"}
                  </div>
                </div>
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm shrink-0">
                  {"بانتظار الموافقة المالية"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="space-y-xs">
                  <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"#PR-2190 · تركيب لافتة"}
                  </div>
                  <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"السبب: لم تُعتمد لوحة TCD"}
                  </div>
                </div>
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm shrink-0">
                  {"مرفوض"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="space-y-xs">
                  <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"#PR-2150 · دخول بضائع"}
                  </div>
                  <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"12/12/2026 · ق ص ع 4821"}
                  </div>
                </div>
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-sand text-on-surface-muted font-body text-body-sm shrink-0">
                  {"منتهي"}
                </span>
              </article>
            </div>
          </section>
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
          <Link href="/m/tenant/track" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"receipt_long"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"طلباتي"}
            </span>
          </Link>
          {" "}
          <Link href="/m/tenant/permits" aria-current="page" className="h-[48px] flex flex-col items-center justify-center gap-xs text-primary">
            <span className="material-symbols-outlined text-[22px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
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
