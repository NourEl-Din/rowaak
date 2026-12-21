"use client";
// Generated from design/stitch/tk_1042_4/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const btnSuspend = document.getElementById('btn-toggle-suspend');\n      const btnTransfer = document.getElementById('btn-toggle-transfer');\n      const panelSuspend = document.getElementById('panel-suspend');\n      const panelTransfer = document.getElementById('panel-transfer');\n\n      btnSuspend.addEventListener('click', () => {\n        const willShow = panelSuspend.hidden;\n        panelSuspend.hidden = !willShow;\n        panelTransfer.hidden = true;\n      });\n\n      btnTransfer.addEventListener('click', () => {\n        const willShow = panelTransfer.hidden;\n        panelTransfer.hidden = !willShow;\n        panelSuspend.hidden = true;\n      });\n    })();\n  ";

export default function TechJobComplete() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col relative pb-[148px]">
        <header className="sticky top-0 z-20 bg-surface border-b border-outline px-lg py-md flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm min-w-0">
            <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="رجوع إلى تفاصيل المهمة" className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-md bg-surface-raised text-on-surface border border-outline shrink-0 hover:bg-sand transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[20px]">
                {"arrow_forward"}
              </span>
            </button>
            <div className="flex flex-col min-w-0">
              <h1 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"إنهاء المهمة "}
                <span className="font-numeric tabular-nums text-primary">
                  {"#TK-1042"}
                </span>
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"تسريب مياه في السقف · محل B-14"}
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-error-100 text-error shrink-0">
            <span className="material-symbols-outlined text-[15px]">
              {"timer"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
              {"متأخر 15 د"}
            </span>
          </span>
        </header>
        <main className="flex-1 px-lg pt-lg flex flex-col gap-lg">
          <section className="bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {" صور بعد الإصلاح "}
                <span className="text-error">
                  {"*"}
                </span>
              </h2>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-success">
                {"تم رفع 2 صور"}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-sm">
              <div className="relative rounded-md overflow-hidden border border-outline">
                <img src="/stitch/tk_1042_4/image_1.jpg" alt="صورة بعد الإصلاح 1 — استبدال الوصلة النحاسية" className="w-full h-24 object-cover" />
                {" "}
                <button type="button" aria-label="حذف الصورة الأولى" className="absolute top-xs left-xs w-6 h-6 rounded-full bg-surface-raised text-on-surface border border-outline flex items-center justify-center">
                  <span className="material-symbols-outlined text-[14px]">
                    {"close"}
                  </span>
                </button>
              </div>
              <div className="relative rounded-md overflow-hidden border border-outline">
                <img src="/stitch/tk_1042_4/image_2.jpg" alt="صورة بعد الإصلاح 2 — إغلاق لوحة السقف" className="w-full h-24 object-cover" />
                {" "}
                <button type="button" aria-label="حذف الصورة الثانية" className="absolute top-xs left-xs w-6 h-6 rounded-full bg-surface-raised text-on-surface border border-outline flex items-center justify-center">
                  <span className="material-symbols-outlined text-[14px]">
                    {"close"}
                  </span>
                </button>
              </div>
              <button type="button" className="h-24 rounded-md bg-surface border border-dashed border-outline text-primary flex flex-col items-center justify-center gap-xs hover:bg-sand transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[22px]">
                  {"add_a_photo"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"إضافة"}
                </span>
              </button>
            </div>
          </section>
          <section className="bg-error-100/60 border border-error/30 rounded-lg p-lg flex flex-col gap-sm">
            <div className="flex items-center gap-xs text-error">
              <span className="material-symbols-outlined text-[18px]">
                {"warning"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"تجاوز وقت الاستجابة المحدد (15 دقيقة)"}
              </span>
            </div>
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {" سبب التأخير "}
                <span className="text-error">
                  {"*"}
                </span>
              </span>
              <select className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface border border-outline font-body text-body-md focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" defaultValue="parts">
                <option value="">
                  {"اختر سبب التأخير..."}
                </option>
                <option value="parts">
                  {"انتظار توفر قطعة غيار من المخزن"}
                </option>
                <option value="access">
                  {"صعوبة الوصول لمصدر التسريب في السقف"}
                </option>
                <option value="tenant">
                  {"تداخل مع ساعات الذروة داخل المحل"}
                </option>
                <option value="valve">
                  {"تأخر إغلاق المحبس الرئيسي للمنطقة"}
                </option>
              </select>
            </label>
          </section>
          <section className="bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"ملاحظات الإصلاح"}
              </span>
              {" "}
              <textarea rows={3} placeholder="اكتب ملخصاً للإصلاح الذي تم..." className="w-full p-md rounded-md bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" defaultValue={"تم استبدال الوصلة النحاسية التالفة واختبار الضغط لمدة 15 دقيقة دون أي تسريب."} />
            </label>
          </section>
          <section className="flex flex-col gap-sm">
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
              {"إجراءات بديلة"}
            </span>
            <div className="grid grid-cols-2 gap-sm">
              <button id="btn-toggle-suspend" type="button" className="h-[44px] px-md rounded-md bg-surface-raised text-warning border border-outline flex items-center justify-center gap-xs hover:bg-sand transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]">
                  {"pause_circle"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"تعليق المهمة"}
                </span>
              </button>
              {" "}
              <button id="btn-toggle-transfer" type="button" className="h-[44px] px-md rounded-md bg-surface-raised text-primary border border-outline flex items-center justify-center gap-xs hover:bg-sand transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]">
                  {"swap_horiz"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"تحويل لقسم آخر"}
                </span>
              </button>
            </div>
            <div id="panel-suspend" className="bg-sand border border-outline rounded-lg p-lg flex flex-col gap-md" hidden>
              <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"تفاصيل تعليق المهمة"}
              </h3>
              <label className="flex flex-col gap-xs">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                  {"سبب التعليق "}
                  <span className="text-error">
                    {"*"}
                  </span>
                </span>
                {" "}
                <input type="text" placeholder="مثال: بانتظار توريد محبس خاص..." className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-sm focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" />
              </label>
              {" "}
              <label className="flex flex-col gap-xs">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                  {"تاريخ الاستئناف المتوقع "}
                  <span className="text-error">
                    {"*"}
                  </span>
                </span>
                {" "}
                <input type="date" dir="ltr" className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface border border-outline font-numeric text-body-sm text-right focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" defaultValue="2026-12-18" />
              </label>
            </div>
            <div id="panel-transfer" className="bg-sand border border-outline rounded-lg p-lg flex flex-col gap-md" hidden>
              <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"تحويل لقسم آخر"}
              </h3>
              <label className="flex flex-col gap-xs">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                  {"القسم المختص"}
                </span>
                <select className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface border border-outline font-body text-body-sm focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary">
                  <option value="electrical">
                    {"قسم الكهرباء"}
                  </option>
                  <option value="ac">
                    {"قسم التكييف"}
                  </option>
                  <option value="civil">
                    {"الأعمال المدنية والجبس"}
                  </option>
                  <option value="escalators">
                    {"المصاعد والسلالم"}
                  </option>
                </select>
              </label>
              {" "}
              <label className="flex flex-col gap-xs">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                  {"سبب التحويل "}
                  <span className="text-error">
                    {"*"}
                  </span>
                </span>
                {" "}
                <input type="text" placeholder="اكتب سبب التحويل للقسم..." className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-sm focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" />
              </label>
            </div>
          </section>
        </main>
        <div className="fixed bottom-[84px] left-lg z-30 flex flex-col items-start gap-sm">
          <button type="button" aria-label="خدمة العملاء" className="h-[44px] px-md rounded-full bg-surface-raised text-primary border border-outline shadow-[0_16px_40px_rgba(15,59,60,0.18)] flex items-center gap-xs hover:bg-sand transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[18px]">
              {"support_agent"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"خدمة العملاء"}
            </span>
          </button>
          {" "}
          <button type="button" aria-label="نداء طوارئ SOS" className="h-[44px] px-md rounded-full bg-error text-surface-raised shadow-[0_16px_40px_rgba(15,59,60,0.18)] flex items-center gap-xs hover:opacity-90 transition-opacity duration-state-change">
            <span className="material-symbols-outlined text-[18px]">
              {"emergency"}
            </span>
            {" "}
            <span data-design-text-token="label-md" className="font-label text-label-md">
              {"SOS طوارئ"}
            </span>
          </button>
        </div>
        <footer className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-lg py-md z-20">
          <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="w-full h-[48px] px-lg rounded-md bg-primary text-on-primary font-label text-label-md flex items-center justify-center gap-sm hover:bg-primary-500 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[20px]">
              {"task_alt"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"إرسال للتحقق"}
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
}
