"use client";
// Generated from design/stitch/_24/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const payBtn = document.getElementById('pay-now-btn');\n      const payFeedback = document.getElementById('pay-feedback');\n      if (payBtn && payFeedback) {\n        payBtn.addEventListener('click', function () {\n          payFeedback.hidden = false;\n        });\n      }\n      const methodBtns = document.querySelectorAll('.pay-method-btn');\n      methodBtns.forEach(function (btn) {\n        btn.addEventListener('click', function () {\n          methodBtns.forEach(function (b) {\n            b.classList.remove('bg-primary-100', 'border-primary', 'text-primary');\n            b.classList.add('bg-surface-raised', 'border-outline', 'text-on-surface');\n          });\n          btn.classList.add('bg-primary-100', 'border-primary', 'text-primary');\n          btn.classList.remove('bg-surface-raised', 'border-outline', 'text-on-surface');\n        });\n      });\n    })();\n  ";

export default function TenantAccounts() {
  useStitchScript(SCRIPT);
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
                {"الحسابات"}
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"كافيه ليالي · G-03"}
              </span>
            </div>
          </div>
          <span data-design-text-token="label-md" className="px-sm py-xs rounded-full bg-error-100 text-error font-label text-label-md">
            {" متأخر 35 يوم "}
          </span>
        </header>
        <main className="flex-1 px-lg py-lg pb-36 flex flex-col gap-lg">
          <section className="bg-primary text-on-primary rounded-xl p-lg space-y-md shadow-sm">
            <div className="flex items-start justify-between gap-md">
              <div className="space-y-xs">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-primary/80">
                  {"إجمالي المستحق"}
                </span>
                <div className="flex items-baseline gap-xs">
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-on-primary" dir="ltr">
                    {"48,500"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md" className="font-label text-label-md text-secondary">
                    {"ج.م"}
                  </span>
                </div>
              </div>
              <span data-design-text-token="label-md" className="px-sm py-xs rounded-full bg-error text-surface-raised font-label text-label-md shrink-0">
                {" متأخر 35 يوم "}
              </span>
            </div>
            <button type="button" id="pay-now-btn" className="w-full h-[48px] rounded-lg bg-secondary text-primary-700 hover:bg-sand font-label text-label-md flex items-center justify-center gap-sm transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[20px]">
                {"payments"}
              </span>
              {" "}
              <span data-design-text-token="label-md">
                {"ادفع الآن"}
              </span>
            </button>
            <div id="pay-feedback" hidden className="p-sm rounded-lg bg-primary-700 border border-secondary/40 text-on-primary font-body text-body-sm text-center" data-design-text-token="body-sm">
              {" تم فتح بوابة الدفع للمبلغ المستحق 48,500 ج.م "}
            </div>
          </section>
          <section aria-label="طرق الدفع" className="space-y-sm">
            <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"طريقة الدفع"}
            </h2>
            <div className="grid grid-cols-3 gap-sm">
              <button type="button" className="pay-method-btn h-[56px] rounded-lg bg-primary-100 border border-primary text-primary font-label text-label-md flex flex-col items-center justify-center gap-xs">
                <span className="material-symbols-outlined text-[20px]">
                  {"credit_card"}
                </span>
                {" "}
                <span data-design-text-token="label-md">
                  {"بطاقة"}
                </span>
              </button>
              {" "}
              <button type="button" className="pay-method-btn h-[56px] rounded-lg bg-surface-raised border border-outline text-on-surface font-label text-label-md flex flex-col items-center justify-center gap-xs">
                <span className="material-symbols-outlined text-[20px]">
                  {"qr_code_2"}
                </span>
                {" "}
                <span data-design-text-token="label-md">
                  {"فوري"}
                </span>
              </button>
              {" "}
              <button type="button" className="pay-method-btn h-[56px] rounded-lg bg-surface-raised border border-outline text-on-surface font-label text-label-md flex flex-col items-center justify-center gap-xs">
                <span className="material-symbols-outlined text-[20px]">
                  {"account_balance_wallet"}
                </span>
                {" "}
                <span data-design-text-token="label-md">
                  {"محفظة"}
                </span>
              </button>
            </div>
          </section>
          <section aria-label="الفواتير المستحقة" className="space-y-sm">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"الفواتير حسب النوع"}
              </h2>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"4 فواتير"}
              </span>
            </div>
            <div className="space-y-sm">
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="space-y-xs">
                  <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"إيجار شهر ديسمبر"}
                  </div>
                  <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"استحقاق 01/12/2026"}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-xs shrink-0">
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                    {"32,000 ج.م"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                    {"متأخرة"}
                  </span>
                </div>
              </article>
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="space-y-xs">
                  <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"رسوم خدمات ومرافق"}
                  </div>
                  <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"كهرباء ومياه · نوفمبر"}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-xs shrink-0">
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                    {"12,000 ج.م"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                    {"مدفوعة جزئياً"}
                  </span>
                </div>
              </article>
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="space-y-xs">
                  <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"خدمة مدفوعة #Q-0315"}
                  </div>
                  <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"تركيب صمام وتعديل تمديد"}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-xs shrink-0">
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                    {"2,500 ج.م"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-info-100 text-info font-body text-body-sm">
                    {"مرسلة"}
                  </span>
                </div>
              </article>
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="space-y-xs">
                  <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"مخالفة #FN-204"}
                  </div>
                  <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"سد مخرج طوارئ خلفي"}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-xs shrink-0">
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                    {"2,000 ج.م"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                    {"غير مدفوعة"}
                  </span>
                </div>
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
          <Link href="/m/tenant/accounts" aria-current="page" className="h-[48px] flex flex-col items-center justify-center gap-xs text-primary">
            <span className="material-symbols-outlined text-[22px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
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
