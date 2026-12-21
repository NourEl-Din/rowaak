"use client";
// Generated from design/stitch/_22/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const feedback = document.getElementById('sos-feedback');\n      const dispatchBtn = document.getElementById('btn-dispatch-guard');\n      const callBtn = document.getElementById('btn-call-caller');\n      const chatBtn = document.getElementById('btn-open-chat');\n      const closeBtn = document.getElementById('btn-close-incident');\n      const closeForm = document.getElementById('close-incident-form');\n      const cancelCloseBtn = document.getElementById('cancel-close-btn');\n      const closeNotes = document.getElementById('close-notes');\n\n      function showFeedback(msg) {\n        if (!feedback) return;\n        feedback.textContent = msg;\n        feedback.hidden = false;\n      }\n\n      if (dispatchBtn) {\n        dispatchBtn.addEventListener('click', function () {\n          showFeedback('تم توجيه الحارس أحمد سالم (على بُعد 45 م) إلى محل B-14 · زارا');\n        });\n      }\n      if (callBtn) {\n        callBtn.addEventListener('click', function () {\n          showFeedback('جارٍ الاتصال بـ ياسمين طارق على 01094827110...');\n        });\n      }\n      if (chatBtn) {\n        chatBtn.addEventListener('click', function () {\n          showFeedback('تم فتح قناة المحادثة الفورية مع محل B-14 · زارا');\n        });\n      }\n      if (closeBtn && closeForm) {\n        closeBtn.addEventListener('click', function () {\n          closeForm.hidden = !closeForm.hidden;\n          if (!closeForm.hidden && closeNotes) closeNotes.focus();\n        });\n      }\n      if (cancelCloseBtn && closeForm) {\n        cancelCloseBtn.addEventListener('click', function () {\n          closeForm.hidden = true;\n        });\n      }\n      if (closeForm) {\n        closeForm.addEventListener('submit', function (e) {\n          e.preventDefault();\n          if (closeNotes && !closeNotes.value.trim()) {\n            closeNotes.focus();\n            return;\n          }\n          closeForm.hidden = true;\n          showFeedback('تم إغلاق نداء الطوارئ وتوثيق الملاحظات في سجل الحوادث');\n        });\n      }\n    })();\n  ";

export default function ControlRoom() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-dark-surface text-dark-on-surface font-body antialiased min-h-full">
      <div className="w-full min-h-screen flex">
        <ConsoleSidebar dark />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="bg-dark-surface-raised border-b border-dark-outline px-xl py-md flex flex-wrap items-center justify-between gap-lg">
            <div className="flex items-center gap-md">
              <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-dark-on-surface">
                {" غرفة التحكم · مول النخيل "}
              </h1>
              <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-dark-surface border border-dark-outline text-dark-on-surface">
                <span className="w-2 h-2 rounded-full bg-dark-success" aria-hidden="true"></span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md">
                  {"بث مباشر"}
                </span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-md">
              <div className="px-md py-sm rounded-lg bg-dark-surface border border-dark-outline flex items-center gap-sm">
                <span className="material-symbols-outlined text-[18px] text-dark-success">
                  {"shield_person"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-muted">
                  {"حراس في الخدمة"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-dark-on-surface" dir="ltr">
                  {"34/36"}
                </span>
              </div>
              <div className="px-md py-sm rounded-lg bg-error/25 border border-error/60 flex items-center gap-sm">
                <span className="material-symbols-outlined text-[18px] text-error-100">
                  {"warning"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface">
                  {"حوادث مفتوحة"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-error-100" dir="ltr">
                  {"2"}
                </span>
              </div>
              <div className="px-md py-sm rounded-lg bg-dark-surface border border-dark-outline flex items-center gap-sm">
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  {"badge"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-muted">
                  {"تصاريح نشطة الآن"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-secondary" dir="ltr">
                  {"7"}
                </span>
              </div>
              <div className="px-md py-sm rounded-lg bg-dark-surface border border-dark-outline flex items-center gap-xs text-dark-on-surface-muted">
                <span className="material-symbols-outlined text-[18px]">
                  {"schedule"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-dark-on-surface" dir="ltr">
                  {"21:16"}
                </span>
              </div>
            </div>
          </header>
          <main className="flex-1 p-xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <section aria-label="سجل التنبيهات المباشرة" className="lg:col-span-4 bg-dark-surface-raised border border-dark-outline rounded-xl p-lg space-y-md">
              <div className="flex items-center justify-between pb-sm border-b border-dark-outline">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-[20px] text-secondary">
                    {"notifications_active"}
                  </span>
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-dark-on-surface">
                    {" التنبيهات المباشرة "}
                  </h2>
                </div>
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums px-sm py-xs rounded-full bg-dark-surface text-secondary">
                  {" 4 "}
                </span>
              </div>
              <div className="space-y-md">
                <article className="p-md rounded-lg bg-error/15 border border-error/60 space-y-xs">
                  <div className="flex items-center justify-between gap-sm">
                    <span data-design-text-token="label-md" className="px-sm py-xs rounded-full bg-error text-surface-raised font-label text-label-md">
                      {" SOS عاجل "}
                    </span>
                    {" "}
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-dark-on-surface-muted" dir="ltr">
                      {" 21:14 "}
                    </span>
                  </div>
                  <div data-design-text-token="label-md" className="font-label text-label-md text-dark-on-surface">
                    {" نداء طوارئ من محل B-14 · زارا "}
                  </div>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-muted">
                    {" قيد المعالجة · ياسمين طارق "}
                  </p>
                </article>
                <article className="p-md rounded-lg bg-dark-surface border border-dark-warning/60 space-y-xs">
                  <div className="flex items-center justify-between gap-sm">
                    <span data-design-text-token="label-md" className="px-sm py-xs rounded-full bg-dark-warning/25 text-secondary font-label text-label-md">
                      {" تغطية أمنية "}
                    </span>
                    {" "}
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-dark-on-surface-muted" dir="ltr">
                      {" 21:01 "}
                    </span>
                  </div>
                  <div data-design-text-token="label-md" className="font-label text-label-md text-dark-on-surface">
                    {" نقطة بدون تغطية: بوابة 3 منذ 15 د "}
                  </div>
                  <div className="flex items-center justify-between pt-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-muted">
                      {"الدور الأرضي · شرق"}
                    </span>
                    {" "}
                    <button type="button" className="text-secondary font-label text-label-md hover:underline" data-design-text-token="label-md">
                      {" توجيه بديل "}
                    </button>
                  </div>
                </article>
                <article className="p-md rounded-lg bg-dark-surface border border-dark-error/50 space-y-xs">
                  <div className="flex items-center justify-between gap-sm">
                    <span data-design-text-token="label-md" className="px-sm py-xs rounded-full bg-error/20 text-dark-error font-label text-label-md">
                      {" تأخر SLA "}
                    </span>
                    {" "}
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-dark-on-surface-muted" dir="ltr">
                      {" 20:52 "}
                    </span>
                  </div>
                  <div data-design-text-token="label-md" className="font-label text-label-md text-dark-on-surface">
                    {" SLA متأخر: تسريب مياه B-14 "}
                  </div>
                  <div className="flex items-center justify-between pt-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-muted">
                      {"سباكة · تذكرة #TK-1042"}
                    </span>
                    {" "}
                    <button type="button" className="text-secondary font-label text-label-md hover:underline" data-design-text-token="label-md">
                      {" متابعة الفني "}
                    </button>
                  </div>
                </article>
                <article className="p-md rounded-lg bg-dark-surface border border-dark-outline space-y-xs">
                  <div className="flex items-center justify-between gap-sm">
                    <span data-design-text-token="label-md" className="px-sm py-xs rounded-full bg-error/20 text-dark-error font-label text-label-md">
                      {" بوابة التحميل "}
                    </span>
                    {" "}
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-dark-on-surface-muted" dir="ltr">
                      {" 20:30 "}
                    </span>
                  </div>
                  <div data-design-text-token="label-md" className="font-label text-label-md text-dark-on-surface">
                    {" محاولة دخول مرفوضة: رصيف 1 "}
                  </div>
                  <div className="flex items-center justify-between pt-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-muted">
                      {"تصريح #PR-2184 · موقوف مالياً"}
                    </span>
                    {" "}
                    <button type="button" className="text-secondary font-label text-label-md hover:underline" data-design-text-token="label-md">
                      {" عرض السجل "}
                    </button>
                  </div>
                </article>
              </div>
            </section>
            <section aria-label="المخطط التفاعلي ونداء الطوارئ" className="lg:col-span-8 space-y-lg">
              <div className="bg-dark-surface-raised border border-dark-outline rounded-xl p-lg space-y-md relative">
                <div className="flex flex-wrap items-center justify-between gap-md">
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined text-[20px] text-secondary">
                      {"map"}
                    </span>
                    <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-dark-on-surface">
                      {" المخطط الحي · الدور الأرضي "}
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-md">
                    <span className="inline-flex items-center gap-xs font-body text-body-sm text-dark-on-surface-muted" data-design-text-token="body-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-error" aria-hidden="true"></span>
                      {" نداء SOS نشط "}
                    </span>
                    {" "}
                    <span className="inline-flex items-center gap-xs font-body text-body-sm text-dark-on-surface-muted" data-design-text-token="body-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-dark-success" aria-hidden="true"></span>
                      {" حارس مناوب "}
                    </span>
                    {" "}
                    <span className="inline-flex items-center gap-xs font-body text-body-sm text-dark-on-surface-muted" data-design-text-token="body-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-secondary" aria-hidden="true"></span>
                      {" نقطة تحتاج تغطية "}
                    </span>
                  </div>
                </div>
                <div className="rounded-xl bg-dark-surface border border-dark-outline p-md overflow-hidden">
                  <svg viewBox="0 0 820 390" className="w-full h-auto" role="img" aria-label="مخطط الدور الأرضي لمول النخيل مع موقع نداء الطوارئ في محل B-14">
                    <rect x="20" y="24" width="780" height="342" rx="18" fill="#0F3B3C" stroke="#C9A24B" strokeWidth="2" strokeOpacity="0.55"></rect>
                    <rect x="190" y="138" width="440" height="114" rx="12" fill="#F3EBDA" fillOpacity="0.14" stroke="#E8DFCB" strokeWidth="1.5" strokeOpacity="0.45"></rect>
                    {" "}
                    <circle cx="410" cy="195" r="42" fill="#1F5C5D" stroke="#C9A24B" strokeWidth="1.5" strokeOpacity="0.7"></circle>
                    {" "}
                    <text x="410" y="200" textAnchor="middle" fill="#F3EBDA" fontSize="13" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      {"البهو الرئيسي"}
                    </text>
                    <rect x="44" y="44" width="210" height="84" rx="8" fill="#12292A" stroke="#588D81" strokeWidth="1.5"></rect>
                    {" "}
                    <text x="149" y="82" textAnchor="middle" fill="#EDE6D6" fontSize="14" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      {"منطقة أ · الأزياء الشرقية"}
                    </text>
                    {" "}
                    <text x="149" y="104" textAnchor="middle" fill="#9DB0AE" fontSize="12" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      {"بوابة 1 · بوابة 3"}
                    </text>
                    <rect x="566" y="44" width="210" height="84" rx="8" fill="#12292A" stroke="#C06C5E" strokeWidth="2"></rect>
                    {" "}
                    <text x="671" y="78" textAnchor="middle" fill="#EDE6D6" fontSize="14" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      {"محل B-14 · زارا"}
                    </text>
                    {" "}
                    <text x="671" y="100" textAnchor="middle" fill="#F6DDD7" fontSize="12" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      {"نداء طوارئ SOS · 21:14"}
                    </text>
                    <rect x="44" y="262" width="280" height="84" rx="8" fill="#12292A" stroke="#588D81" strokeWidth="1.5"></rect>
                    {" "}
                    <text x="184" y="300" textAnchor="middle" fill="#EDE6D6" fontSize="14" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      {"منطقة المطاعم والكافيهات (G-03)"}
                    </text>
                    {" "}
                    <text x="184" y="322" textAnchor="middle" fill="#9DB0AE" fontSize="12" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      {"تغطية طبيعية · 4 حراس"}
                    </text>
                    <rect x="496" y="262" width="280" height="84" rx="8" fill="#12292A" stroke="#C9A24B" strokeWidth="1.5" strokeOpacity="0.7"></rect>
                    {" "}
                    <text x="636" y="300" textAnchor="middle" fill="#EDE6D6" fontSize="14" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      {"بوابة التحميل · رصيف 1"}
                    </text>
                    {" "}
                    <text x="636" y="322" textAnchor="middle" fill="#F3EBDA" fontSize="12" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      {"محاولة دخول مرفوضة #PR-2184"}
                    </text>
                    <circle cx="236" cy="112" r="7" fill="#C9A24B"></circle>
                    {" "}
                    <text x="222" y="116" textAnchor="start" fill="#F3EBDA" fontSize="11" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      {"بوابة 3 (بدون تغطية)"}
                    </text>
                    <circle cx="315" cy="175" r="7" fill="#588D81" stroke="#FBF8F1" strokeWidth="2"></circle>
                    {" "}
                    <circle cx="520" cy="165" r="7" fill="#588D81" stroke="#FBF8F1" strokeWidth="2"></circle>
                    {" "}
                    <text x="520" y="150" textAnchor="middle" fill="#EDE6D6" fontSize="11" fontFamily="IBM Plex Sans Arabic, sans-serif">
                      {"حارس أحمد (45 م)"}
                    </text>
                    {" "}
                    <circle cx="240" cy="285" r="7" fill="#588D81" stroke="#FBF8F1" strokeWidth="2"></circle>
                    <circle cx="742" cy="86" r="14" fill="#A93522" className="sos-ring"></circle>
                    {" "}
                    <circle cx="742" cy="86" r="10" fill="#A93522" stroke="#FFFFFF" strokeWidth="2.5"></circle>
                    {" "}
                    <text x="742" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="IBM Plex Sans, sans-serif">
                      {"!"}
                    </text>
                  </svg>
                </div>
              </div>
              <article aria-label="نداء طوارئ SOS نشط" className="bg-dark-surface-raised border-2 border-error rounded-xl p-xl shadow-lg space-y-lg">
                <div className="flex flex-wrap items-start justify-between gap-md pb-md border-b border-dark-outline">
                  <div className="space-y-xs">
                    <div className="flex items-center gap-sm">
                      <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-error text-surface-raised font-label text-label-md" data-design-text-token="label-md">
                        <span className="material-symbols-outlined text-[16px]">
                          {"emergency"}
                        </span>
                        {" نداء طوارئ SOS "}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-dark-on-surface-muted" dir="ltr">
                        {" 21:14 "}
                      </span>
                    </div>
                    <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-dark-on-surface">
                      {" محل B-14 · زارا "}
                    </h3>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-muted">
                      {" الدور الأرضي · الرواق الغربي · أقرب حارس: أحمد سالم (45 م) "}
                    </p>
                  </div>
                  <div className="px-lg py-md rounded-lg bg-dark-surface border border-dark-outline space-y-xs">
                    <div data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-muted">
                      {"المتصل"}
                    </div>
                    <div data-design-text-token="label-md" className="font-label text-label-md text-dark-on-surface">
                      {"ياسمين طارق (مديرة المتجر)"}
                    </div>
                    <div data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-secondary" dir="ltr">
                      {" 01094827110 "}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-md">
                  <button type="button" id="btn-call-caller" className="h-[48px] px-lg rounded-lg bg-primary hover:bg-primary-500 text-on-primary font-label text-label-md inline-flex items-center gap-sm transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[20px]">
                      {"call"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md">
                      {"اتصال"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" id="btn-dispatch-guard" className="h-[48px] px-lg rounded-lg bg-secondary text-primary-700 hover:bg-sand font-label text-label-md inline-flex items-center gap-sm transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[20px]">
                      {"directions_run"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md">
                      {"إرسال أقرب حارس"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" id="btn-open-chat" className="h-[48px] px-lg rounded-lg bg-dark-surface border border-dark-outline text-dark-on-surface hover:bg-primary/40 font-label text-label-md inline-flex items-center gap-sm transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[20px]">
                      {"chat"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md">
                      {"فتح محادثة"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" id="btn-close-incident" className="h-[48px] px-lg rounded-lg bg-error/20 border border-error text-surface-raised hover:bg-error font-label text-label-md inline-flex items-center gap-sm mr-auto transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[20px]">
                      {"task_alt"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md">
                      {"إغلاق الحادث"}
                    </span>
                  </button>
                </div>
                <div id="sos-feedback" hidden className="px-md py-sm rounded-lg bg-dark-success/20 border border-dark-success text-dark-on-surface font-label text-label-md" data-design-text-token="label-md"></div>
                <form id="close-incident-form" hidden className="p-lg rounded-lg bg-dark-surface border border-dark-outline space-y-md">
                  <div className="flex items-center justify-between">
                    <label htmlFor="close-notes" data-design-text-token="label-md" className="font-label text-label-md text-dark-on-surface">
                      {" ملاحظات إغلاق الحادث "}
                      <span className="text-dark-error">
                        {"*"}
                      </span>
                    </label>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-dark-on-surface-muted">
                      {"حقل إلزامي لتوثيق الإجراء"}
                    </span>
                  </div>
                  <textarea id="close-notes" rows={2} required placeholder="اكتب ملخص ما تم من تدخل أمني وسبب إغلاق نداء الطوارئ..." className="w-full rounded-lg bg-dark-surface-raised border border-dark-outline text-dark-on-surface px-md py-sm font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary" />
                  <div className="flex items-center justify-end gap-sm">
                    <button type="button" id="cancel-close-btn" className="h-[40px] px-lg rounded-lg bg-dark-surface-raised border border-dark-outline text-dark-on-surface font-label text-label-md">
                      {" إلغاء "}
                    </button>
                    {" "}
                    <button type="submit" className="h-[40px] px-lg rounded-lg bg-dark-success text-surface-raised font-label text-label-md hover:bg-success transition-colors duration-state-change">
                      {" تأكيد إغلاق الحادث "}
                    </button>
                  </div>
                </form>
              </article>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
