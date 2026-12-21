"use client";
// Generated from design/stitch/_15/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const deptChips = document.querySelectorAll('.dept-chip');\n      deptChips.forEach((chip) => {\n        chip.addEventListener('click', () => {\n          deptChips.forEach((c) => {\n            const active = c === chip;\n            c.classList.toggle('bg-primary-100', active);\n            c.classList.toggle('text-primary', active);\n            c.classList.toggle('border-primary', active);\n            c.classList.toggle('bg-surface-raised', !active);\n            c.classList.toggle('text-on-surface', !active);\n            c.classList.toggle('border-outline', !active);\n          });\n        });\n      });\n\n      const urgencyBtns = document.querySelectorAll('.urgency-btn');\n      const slaHint = document.getElementById('sla-hint');\n      urgencyBtns.forEach((btn) => {\n        btn.addEventListener('click', () => {\n          slaHint.textContent = btn.getAttribute('data-sla');\n        });\n      });\n    })();\n  ";

export default function QualityNewIssue() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col relative pb-[100px]">
        <header className="sticky top-0 z-20 bg-surface border-b border-outline px-lg py-md flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm">
            <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="رجوع إلى جولة التفتيش" className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-md bg-surface-raised text-on-surface border border-outline shrink-0 hover:bg-sand transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[20px]">
                {"arrow_forward"}
              </span>
            </button>
            <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
              {"بلاغ جديد"}
            </h1>
          </div>
          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
            {"جولة المساء"}
          </span>
        </header>
        <main className="flex-1 px-lg pt-lg flex flex-col gap-lg">
          <section className="flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {" صورة الملاحظة "}
                <span className="text-error">
                  {"*"}
                </span>
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"إلزامي قبل الإرسال"}
              </span>
            </div>
            <button type="button" className="w-full min-h-[140px] rounded-lg bg-sand border-2 border-dashed border-primary/40 flex flex-col items-center justify-center gap-sm p-lg hover:bg-sand-300 transition-colors duration-state-change">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">
                  {"photo_camera"}
                </span>
              </div>
              <span data-design-text-token="label-md" className="font-label text-label-md text-primary">
                {"التقاط صورة بالكاميرا"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"اضغط لفتح الكاميرا وتوثيق المشكلة"}
              </span>
            </button>
          </section>
          <section className="flex flex-col gap-sm">
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"المنطقة أو الوحدة"}
              </span>
              <div className="relative flex items-center w-full">
                <span className="material-symbols-outlined text-[20px] text-on-surface-muted absolute right-md pointer-events-none" aria-hidden="true">
                  {"search"}
                </span>
                {" "}
                <input type="text" placeholder="ابحث عن المنطقة أو رقم المحل..." className="w-full h-[44px] pr-3xl pl-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" defaultValue="محل B-14 · الدور الأرضي" />
              </div>
            </label>
            <div className="flex flex-col gap-xs">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"المناطق الأخيرة:"}
              </span>
              <div className="flex flex-wrap gap-xs">
                <button type="button" className="px-md py-xs rounded-full bg-primary-100 text-primary border border-primary font-body text-body-sm">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"محل B-14"}
                  </span>
                </button>
                {" "}
                <button type="button" className="px-md py-xs rounded-full bg-surface-raised text-on-surface border border-outline font-body text-body-sm hover:bg-sand">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"كافيه ليالي · G-03"}
                  </span>
                </button>
                {" "}
                <button type="button" className="px-md py-xs rounded-full bg-surface-raised text-on-surface border border-outline font-body text-body-sm hover:bg-sand">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"بوابة 2 · الدور الأرضي"}
                  </span>
                </button>
                {" "}
                <button type="button" className="px-md py-xs rounded-full bg-surface-raised text-on-surface border border-outline font-body text-body-sm hover:bg-sand">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"ردهة المطاعم F-02"}
                  </span>
                </button>
              </div>
            </div>
          </section>
          <section className="flex flex-col gap-sm">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"القسم المختص"}
            </span>
            <div id="dept-chips" className="flex flex-wrap gap-sm">
              <button type="button" data-active="true" className="dept-chip px-md py-sm rounded-full bg-primary-100 text-primary border border-primary transition-colors duration-state-change">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"تكييف"}
                </span>
              </button>
              {" "}
              <button type="button" data-active="false" className="dept-chip px-md py-sm rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"كهرباء"}
                </span>
              </button>
              {" "}
              <button type="button" data-active="false" className="dept-chip px-md py-sm rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"سلالم ومصاعد"}
                </span>
              </button>
              {" "}
              <button type="button" data-active="false" className="dept-chip px-md py-sm rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"سباكة"}
                </span>
              </button>
              {" "}
              <button type="button" data-active="false" className="dept-chip px-md py-sm rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"نظافة"}
                </span>
              </button>
              {" "}
              <button type="button" data-active="false" className="dept-chip px-md py-sm rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"مدني"}
                </span>
              </button>
              {" "}
              <button type="button" data-active="false" className="dept-chip px-md py-sm rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"مكافحة حشرات"}
                </span>
              </button>
            </div>
          </section>
          <section className="flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"درجة الأهمية"}
              </span>
              {" "}
              <span id="sla-hint" data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm tabular-nums">
                {"إصلاح خلال 2 س"}
              </span>
            </div>
            <div id="urgency-group" className="grid grid-cols-3 gap-sm">
              <button type="button" data-sla="إصلاح خلال 2 س" data-badge="bg-error-100 text-error" className="urgency-btn h-[44px] rounded-md bg-error-100 text-error border-2 border-error flex items-center justify-center transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">
                  {"عالية"}
                </span>
              </button>
              {" "}
              <button type="button" data-sla="إصلاح خلال 6 س" data-badge="bg-warning-100 text-warning" className="urgency-btn h-[44px] rounded-md bg-surface-raised text-on-surface border border-outline flex items-center justify-center hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">
                  {"متوسطة"}
                </span>
              </button>
              {" "}
              <button type="button" data-sla="إصلاح خلال 24 س" data-badge="bg-primary-100 text-primary" className="urgency-btn h-[44px] rounded-md bg-surface-raised text-on-surface border border-outline flex items-center justify-center hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">
                  {"منخفضة"}
                </span>
              </button>
            </div>
          </section>
        </main>
        <footer className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-lg py-md z-20">
          <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="w-full h-[48px] px-lg rounded-md bg-primary text-on-primary flex items-center justify-center gap-sm hover:bg-primary-500 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[20px]">
              {"send"}
            </span>
            {" "}
            <span data-design-text-token="label-md" className="font-label text-label-md">
              {"إرسال البلاغ"}
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
}
