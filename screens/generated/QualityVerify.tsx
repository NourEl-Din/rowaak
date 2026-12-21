"use client";
// Generated from design/stitch/tk_1042_5/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const sheet = document.getElementById('reject-sheet');\n      const openBtn = document.getElementById('btn-reject-open');\n      const closeBtn = document.getElementById('btn-reject-close');\n\n      openBtn.addEventListener('click', () => {\n        sheet.hidden = false;\n      });\n      closeBtn.addEventListener('click', () => {\n        sheet.hidden = true;\n      });\n    })();\n  ";

export default function QualityVerify() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col relative pb-[100px]">
        <header className="sticky top-0 z-20 bg-surface border-b border-outline px-lg py-md flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm min-w-0">
            <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="رجوع إلى جولة التفتيش" className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-md bg-surface-raised text-on-surface border border-outline shrink-0 hover:bg-sand transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[20px]">
                {"arrow_forward"}
              </span>
            </button>
            <div className="flex flex-col min-w-0">
              <h1 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"التحقق من الإصلاح "}
                <span className="font-numeric tabular-nums text-primary">
                  {"#TK-1042"}
                </span>
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"تسريب مياه في السقف · محل B-14"}
              </span>
            </div>
          </div>
          <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-sand text-on-surface font-body text-body-sm shrink-0">
            {"سباكة"}
          </span>
        </header>
        <main className="flex-1 px-lg pt-lg flex flex-col gap-lg">
          <section className="bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
            <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"مقارنة الصور (قبل / بعد)"}
            </h2>
            <div className="grid grid-cols-2 gap-md">
              <div className="flex flex-col gap-xs">
                <img src="/stitch/tk_1042_5/image_1.jpg" alt="صورة قبل الإصلاح #TK-1042" className="w-full h-40 object-cover rounded-md border border-outline" />
                {" "}
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-sm bg-sand text-on-surface font-body text-body-sm text-center">
                  {"قبل الإصلاح"}
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <img src="/stitch/tk_1042_5/image_2.jpg" alt="صورة بعد الإصلاح #TK-1042" className="w-full h-40 object-cover rounded-md border border-outline" />
                {" "}
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-sm bg-success-100 text-success font-body text-body-sm text-center">
                  {"بعد الإصلاح"}
                </span>
              </div>
            </div>
          </section>
          <section className="bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
            <div className="flex items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    {"engineering"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"أحمد السعيد"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"فني سباكة وتكييف"}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"الوقت المستغرق"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-primary tabular-nums">
                  {"45 دقيقة"}
                </span>
              </div>
            </div>
            <div className="p-md rounded-md bg-surface border border-outline">
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                {" ملاحظة الفني: تم استبدال الوصلة النحاسية التالفة واختبار الضغط لمدة 15 دقيقة دون أي تسريب. "}
              </p>
            </div>
          </section>
        </main>
        <footer className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-lg py-md z-20">
          <div className="grid grid-cols-2 gap-sm">
            <button id="btn-reject-open" type="button" className="h-[48px] px-md rounded-md bg-surface-raised text-error border border-error flex items-center justify-center gap-xs hover:bg-error-100 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[18px]">
                {"close"}
              </span>
              {" "}
              <span data-design-text-token="label-md" className="font-label text-label-md">
                {"رفض: لم يُصلح"}
              </span>
            </button>
            {" "}
            <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="h-[48px] px-md rounded-md bg-primary text-on-primary flex items-center justify-center gap-xs hover:bg-primary-500 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[18px]">
                {"verified"}
              </span>
              {" "}
              <span data-design-text-token="label-md" className="font-label text-label-md">
                {"اعتماد وإغلاق"}
              </span>
            </button>
          </div>
        </footer>
        <div id="reject-sheet" className="fixed inset-0 z-40 flex items-end justify-center bg-on-surface/40" hidden>
          <div className="w-full max-w-[390px] bg-surface-raised rounded-t-xl border-t border-outline p-xl shadow-[0_16px_40px_rgba(15,59,60,0.18)] flex flex-col gap-lg">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                {"رفض الإصلاح"}
              </h2>
              <button id="btn-reject-close" type="button" aria-label="إغلاق النافذة" className="w-9 h-9 rounded-md border border-outline flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[18px]">
                  {"close"}
                </span>
              </button>
            </div>
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"سبب الرفض "}
                <span className="text-error">
                  {"*"}
                </span>
              </span>
              {" "}
              <textarea rows={3} placeholder="اذكر سبب عدم اعتماد الإصلاح..." className="w-full p-md rounded-md bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" />
            </label>
            <div className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"صورة توضيحية "}
                <span className="text-error">
                  {"*"}
                </span>
              </span>
              {" "}
              <button type="button" className="h-24 rounded-md bg-sand border border-dashed border-outline text-primary flex flex-col items-center justify-center gap-xs hover:bg-sand-300">
                <span className="material-symbols-outlined text-[24px]">
                  {"add_a_photo"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"التقاط صورة الملاحظة"}
                </span>
              </button>
            </div>
            <button type="button" className="w-full h-[48px] rounded-md bg-error text-surface-raised flex items-center justify-center gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md">
                {"تأكيد الرفض وإعادة الإسناد"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
