"use client";
// Generated from design/stitch/1/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const toggleManualBtn = document.getElementById('toggle-manual-btn');\n      const manualForm = document.getElementById('manual-form');\n      if (toggleManualBtn && manualForm) {\n        toggleManualBtn.addEventListener('click', function () {\n          manualForm.hidden = !manualForm.hidden;\n        });\n      }\n\n      const syncBtn = document.getElementById('sync-btn');\n      const syncStatus = document.getElementById('sync-status-text');\n      if (syncBtn && syncStatus) {\n        syncBtn.addEventListener('click', function () {\n          syncStatus.textContent = 'متصل · تم تحديث التصاريح الآن';\n        });\n      }\n\n      const chips = document.querySelectorAll('.filter-chip');\n      const rows = document.querySelectorAll('.log-row');\n      chips.forEach(function (chip) {\n        chip.addEventListener('click', function () {\n          const filter = chip.getAttribute('data-filter');\n          chips.forEach(function (c) {\n            c.classList.remove('bg-primary', 'text-on-primary');\n            c.classList.add('bg-surface-raised', 'border', 'border-outline', 'text-on-surface');\n          });\n          chip.classList.add('bg-primary', 'text-on-primary');\n          chip.classList.remove('bg-surface-raised', 'border', 'border-outline', 'text-on-surface');\n\n          rows.forEach(function (row) {\n            const type = row.getAttribute('data-type');\n            row.hidden = filter !== 'all' && type !== filter;\n          });\n        });\n      });\n    })();\n  ";

export default function Gate() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full flex flex-col bg-surface">
        <header className="bg-primary text-on-primary px-lg pt-lg pb-lg">
          <div className="flex items-center justify-between mb-sm">
            <div className="flex items-center gap-sm">
              <span className="w-8 h-8 rounded-md bg-primary-700 border border-secondary/40 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[18px]">
                  {"local_shipping"}
                </span>
              </span>
              {" "}
              <span data-design-text-token="label-md" className="font-label text-label-md text-secondary">
                {"رِواق · أمن البوابة"}
              </span>
            </div>
            <span className="px-sm py-xs rounded-full bg-primary-700 border border-outline/20 font-label text-label-md text-on-primary" data-design-text-token="label-md">
              {" مول النخيل "}
            </span>
          </div>
          <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-primary">
            {" بوابة التحميل · رصيف 1 · وردية مسائية "}
          </h1>
        </header>
        <div className="bg-sand border-b border-outline px-lg py-sm flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" aria-hidden="true"></span>
            {" "}
            <span id="sync-status-text" data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface truncate">
              {" متصل · آخر تحديث للتصاريح منذ 4 د "}
            </span>
          </div>
          <button type="button" id="sync-btn" aria-label="تحديث التصاريح" className="shrink-0 inline-flex items-center gap-xs px-sm py-xs rounded-md bg-surface-raised border border-outline text-primary font-label text-label-md transition-colors duration-state-change hover:bg-primary-100">
            <span id="sync-icon" className="material-symbols-outlined text-[16px]">
              {"sync"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"تحديث"}
            </span>
          </button>
        </div>
        <main className="flex-1 px-lg py-lg space-y-xl">
          <section aria-label="مسح التصريح">
            <button type="button" id="scan-qr-btn" className="w-full rounded-xl bg-primary hover:bg-primary-700 text-on-primary p-xl flex flex-col items-center text-center gap-md shadow-sm transition-colors duration-state-change border border-primary-700">
              <span className="w-20 h-20 rounded-xl bg-primary-700 border-2 border-secondary flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[44px]">
                  {"qr_code_scanner"}
                </span>
              </span>
              <div className="space-y-xs">
                <div data-design-text-token="headline-md" className="font-headline text-headline-md text-on-primary">
                  {" مسح رمز QR للتصريح "}
                </div>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-primary/85">
                  {" يعمل المسح فوراً حتى عند ضعف الشبكة في الرصيف "}
                </p>
              </div>
            </button>
            <div className="mt-md">
              <button type="button" id="toggle-manual-btn" className="w-full h-[44px] rounded-lg bg-surface-raised border border-outline text-primary font-label text-label-md inline-flex items-center justify-center gap-sm hover:bg-sand transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]">
                  {"keyboard"}
                </span>
                {" "}
                <span data-design-text-token="label-md">
                  {"إدخال رقم التصريح يدوياً"}
                </span>
              </button>
              <form id="manual-form" className="mt-sm flex gap-sm" hidden>
                <input type="text" id="manual-permit-input" placeholder="مثال: PR-2207" dir="ltr" className="flex-1 h-[44px] px-md rounded-lg bg-surface-raised border border-outline text-on-surface font-numeric text-numeric-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
                {" "}
                <button type="submit" className="h-[44px] px-lg rounded-lg bg-primary text-on-primary font-label text-label-md hover:bg-primary-700 transition-colors duration-state-change">
                  {" تحقق "}
                </button>
              </form>
            </div>
          </section>
          <section aria-label="سجل اليوم" className="space-y-md">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                {" سجل اليوم "}
              </h2>
              <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted">
                {" 18 حركة "}
              </span>
            </div>
            <div className="flex items-center gap-sm overflow-x-auto pb-xs" role="tablist" aria-label="تصفية السجل">
              <button type="button" data-filter="all" className="filter-chip px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-md shrink-0">
                {" الكل "}
              </button>
              {" "}
              <button type="button" data-filter="in" className="filter-chip px-md py-xs rounded-full bg-surface-raised border border-outline text-on-surface font-label text-label-md shrink-0">
                {" دخول "}
              </button>
              {" "}
              <button type="button" data-filter="out" className="filter-chip px-md py-xs rounded-full bg-surface-raised border border-outline text-on-surface font-label text-label-md shrink-0">
                {" خروج "}
              </button>
              {" "}
              <button type="button" data-filter="denied" className="filter-chip px-md py-xs rounded-full bg-surface-raised border border-outline text-on-surface font-label text-label-md shrink-0">
                {" مرفوض "}
              </button>
            </div>
            <div id="gate-log-list" className="space-y-sm">
              <article data-type="in" className="log-row bg-surface-raised border border-outline rounded-lg p-md space-y-sm">
                <div className="flex items-center justify-between gap-sm">
                  <div className="flex items-center gap-sm">
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-primary" dir="ltr">
                      {" #PR-2207 "}
                    </span>
                    {" "}
                    <span className="px-sm py-xs rounded-full bg-success-100 text-success font-label text-label-md" data-design-text-token="label-md">
                      {" دخول "}
                    </span>
                  </div>
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted" dir="ltr">
                    {" 19:42 "}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <div>
                    <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {" كافيه ليالي · G-03 "}
                    </div>
                    <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {" دخول بضائع · محمود عبد الرحمن "}
                    </div>
                  </div>
                  <span className="px-sm py-xs rounded-sm bg-sand border border-outline font-body text-body-sm text-on-surface shrink-0" data-design-text-token="body-sm">
                    {" ق ص ع 4821 "}
                  </span>
                </div>
              </article>
              <article data-type="out" className="log-row bg-surface-raised border border-outline rounded-lg p-md space-y-sm">
                <div className="flex items-center justify-between gap-sm">
                  <div className="flex items-center gap-sm">
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-primary" dir="ltr">
                      {" #PR-2198 "}
                    </span>
                    {" "}
                    <span className="px-sm py-xs rounded-full bg-info-100 text-info font-label text-label-md" data-design-text-token="label-md">
                      {" خروج "}
                    </span>
                  </div>
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted" dir="ltr">
                    {" 19:15 "}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <div>
                    <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {" متجر النخيل للأزياء · F-12 "}
                    </div>
                    <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {" صيانة وتجهيز · طارق حسن "}
                    </div>
                  </div>
                  <span className="px-sm py-xs rounded-sm bg-sand border border-outline font-body text-body-sm text-on-surface shrink-0" data-design-text-token="body-sm">
                    {" س ب ن 7310 "}
                  </span>
                </div>
              </article>
              <article data-type="denied" className="log-row bg-surface-raised border border-error/40 rounded-lg p-md space-y-sm">
                <div className="flex items-center justify-between gap-sm">
                  <div className="flex items-center gap-sm">
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-error" dir="ltr">
                      {" #PR-2184 "}
                    </span>
                    {" "}
                    <span className="px-sm py-xs rounded-full bg-error-100 text-error font-label text-label-md" data-design-text-token="label-md">
                      {" مرفوض "}
                    </span>
                  </div>
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted" dir="ltr">
                    {" 18:30 "}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <div>
                    <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {" مطعم الشام · FC-04 "}
                    </div>
                    <div data-design-text-token="body-sm" className="font-body text-body-sm text-error">
                      {" التصريح موقوف مالياً "}
                    </div>
                  </div>
                  <span className="px-sm py-xs rounded-sm bg-sand border border-outline font-body text-body-sm text-on-surface shrink-0" data-design-text-token="body-sm">
                    {" أ ب ج 1194 "}
                  </span>
                </div>
              </article>
              <article data-type="out" className="log-row bg-surface-raised border border-outline rounded-lg p-md space-y-sm">
                <div className="flex items-center justify-between gap-sm">
                  <div className="flex items-center gap-sm">
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-primary" dir="ltr">
                      {" #PR-2179 "}
                    </span>
                    {" "}
                    <span className="px-sm py-xs rounded-full bg-info-100 text-info font-label text-label-md" data-design-text-token="label-md">
                      {" خروج "}
                    </span>
                  </div>
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted" dir="ltr">
                    {" 17:50 "}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-sm">
                  <div>
                    <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {" صيدلية الشفاء · G-18 "}
                    </div>
                    <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {" دخول بضائع · كريم عادل "}
                    </div>
                  </div>
                  <span className="px-sm py-xs rounded-sm bg-sand border border-outline font-body text-body-sm text-on-surface shrink-0" data-design-text-token="body-sm">
                    {" د هـ و 5502 "}
                  </span>
                </div>
              </article>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
