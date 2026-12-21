"use client";
// Generated from design/stitch/_26/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const openDispute = document.getElementById('open-dispute-btn');\n      const closeDispute = document.getElementById('close-dispute-btn');\n      const form = document.getElementById('dispute-form');\n      const feedback = document.getElementById('fine-feedback');\n      const payFineBtn = document.getElementById('pay-fine-btn');\n\n      if (openDispute && form) {\n        openDispute.addEventListener('click', function () {\n          form.hidden = false;\n        });\n      }\n      if (closeDispute && form) {\n        closeDispute.addEventListener('click', function () {\n          form.hidden = true;\n        });\n      }\n      if (form && feedback) {\n        form.addEventListener('submit', function (e) {\n          e.preventDefault();\n          form.hidden = true;\n          feedback.textContent = 'تم إرسال الاعتراض بنجاح للمراجعة الأمنية';\n          feedback.hidden = false;\n        });\n      }\n      if (payFineBtn && feedback) {\n        payFineBtn.addEventListener('click', function () {\n          feedback.textContent = 'تم فتح بوابة الدفع لسداد المخالفة 2,000 ج.م';\n          feedback.hidden = false;\n        });\n      }\n    })();\n  ";

export default function TenantFines() {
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
                {"المخالفات"}
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"كافيه ليالي · G-03"}
              </span>
            </div>
          </div>
          <span data-design-text-token="label-md" className="px-sm py-xs rounded-full bg-error-100 text-error font-label text-label-md">
            {" 1 مخالفة مفتوحة "}
          </span>
        </header>
        <main className="flex-1 px-lg py-lg pb-36 flex flex-col gap-lg">
          <article className="bg-surface-raised border border-outline rounded-xl overflow-hidden shadow-sm">
            <img src="/stitch/_26/image_1.jpg" alt="صورة توثيق مخالفة سد مخرج الطوارئ" className="w-full h-44 object-cover border-b border-outline" />
            <div className="p-lg space-y-md">
              <div className="flex items-start justify-between gap-md">
                <div className="space-y-xs">
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted" dir="ltr">
                    {"#FN-204"}
                  </span>
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {" سد مخرج طوارئ خلفي "}
                  </h2>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {" أصدرها مفتش الجودة · 14/12/2026 "}
                  </p>
                </div>
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm shrink-0">
                  {" غير مدفوعة "}
                </span>
              </div>
              <div className="p-md rounded-lg bg-sand/70 border border-outline flex items-center justify-between">
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"قيمة المخالفة"}
                </span>
                <div className="flex items-baseline gap-xs">
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-error" dir="ltr">
                    {"2,000"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md" className="font-label text-label-md text-error">
                    {"ج.م"}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-md">
                <button type="button" id="pay-fine-btn" className="h-[48px] rounded-lg bg-primary text-on-primary hover:bg-primary-700 font-label text-label-md flex items-center justify-center gap-xs transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-[18px]">
                    {"payments"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md">
                    {"دفع"}
                  </span>
                </button>
                {" "}
                <button type="button" id="open-dispute-btn" className="h-[48px] rounded-lg bg-surface-raised border border-outline text-on-surface hover:bg-sand font-label text-label-md flex items-center justify-center gap-xs transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-[18px]">
                    {"gavel"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md">
                    {"اعتراض"}
                  </span>
                </button>
              </div>
            </div>
          </article>
          <form id="dispute-form" hidden className="bg-surface-raised border border-primary/40 rounded-xl p-lg space-y-md shadow-sm">
            <div className="flex items-center justify-between pb-sm border-b border-outline">
              <h3 data-design-text-token="label-md" className="font-label text-label-md text-primary">
                {"تقديم اعتراض على #FN-204"}
              </h3>
              <button type="button" id="close-dispute-btn" aria-label="إغلاق" className="text-on-surface-muted hover:text-on-surface">
                <span className="material-symbols-outlined text-[20px]">
                  {"close"}
                </span>
              </button>
            </div>
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"سبب الاعتراض "}
                <span className="text-error">
                  {"*"}
                </span>
              </span>
              {" "}
              <textarea id="dispute-reason" rows={3} required placeholder="اشرح سبب الاعتراض أو ما تم تصحيحه..." className="w-full p-md rounded-lg bg-surface border border-outline text-on-surface font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
            </label>
            <div className="space-y-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"مرفق توضيحي (صورة الممر بعد الإخلاء)"}
              </span>
              {" "}
              <button type="button" className="w-full h-20 rounded-lg border border-dashed border-outline bg-surface flex items-center justify-center gap-sm text-primary hover:bg-sand/50">
                <span className="material-symbols-outlined text-[22px]">
                  {"add_a_photo"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md">
                  {"إرفاق صورة"}
                </span>
              </button>
            </div>
            <button type="submit" className="w-full h-[48px] rounded-lg bg-primary text-on-primary hover:bg-primary-700 font-label text-label-md transition-colors duration-state-change">
              <span data-design-text-token="label-md">
                {"إرسال الاعتراض"}
              </span>
            </button>
          </form>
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
