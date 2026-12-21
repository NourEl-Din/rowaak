"use client";
// Generated from design/stitch/_21/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const reasonEl = document.getElementById('denial-reason-text');\n      const toggleBtn = document.getElementById('toggle-reason-btn');\n      let isFinancial = true;\n      if (reasonEl && toggleBtn) {\n        toggleBtn.addEventListener('click', function () {\n          isFinancial = !isFinancial;\n          if (isFinancial) {\n            reasonEl.textContent = 'التصريح موقوف مالياً';\n            toggleBtn.querySelector('span').textContent = 'معاينة حالة أخرى: انتهت صلاحية التصريح 18:00';\n          } else {\n            reasonEl.textContent = 'انتهت صلاحية التصريح 18:00';\n            toggleBtn.querySelector('span').textContent = 'العودة إلى: التصريح موقوف مالياً';\n          }\n        });\n      }\n\n      const notifyBtn = document.getElementById('notify-supervisor-btn');\n      const feedback = document.getElementById('supervisor-feedback');\n      if (notifyBtn && feedback) {\n        notifyBtn.addEventListener('click', function () {\n          feedback.hidden = false;\n          notifyBtn.disabled = true;\n          notifyBtn.classList.add('opacity-80');\n        });\n      }\n    })();\n  ";

export default function GateDenied() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-error text-surface-raised font-body antialiased overflow-x-hidden min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full flex flex-col justify-between bg-error px-lg pt-lg pb-xl overflow-x-hidden">
        <header className="flex items-center justify-between">
          <button type="button" aria-label="العودة للماسح" className="w-[44px] h-[44px] rounded-full bg-surface-raised/15 text-surface-raised flex items-center justify-center hover:bg-surface-raised/25 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[22px]">
              {"arrow_forward"}
            </span>
          </button>
          {" "}
          <span data-design-text-token="label-md" className="font-label text-label-md text-surface-raised">
            {" بوابة التحميل · رصيف 1 "}
          </span>
          <div className="w-[44px]" aria-hidden="true"></div>
        </header>
        <main className="flex-1 flex flex-col justify-center py-lg space-y-lg">
          <section className="flex flex-col items-center text-center gap-md">
            <div className="w-24 h-24 rounded-full bg-surface-raised text-error flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-[56px]">
                {"close"}
              </span>
            </div>
            <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-surface-raised">
              {" ممنوع الدخول "}
            </h1>
          </section>
          <section className="bg-surface-raised text-error rounded-xl p-lg text-center space-y-sm shadow-sm">
            <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
              {" سبب المنع "}
            </div>
            <div id="denial-reason-text" data-design-text-token="headline-md" className="font-headline text-headline-md text-error">
              {" التصريح موقوف مالياً "}
            </div>
            <div className="pt-xs">
              <button type="button" id="toggle-reason-btn" className="px-md py-xs rounded-full bg-error-100 text-error font-label text-label-md hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="label-md">
                  {"معاينة حالة أخرى: انتهت صلاحية التصريح 18:00"}
                </span>
              </button>
            </div>
          </section>
          <section className="bg-surface-raised text-on-surface rounded-xl p-lg border border-outline space-y-sm shadow-sm">
            <div className="flex items-center justify-between pb-sm border-b border-outline">
              <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-error" dir="ltr">
                {" #PR-2184 "}
              </span>
              {" "}
              <span data-design-text-token="label-md" className="px-sm py-xs rounded-full bg-error-100 text-error font-label text-label-md">
                {" توريد أغذية "}
              </span>
            </div>
            <div className="flex items-center justify-between gap-md">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"المستأجر"}
              </span>
              {" "}
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"مطعم الشام · FC-04"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-md">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"السائق والمركبة"}
              </span>
              {" "}
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"سعيد محمود · أ ب ج 1194"}
              </span>
            </div>
          </section>
          <div className="bg-surface-raised/15 border border-surface-raised/35 rounded-lg px-md py-sm flex items-center gap-sm text-surface-raised">
            <span className="material-symbols-outlined text-[20px] shrink-0">
              {"gpp_bad"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-surface-raised">
              {" تم تسجيل محاولة دخول مرفوضة "}
            </span>
          </div>
          <div id="supervisor-feedback" hidden className="bg-surface-raised/20 border border-surface-raised/40 rounded-lg px-md py-sm text-center font-label text-label-md text-surface-raised" data-design-text-token="label-md">
            {" تم إرسال تنبيه عاجل للمشرف المناوب "}
          </div>
        </main>
        <footer>
          <button type="button" id="notify-supervisor-btn" className="w-full h-[52px] rounded-lg bg-surface-raised text-error hover:bg-surface font-label text-label-md inline-flex items-center justify-center gap-sm shadow-sm transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[20px]">
              {"campaign"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"إبلاغ المشرف"}
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
}
