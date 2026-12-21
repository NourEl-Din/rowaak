"use client";
// Generated from design/stitch/pr_2207/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const feedback = document.getElementById('gate-action-feedback');\n      const btnIn = document.getElementById('btn-check-in');\n      const btnOut = document.getElementById('btn-check-out');\n      if (btnIn && feedback) {\n        btnIn.addEventListener('click', function () {\n          feedback.textContent = 'تم تسجيل دخول المركبة #PR-2207 الساعة 19:44';\n          feedback.hidden = false;\n        });\n      }\n      if (btnOut && feedback) {\n        btnOut.addEventListener('click', function () {\n          feedback.textContent = 'تم تسجيل خروج المركبة #PR-2207 الساعة 19:44';\n          feedback.hidden = false;\n        });\n      }\n    })();\n  ";

export default function GateAllowed() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-success text-surface-raised font-body antialiased overflow-x-hidden min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full flex flex-col justify-between bg-success px-lg pt-lg pb-xl overflow-x-hidden">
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
        <main className="flex-1 flex flex-col justify-center py-lg space-y-xl">
          <section className="flex flex-col items-center text-center gap-md">
            <div className="w-24 h-24 rounded-full bg-surface-raised text-success flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-[56px]">
                {"check"}
              </span>
            </div>
            <div className="space-y-xs">
              <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-surface-raised">
                {" مسموح بالدخول "}
              </h1>
              <p data-design-text-token="body-md" className="font-body text-body-md text-surface-raised/90">
                {" التصريح ساري ومعتمد للعبور الآن "}
              </p>
            </div>
          </section>
          <section className="bg-surface-raised text-on-surface rounded-xl p-lg border border-outline space-y-md shadow-sm">
            <div className="flex items-center justify-between pb-md border-b border-outline">
              <div>
                <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"رقم التصريح"}
                </div>
                <div data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-primary" dir="ltr">
                  {" #PR-2207 "}
                </div>
              </div>
              <span data-design-text-token="label-md" className="px-md py-xs rounded-full bg-success-100 text-success font-label text-label-md">
                {" دخول بضائع "}
              </span>
            </div>
            <div className="space-y-md">
              <div className="flex items-center justify-between gap-md">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"المستأجر"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"كافيه ليالي · G-03"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-md">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"اسم السائق"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"محمود عبد الرحمن"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-md">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"لوحة المركبة"}
                </span>
                <div className="inline-flex flex-col rounded-sm border-2 border-primary overflow-hidden bg-surface-raised">
                  <div className="bg-info text-surface-raised text-center px-sm py-xs font-label text-label-md leading-none" data-design-text-token="label-md">
                    {" مصر "}
                  </div>
                  <div className="px-md py-xs font-label text-label-md text-on-surface tracking-wide" data-design-text-token="label-md">
                    {" ق ص ع 4821 "}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-md pt-sm border-t border-outline">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"فترة الصلاحية"}
                </span>
                <div className="flex items-center gap-xs text-success">
                  <span className="material-symbols-outlined text-[18px]">
                    {"schedule"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums" dir="ltr">
                    {" 18:00 – 22:00 "}
                  </span>
                </div>
              </div>
            </div>
          </section>
          <div id="gate-action-feedback" hidden className="bg-surface-raised/20 border border-surface-raised/40 rounded-lg px-md py-sm text-center font-label text-label-md text-surface-raised" data-design-text-token="label-md">
            {" تم تسجيل الحركة في سجل البوابة "}
          </div>
        </main>
        <footer className="flex items-center gap-md">
          <button type="button" id="btn-check-in" className="flex-1 h-[52px] rounded-lg bg-surface-raised text-success hover:bg-surface font-label text-label-md inline-flex items-center justify-center gap-sm shadow-sm transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[20px]">
              {"login"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"تسجيل دخول"}
            </span>
          </button>
          {" "}
          <button type="button" id="btn-check-out" className="flex-1 h-[52px] rounded-lg bg-primary-700/70 border border-surface-raised/40 text-surface-raised hover:bg-primary-700 font-label text-label-md inline-flex items-center justify-center gap-sm transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[20px]">
              {"logout"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"تسجيل خروج"}
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
}
