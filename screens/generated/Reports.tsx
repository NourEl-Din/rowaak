"use client";
// Generated from design/stitch/_28/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const exportBtn = document.getElementById('export-pdf-btn');\n      const scheduleBtn = document.getElementById('schedule-btn');\n      const scheduleForm = document.getElementById('schedule-form');\n      const feedback = document.getElementById('report-feedback');\n\n      if (exportBtn && feedback) {\n        exportBtn.addEventListener('click', function () {\n          feedback.textContent = 'تم تجهيز تقرير الأداء الشهري · نوفمبر بصيغة PDF بنجاح';\n          feedback.hidden = false;\n        });\n      }\n      if (scheduleBtn && scheduleForm) {\n        scheduleBtn.addEventListener('click', function () {\n          scheduleForm.hidden = !scheduleForm.hidden;\n        });\n        scheduleForm.addEventListener('submit', function (e) {\n          e.preventDefault();\n          scheduleForm.hidden = true;\n          if (feedback) {\n            feedback.textContent = 'تم تفعيل جدولة إرسال التقرير الشهري تلقائياً';\n            feedback.hidden = false;\n          }\n        });\n      }\n    })();\n  ";

export default function Reports() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full min-h-screen flex">
        <ConsoleSidebar />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="bg-surface-raised border-b border-outline px-xl py-lg flex flex-wrap items-center justify-between gap-lg">
            <div>
              <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                {" تقرير الأداء الشهري · نوفمبر "}
              </h1>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {" ملخص مؤشرات التشغيل والصيانة والحضور والتحصيل · مول النخيل "}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-md">
              <button type="button" id="schedule-btn" className="h-[44px] px-lg rounded-lg bg-surface border border-outline text-on-surface hover:bg-sand font-label text-label-md inline-flex items-center gap-sm transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px] text-primary">
                  {"schedule_send"}
                </span>
                {" "}
                <span data-design-text-token="label-md">
                  {"جدولة إرسال"}
                </span>
              </button>
              {" "}
              <button type="button" id="export-pdf-btn" className="h-[44px] px-xl rounded-lg bg-primary text-on-primary hover:bg-primary-700 font-label text-label-md inline-flex items-center gap-sm transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]">
                  {"picture_as_pdf"}
                </span>
                {" "}
                <span data-design-text-token="label-md">
                  {"تصدير PDF"}
                </span>
              </button>
            </div>
          </header>
          <main className="flex-1 p-xl space-y-xl">
            <div id="report-feedback" hidden className="p-md rounded-lg bg-success-100 border border-success/40 text-success font-label text-label-md" data-design-text-token="label-md"></div>
            <form id="schedule-form" hidden className="bg-surface-raised border border-primary/40 rounded-xl p-lg flex flex-wrap items-end gap-md shadow-sm">
              <label className="flex-1 min-w-[200px] flex flex-col gap-xs">
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"تكرار الإرسال"}
                </span>
                <select className="h-[44px] px-md rounded-lg bg-surface border border-outline font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <option>
                    {"شهرياً (اليوم 1 من كل شهر)"}
                  </option>
                  <option>
                    {"أسبوعياً (كل أحد 09:00)"}
                  </option>
                </select>
              </label>
              {" "}
              <label className="flex-1 min-w-[220px] flex flex-col gap-xs">
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"المستلمون"}
                </span>
                {" "}
                <input type="text" className="h-[44px] px-md rounded-lg bg-surface border border-outline font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="مدير العمليات، المدير المالي" />
              </label>
              {" "}
              <button type="submit" className="h-[44px] px-xl rounded-lg bg-primary text-on-primary font-label text-label-md">
                {"حفظ الجدولة"}
              </button>
            </form>
            <section aria-label="المؤشرات الرئيسية" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-md">
              <article className="bg-surface-raised border border-outline rounded-xl p-lg space-y-xs shadow-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"التزام SLA"}
                </span>
                <div data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-success" dir="ltr">
                  {"93%"}
                </div>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-success">
                  {"+2% عن أكتوبر"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-xl p-lg space-y-xs shadow-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"متوسط زمن الإغلاق"}
                </span>
                <div className="flex items-baseline gap-xs">
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-primary" dir="ltr">
                    {"3.4"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-muted">
                    {"س"}
                  </span>
                </div>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"أسرع بـ 18 دقيقة"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-xl p-lg space-y-xs shadow-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"بلاغات"}
                </span>
                <div data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-on-surface" dir="ltr">
                  {"612"}
                </div>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"98% مغلقة"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-xl p-lg space-y-xs shadow-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"نسبة الحضور"}
                </span>
                <div data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-primary" dir="ltr">
                  {"96%"}
                </div>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-success">
                  {"أعلى من المستهدف"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-xl p-lg space-y-xs shadow-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"تحصيل"}
                </span>
                <div data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-secondary-700" dir="ltr">
                  {"87%"}
                </div>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"مستحقات نوفمبر"}
                </span>
              </article>
            </section>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
              <section className="bg-surface-raised border border-outline rounded-xl p-xl space-y-lg shadow-sm">
                <div className="flex items-center justify-between pb-sm border-b border-outline">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {" الالتزام بـ SLA حسب القسم "}
                  </h2>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"المستهدف 90%"}
                  </span>
                </div>
                <div className="space-y-md">
                  <div className="space-y-xs">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"تكييف"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-success" dir="ltr">
                        {"96%"}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-sand overflow-hidden">
                      <div className="h-full bg-success rounded-full" style={{ width: "96%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-xs">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"نظافة"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-success" dir="ltr">
                        {"95%"}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-sand overflow-hidden">
                      <div className="h-full bg-success rounded-full" style={{ width: "95%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-xs">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"كهرباء"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-primary" dir="ltr">
                        {"94%"}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-sand overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: "94%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-xs">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"مصاعد"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-primary" dir="ltr">
                        {"91%"}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-sand overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: "91%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-xs">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"سباكة"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-warning" dir="ltr">
                        {"89%"}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-sand overflow-hidden">
                      <div className="h-full bg-secondary rounded-full" style={{ width: "89%" }}></div>
                    </div>
                  </div>
                </div>
              </section>
              <section className="bg-surface-raised border border-outline rounded-xl p-xl space-y-lg shadow-sm">
                <div className="flex items-center justify-between pb-sm border-b border-outline">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {" البلاغات حسب المصدر "}
                  </h2>
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted" dir="ltr">
                    {"612"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-around gap-xl py-md">
                  <div className="relative w-44 h-44 shrink-0">
                    <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" role="img" aria-label="توزيع البلاغات حسب المصدر">
                      <circle cx="60" cy="60" r="46" fill="none" stroke="#F3EBDA" strokeWidth="18"></circle>
                      <circle cx="60" cy="60" r="46" fill="none" stroke="#0F3B3C" strokeWidth="18" strokeDasharray="127 289" strokeDashoffset="0"></circle>
                      <circle cx="60" cy="60" r="46" fill="none" stroke="#C9A24B" strokeWidth="18" strokeDasharray="90 289" strokeDashoffset="-127"></circle>
                      <circle cx="60" cy="60" r="46" fill="none" stroke="#246A5A" strokeWidth="18" strokeDasharray="72 289" strokeDashoffset="-217"></circle>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-on-surface" dir="ltr">
                        {"612"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"بلاغ"}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-md min-w-[190px]">
                    <div className="flex items-center justify-between gap-lg">
                      <div className="flex items-center gap-sm">
                        <span className="w-3 h-3 rounded-sm bg-primary shrink-0" aria-hidden="true"></span>
                        {" "}
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"QR عام"}
                        </span>
                      </div>
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                        {"268 (44%)"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-lg">
                      <div className="flex items-center gap-sm">
                        <span className="w-3 h-3 rounded-sm bg-secondary shrink-0" aria-hidden="true"></span>
                        {" "}
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"المستأجر"}
                        </span>
                      </div>
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                        {"190 (31%)"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-lg">
                      <div className="flex items-center gap-sm">
                        <span className="w-3 h-3 rounded-sm bg-success shrink-0" aria-hidden="true"></span>
                        {" "}
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"الجودة"}
                        </span>
                      </div>
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                        {"154 (25%)"}
                      </span>
                    </div>
                  </div>
                </div>
              </section>
              <section className="bg-surface-raised border border-outline rounded-xl p-xl space-y-lg shadow-sm">
                <div className="flex items-center justify-between pb-sm border-b border-outline">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {" أعلى 5 مناطق في الشكاوى "}
                  </h2>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"نوفمبر 2026"}
                  </span>
                </div>
                <div className="space-y-md">
                  <div className="space-y-xs">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"1. منطقة المطاعم · الدور الأول"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                        {"142"}
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-sand overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: "100%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-xs">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"2. دورة مياه الرجال · بوابة 2"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                        {"98"}
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-sand overflow-hidden">
                      <div className="h-full bg-primary-500 rounded-full" style={{ width: "69%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-xs">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"3. البهو الرئيسي · الدور الأرضي"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                        {"84"}
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-sand overflow-hidden">
                      <div className="h-full bg-primary-500 rounded-full" style={{ width: "59%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-xs">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"4. بوابة التحميل · رصيف 1"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                        {"63"}
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-sand overflow-hidden">
                      <div className="h-full bg-secondary rounded-full" style={{ width: "44%" }}></div>
                    </div>
                  </div>
                  <div className="space-y-xs">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"5. الرواق الغربي · B-14"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface" dir="ltr">
                        {"51"}
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-sand overflow-hidden">
                      <div className="h-full bg-secondary rounded-full" style={{ width: "36%" }}></div>
                    </div>
                  </div>
                </div>
              </section>
              <section className="bg-surface-raised border border-outline rounded-xl p-xl space-y-lg shadow-sm">
                <div className="flex items-center justify-between pb-sm border-b border-outline">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {" المخالفات: الصادرة مقابل المحصّلة "}
                  </h2>
                  <div className="flex items-center gap-md">
                    <span className="inline-flex items-center gap-xs font-body text-body-sm text-on-surface" data-design-text-token="body-sm">
                      <span className="w-2.5 h-2.5 rounded-sm bg-primary" aria-hidden="true"></span>
                      {"صادرة "}
                    </span>
                    {" "}
                    <span className="inline-flex items-center gap-xs font-body text-body-sm text-on-surface" data-design-text-token="body-sm">
                      <span className="w-2.5 h-2.5 rounded-sm bg-success" aria-hidden="true"></span>
                      {"محصّلة "}
                    </span>
                  </div>
                </div>
                <div className="h-44 flex items-end justify-around gap-md px-md pt-md border-b border-outline">
                  <div className="flex flex-col items-center gap-xs">
                    <div className="flex items-end gap-xs h-32">
                      <div className="w-6 bg-primary rounded-t-sm" style={{ height: "82%" }}></div>
                      <div className="w-6 bg-success rounded-t-sm" style={{ height: "64%" }}></div>
                    </div>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted pb-xs">
                      {"أسبوع 1"}
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-xs">
                    <div className="flex items-end gap-xs h-32">
                      <div className="w-6 bg-primary rounded-t-sm" style={{ height: "95%" }}></div>
                      <div className="w-6 bg-success rounded-t-sm" style={{ height: "70%" }}></div>
                    </div>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted pb-xs">
                      {"أسبوع 2"}
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-xs">
                    <div className="flex items-end gap-xs h-32">
                      <div className="w-6 bg-primary rounded-t-sm" style={{ height: "68%" }}></div>
                      <div className="w-6 bg-success rounded-t-sm" style={{ height: "55%" }}></div>
                    </div>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted pb-xs">
                      {"أسبوع 3"}
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-xs">
                    <div className="flex items-end gap-xs h-32">
                      <div className="w-6 bg-primary rounded-t-sm" style={{ height: "76%" }}></div>
                      <div className="w-6 bg-success rounded-t-sm" style={{ height: "48%" }}></div>
                    </div>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted pb-xs">
                      {"أسبوع 4"}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-md">
                  <div className="p-md rounded-lg bg-sand/70 border border-outline">
                    <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"إجمالي الصادرة (23 مخالفة)"}
                    </div>
                    <div data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-primary" dir="ltr">
                      {"61,000 ج.م"}
                    </div>
                  </div>
                  <div className="p-md rounded-lg bg-success-100/60 border border-success/30">
                    <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"إجمالي المحصّلة"}
                    </div>
                    <div data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-success" dir="ltr">
                      {"38,500 ج.م"}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
