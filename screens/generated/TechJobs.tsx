"use client";
// Generated from design/stitch/_13/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const tabButtons = document.querySelectorAll('.tab-btn');\n      const panels = {\n        'new': document.getElementById('panel-new'),\n        'in-progress': document.getElementById('panel-in-progress'),\n        'awaiting-verify': document.getElementById('panel-awaiting-verify')\n      };\n\n      tabButtons.forEach((btn) => {\n        btn.addEventListener('click', () => {\n          const target = btn.getAttribute('data-tab');\n          tabButtons.forEach((b) => {\n            const isActive = b === btn;\n            b.setAttribute('aria-pressed', isActive ? 'true' : 'false');\n            b.classList.toggle('bg-surface-raised', isActive);\n            b.classList.toggle('text-primary', isActive);\n            b.classList.toggle('border', isActive);\n            b.classList.toggle('border-outline', isActive);\n            b.classList.toggle('text-on-surface-muted', !isActive);\n          });\n          Object.keys(panels).forEach((key) => {\n            panels[key].hidden = key !== target;\n          });\n        });\n      });\n    })();\n  ";

export default function TechJobs() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col relative pb-[100px]">
        <div className="w-full bg-sand border-b border-outline px-lg py-sm flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm min-w-0">
            <span className="material-symbols-outlined text-[18px] text-warning shrink-0">
              {"sync_problem"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
              {"غير متصل · 2 تحديث بانتظار المزامنة"}
            </span>
          </div>
          <button type="button" className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-surface-raised border border-outline text-primary font-body text-body-sm shrink-0 hover:bg-sand-300 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[16px]">
              {"sync"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"مزامنة"}
            </span>
          </button>
        </div>
        <header className="px-lg pt-lg pb-md flex items-center justify-between gap-md">
          <div className="flex items-center gap-md">
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">
                {"engineering"}
              </span>
            </div>
            <div className="flex flex-col">
              <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                {"مهامي"}
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"أحمد السعيد · فني سباكة وتكييف"}
              </span>
            </div>
          </div>
          <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-primary-100 text-primary font-body text-body-sm shrink-0">
            {"مول النخيل"}
          </span>
        </header>
        <nav aria-label="حالة المهام" className="px-lg pb-md">
          <div className="grid grid-cols-3 gap-xs p-xs rounded-md bg-sand border border-outline">
            <button type="button" data-tab="new" aria-pressed="true" className="tab-btn py-sm px-xs rounded-sm bg-surface-raised text-primary border border-outline flex items-center justify-center gap-xs transition-colors duration-state-change">
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"جديدة (3)"}
              </span>
            </button>
            {" "}
            <button type="button" data-tab="in-progress" aria-pressed="false" className="tab-btn py-sm px-xs rounded-sm text-on-surface-muted flex items-center justify-center gap-xs hover:text-on-surface transition-colors duration-state-change">
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"قيد التنفيذ (2)"}
              </span>
            </button>
            {" "}
            <button type="button" data-tab="awaiting-verify" aria-pressed="false" className="tab-btn py-sm px-xs rounded-sm text-on-surface-muted flex items-center justify-center gap-xs hover:text-on-surface transition-colors duration-state-change">
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"بانتظار التحقق (4)"}
              </span>
            </button>
          </div>
        </nav>
        <main className="flex-1 px-lg flex flex-col gap-md">
          <section id="panel-new" className="tab-panel flex flex-col gap-md">
            <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="w-full bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
              <div className="flex items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-error shrink-0" aria-hidden="true"></span>
                  {" "}
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                    {"#TK-1042"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                    {"عاجل"}
                  </span>
                </div>
                <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-error-100 text-error">
                  <span className="material-symbols-outlined text-[15px]">
                    {"timer"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                    {"متأخر 15 د"}
                  </span>
                </span>
              </div>
              <div className="flex items-start gap-md">
                <div className="w-10 h-10 rounded-md bg-primary-100 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    {"water_drop"}
                  </span>
                </div>
                <div className="flex flex-col gap-xs min-w-0 flex-1">
                  <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"تسريب مياه في السقف — سباكة"}
                  </h2>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"محل B-14 · المنطقة الشرقية"}
                  </p>
                </div>
              </div>
              <div className="pt-sm border-t border-outline flex items-center justify-between gap-sm text-on-surface-muted">
                <div className="flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    {"directions_walk"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                    {"على بُعد 80 م · الدور الأرضي"}
                  </span>
                </div>
                <span className="text-primary inline-flex items-center gap-xs">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"التفاصيل"}
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[16px]">
                    {"arrow_back"}
                  </span>
                </span>
              </div>
            </article>
            <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="w-full bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
              <div className="flex items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-warning shrink-0" aria-hidden="true"></span>
                  {" "}
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                    {"#TK-1051"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                    {"عالي"}
                  </span>
                </div>
                <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-warning-100 text-warning">
                  <span className="material-symbols-outlined text-[15px]">
                    {"timer"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                    {"متبقي 25 د"}
                  </span>
                </span>
              </div>
              <div className="flex items-start gap-md">
                <div className="w-10 h-10 rounded-md bg-primary-100 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    {"ac_unit"}
                  </span>
                </div>
                <div className="flex flex-col gap-xs min-w-0 flex-1">
                  <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"ضعف تبريد وحدة التكييف — تكييف"}
                  </h2>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"ردهة المطاعم F-02 · جناح الشمال"}
                  </p>
                </div>
              </div>
              <div className="pt-sm border-t border-outline flex items-center justify-between gap-sm text-on-surface-muted">
                <div className="flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    {"directions_walk"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                    {"على بُعد 140 م · الدور الثاني"}
                  </span>
                </div>
                <span className="text-primary inline-flex items-center gap-xs">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"التفاصيل"}
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[16px]">
                    {"arrow_back"}
                  </span>
                </span>
              </div>
            </article>
            <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="w-full bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
              <div className="flex items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" aria-hidden="true"></span>
                  {" "}
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                    {"#TK-1054"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-primary-100 text-primary font-body text-body-sm">
                    {"عادي"}
                  </span>
                </div>
                <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-100 text-success">
                  <span className="material-symbols-outlined text-[15px]">
                    {"schedule"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                    {"متبقي 01:40"}
                  </span>
                </span>
              </div>
              <div className="flex items-start gap-md">
                <div className="w-10 h-10 rounded-md bg-primary-100 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    {"escalator"}
                  </span>
                </div>
                <div className="flex flex-col gap-xs min-w-0 flex-1">
                  <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"اهتزاز في السلم الكهربائي — سلالم"}
                  </h2>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"بوابة 1 · البهو الرئيسي"}
                  </p>
                </div>
              </div>
              <div className="pt-sm border-t border-outline flex items-center justify-between gap-sm text-on-surface-muted">
                <div className="flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    {"directions_walk"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                    {"على بُعد 45 م · البدروم B1"}
                  </span>
                </div>
                <span className="text-primary inline-flex items-center gap-xs">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"التفاصيل"}
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[16px]">
                    {"arrow_back"}
                  </span>
                </span>
              </div>
            </article>
          </section>
          <section id="panel-in-progress" className="tab-panel flex flex-col gap-md" hidden>
            <article className="w-full bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
              <div className="flex items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-warning shrink-0"></span>
                  {" "}
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                    {"#TK-1039"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                    {"عالي"}
                  </span>
                </div>
                <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-warning-100 text-warning">
                  <span className="material-symbols-outlined text-[15px]">
                    {"timer"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                    {"متبقي 18 د"}
                  </span>
                </span>
              </div>
              <div className="flex items-start gap-md">
                <div className="w-10 h-10 rounded-md bg-primary-100 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    {"bolt"}
                  </span>
                </div>
                <div className="flex flex-col gap-xs min-w-0 flex-1">
                  <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"فصل قاطع إنارة الممر — كهرباء"}
                  </h2>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"مواقف B2 · العمود C-12"}
                  </p>
                </div>
              </div>
              <div className="pt-sm border-t border-outline flex items-center justify-between gap-sm text-on-surface-muted">
                <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                  {"على بُعد 30 م · البدروم B2"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-sand text-warning font-body text-body-sm">
                  {"بانتظار المزامنة"}
                </span>
              </div>
            </article>
            <article className="w-full bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
              <div className="flex items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0"></span>
                  {" "}
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                    {"#TK-1035"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-primary-100 text-primary font-body text-body-sm">
                    {"عادي"}
                  </span>
                </div>
                <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-success-100 text-success">
                  <span className="material-symbols-outlined text-[15px]">
                    {"schedule"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"في الوقت"}
                  </span>
                </span>
              </div>
              <div className="flex items-start gap-md">
                <div className="w-10 h-10 rounded-md bg-primary-100 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    {"ac_unit"}
                  </span>
                </div>
                <div className="flex flex-col gap-xs min-w-0 flex-1">
                  <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"صيانة فلتر التكييف — تكييف"}
                  </h2>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"كافيه ليالي G-03 · الدور الأرضي"}
                  </p>
                </div>
              </div>
              <div className="pt-sm border-t border-outline flex items-center justify-between gap-sm text-on-surface-muted">
                <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                  {"على بُعد 110 م · الدور الأرضي"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-primary">
                  {"متابعة"}
                </span>
              </div>
            </article>
          </section>
          <section id="panel-awaiting-verify" className="tab-panel flex flex-col gap-md" hidden>
            <article className="w-full bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                  {"#TK-1028"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                  {"بانتظار مراجعة المشرف"}
                </span>
              </div>
              <p data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"استبدال صمام مياه — محل A-08 · الدور الأرضي"}
              </p>
            </article>
            <article className="w-full bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                  {"#TK-1024"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                  {"بانتظار مراجعة المشرف"}
                </span>
              </div>
              <p data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"إصلاح لوحة إنارة واجهة — محل C-19 · الدور الأول"}
              </p>
            </article>
            <article className="w-full bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                  {"#TK-1021"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                  {"بانتظار مراجعة المشرف"}
                </span>
              </div>
              <p data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"ضبط حساس السلم الغربي — بوابة 3 · الدور الأول"}
              </p>
            </article>
            <article className="w-full bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                  {"#TK-1017"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                  {"بانتظار مراجعة المشرف"}
                </span>
              </div>
              <p data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"فحص ضغط التبريد — غرفة التبريد B1"}
              </p>
            </article>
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
        <nav aria-label="التنقل السفلي" className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-md py-sm z-20">
          <div className="grid grid-cols-4 gap-xs">
            <button type="button" className="flex flex-col items-center justify-center gap-xs py-xs text-primary">
              <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                {"assignment"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"مهامي"}
              </span>
            </button>
            {" "}
            <button type="button" className="flex flex-col items-center justify-center gap-xs py-xs text-on-surface-muted">
              <span className="material-symbols-outlined text-[22px]">
                {"calendar_today"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"الوقائية"}
              </span>
            </button>
            {" "}
            <button type="button" className="flex flex-col items-center justify-center gap-xs py-xs text-on-surface-muted">
              <span className="material-symbols-outlined text-[22px]">
                {"inventory_2"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"القطع"}
              </span>
            </button>
            {" "}
            <button type="button" className="flex flex-col items-center justify-center gap-xs py-xs text-on-surface-muted">
              <span className="material-symbols-outlined text-[22px]">
                {"person"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"حسابي"}
              </span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
