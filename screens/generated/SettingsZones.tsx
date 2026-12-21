"use client";
// Generated from design/stitch/qr/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const rows = document.querySelectorAll('.zone-row');\n      const arEl = document.getElementById('sticker-ar');\n      const enEl = document.getElementById('sticker-en');\n      rows.forEach(function (row) {\n        row.addEventListener('click', function (e) {\n          if (e.target.tagName === 'INPUT') return;\n          rows.forEach(function (r) {\n            r.classList.remove('bg-primary-100/60', 'border-primary');\n            r.classList.add('bg-surface', 'border-outline');\n          });\n          row.classList.add('bg-primary-100/60', 'border-primary');\n          row.classList.remove('bg-surface', 'border-outline');\n          if (arEl) arEl.textContent = row.getAttribute('data-ar');\n          if (enEl) enEl.textContent = row.getAttribute('data-en');\n        });\n      });\n\n      const printBtn = document.getElementById('print-stickers-btn');\n      const printFeedback = document.getElementById('print-feedback');\n      if (printBtn && printFeedback) {\n        printBtn.addEventListener('click', function () {\n          printFeedback.hidden = false;\n        });\n      }\n    })();\n  ";

export default function SettingsZones() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full min-h-screen flex">
        <ConsoleSidebar />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="bg-surface-raised border-b border-outline px-xl pt-lg pb-0 space-y-md">
            <div className="flex flex-wrap items-center justify-between gap-md">
              <div>
                <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                  {" الإعدادات · المناطق وأكواد QR "}
                </h1>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {" هيكل الطوابق والمناطق وطباعة ملصقات QR للبلاغات السريعة "}
                </p>
              </div>
              <button type="button" id="print-stickers-btn" className="h-[44px] px-xl rounded-lg bg-primary text-on-primary hover:bg-primary-700 font-label text-label-md inline-flex items-center gap-sm transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]">
                  {"print"}
                </span>
                {" "}
                <span data-design-text-token="label-md">
                  {"طباعة ملصقات QR"}
                </span>
              </button>
            </div>
            <nav aria-label="أقسام الإعدادات" className="flex items-center gap-md overflow-x-auto">
              <Link href="/console/settings/sla" className="px-md py-md border-b-2 border-transparent text-on-surface-muted hover:text-on-surface font-body text-body-md shrink-0">
                {" قواعد SLA "}
              </Link>
              {" "}
              <Link href="/console/settings/zones" aria-current="page" className="px-md py-md border-b-2 border-primary text-primary font-label text-label-md shrink-0">
                {" المناطق وأكواد QR "}
              </Link>
              {" "}
              <Link href="/console/settings/roles" className="px-md py-md border-b-2 border-transparent text-on-surface-muted hover:text-on-surface font-body text-body-md shrink-0">
                {" الأدوار والصلاحيات "}
              </Link>
              {" "}
              <a href="#departments" className="px-md py-md border-b-2 border-transparent text-on-surface-muted hover:text-on-surface font-body text-body-md shrink-0">
                {" الأقسام "}
              </a>
              {" "}
              <a href="#shifts" className="px-md py-md border-b-2 border-transparent text-on-surface-muted hover:text-on-surface font-body text-body-md shrink-0">
                {" الورديات "}
              </a>
            </nav>
          </header>
          <main className="flex-1 p-xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <section aria-label="شجرة الطوابق والمناطق" className="lg:col-span-7 bg-surface-raised border border-outline rounded-xl p-lg space-y-lg shadow-sm">
              <div className="flex items-center justify-between pb-sm border-b border-outline">
                <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                  {" شجرة الطوابق والمناطق "}
                </h2>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"اختر صفاً لمعاينة الملصق"}
                </span>
              </div>
              <div className="space-y-sm">
                <div className="flex items-center gap-sm px-sm py-xs rounded-md bg-sand">
                  <span className="material-symbols-outlined text-[20px] text-primary">
                    {"layers"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md" className="font-label text-label-md text-primary">
                    {"الدور الأرضي (G)"}
                  </span>
                </div>
                <div className="pr-lg space-y-sm">
                  <div data-ar="دورة مياه الرجال · بوابة 2 · الدور الأرضي" data-en="Men's Restroom · Gate 2 · Ground Floor" className="zone-row cursor-pointer p-md rounded-lg bg-primary-100/60 border border-primary flex items-center justify-between gap-md">
                    <div className="flex items-center gap-md min-w-0">
                      <input type="checkbox" aria-label="تحديد دورة مياه الرجال" className="rounded border-outline text-primary focus:ring-primary" defaultChecked />
                      <div className="min-w-0">
                        <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">
                          {" دورة مياه الرجال · بوابة 2 · الدور الأرضي "}
                        </div>
                        <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"QR-G-WC2"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-sm shrink-0">
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-info-100 text-info font-body text-body-sm">
                        {"دورة مياه"}
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[22px] text-primary">
                        {"qr_code_2"}
                      </span>
                    </div>
                  </div>
                  <div data-ar="كافيه ليالي · G-03" data-en="Layali Cafe · Unit G-03" className="zone-row cursor-pointer p-md rounded-lg bg-surface border border-outline hover:bg-sand/50 flex items-center justify-between gap-md">
                    <div className="flex items-center gap-md min-w-0">
                      <input type="checkbox" aria-label="تحديد كافيه ليالي" className="rounded border-outline text-primary focus:ring-primary" defaultChecked />
                      <div className="min-w-0">
                        <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">
                          {" كافيه ليالي · G-03 "}
                        </div>
                        <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"QR-G-03"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-sm shrink-0">
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-primary-100 text-primary font-body text-body-sm">
                        {"وحدة"}
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[22px] text-primary">
                        {"qr_code_2"}
                      </span>
                    </div>
                  </div>
                  <div data-ar="بوابة التحميل · رصيف 1" data-en="Loading Dock · Bay 1" className="zone-row cursor-pointer p-md rounded-lg bg-surface border border-outline hover:bg-sand/50 flex items-center justify-between gap-md">
                    <div className="flex items-center gap-md min-w-0">
                      <input type="checkbox" aria-label="تحديد بوابة التحميل" className="rounded border-outline text-primary focus:ring-primary" />
                      <div className="min-w-0">
                        <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">
                          {" بوابة التحميل · رصيف 1 "}
                        </div>
                        <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"QR-G-DOCK1"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-sm shrink-0">
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                        {"بوابة"}
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[22px] text-primary">
                        {"qr_code_2"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-sm">
                <div className="flex items-center gap-sm px-sm py-xs rounded-md bg-sand">
                  <span className="material-symbols-outlined text-[20px] text-primary">
                    {"layers"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md" className="font-label text-label-md text-primary">
                    {"الدور الأول (F)"}
                  </span>
                </div>
                <div className="pr-lg space-y-sm">
                  <div data-ar="منطقة المطاعم · الدور الأول" data-en="Food Court · First Floor" className="zone-row cursor-pointer p-md rounded-lg bg-surface border border-outline hover:bg-sand/50 flex items-center justify-between gap-md">
                    <div className="flex items-center gap-md min-w-0">
                      <input type="checkbox" aria-label="تحديد منطقة المطاعم" className="rounded border-outline text-primary focus:ring-primary" defaultChecked />
                      <div className="min-w-0">
                        <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">
                          {" منطقة المطاعم · الدور الأول "}
                        </div>
                        <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"QR-F-FC01"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-sm shrink-0">
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-sand text-on-surface font-body text-body-sm">
                        {"منطقة"}
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[22px] text-primary">
                        {"qr_code_2"}
                      </span>
                    </div>
                  </div>
                  <div data-ar="محل B-14 · زارا" data-en="Zara · Unit B-14" className="zone-row cursor-pointer p-md rounded-lg bg-surface border border-outline hover:bg-sand/50 flex items-center justify-between gap-md">
                    <div className="flex items-center gap-md min-w-0">
                      <input type="checkbox" aria-label="تحديد محل زارا" className="rounded border-outline text-primary focus:ring-primary" />
                      <div className="min-w-0">
                        <div data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">
                          {" محل B-14 · زارا "}
                        </div>
                        <div data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"QR-F-B14"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-sm shrink-0">
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-primary-100 text-primary font-body text-body-sm">
                        {"وحدة"}
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[22px] text-primary">
                        {"qr_code_2"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section aria-label="معاينة ملصق QR للطباعة" className="lg:col-span-5 bg-surface-raised border border-outline rounded-xl p-xl space-y-lg shadow-sm">
              <div className="flex items-center justify-between pb-sm border-b border-outline">
                <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                  {" معاينة ملصق QR للطباعة "}
                </h2>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"10 × 14 سم"}
                </span>
              </div>
              <div className="mx-auto max-w-[300px] bg-surface border border-outline rounded-xl p-lg relative flex flex-col items-center text-center gap-md shadow-sm">
                <div className="w-full relative pt-md pb-sm px-md">
                  <svg className="w-full h-full absolute inset-0 text-secondary pointer-events-none" viewBox="0 0 260 320" preserveAspectRatio="none" fill="none" aria-hidden="true">
                    <path d="M10 310V115C10 55 68 12 130 6C192 12 250 55 250 115V310H10Z" stroke="currentColor" strokeWidth="3"></path>
                  </svg>
                  <div className="relative z-10 flex flex-col items-center gap-md py-md">
                    <span data-design-text-token="label-md" className="font-headline text-label-md text-primary">
                      {"رِواق · مول النخيل"}
                    </span>
                    <div className="w-36 h-36 bg-surface-raised p-sm rounded-lg border border-outline">
                      <svg viewBox="0 0 64 64" className="w-full h-full text-primary" fill="currentColor" aria-label="كود QR للطباعة">
                        <rect x="4" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4"></rect>
                        {" "}
                        <rect x="9" y="9" width="8" height="8"></rect>
                        {" "}
                        <rect x="42" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4"></rect>
                        {" "}
                        <rect x="47" y="9" width="8" height="8"></rect>
                        {" "}
                        <rect x="4" y="42" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4"></rect>
                        {" "}
                        <rect x="9" y="47" width="8" height="8"></rect>
                        {" "}
                        <rect x="28" y="6" width="6" height="6"></rect>
                        {" "}
                        <rect x="28" y="16" width="6" height="8"></rect>
                        {" "}
                        <rect x="6" y="28" width="8" height="6"></rect>
                        {" "}
                        <rect x="20" y="28" width="12" height="6"></rect>
                        {" "}
                        <rect x="38" y="28" width="8" height="6"></rect>
                        {" "}
                        <rect x="52" y="28" width="8" height="6"></rect>
                        {" "}
                        <rect x="28" y="40" width="6" height="8"></rect>
                        {" "}
                        <rect x="40" y="40" width="8" height="8"></rect>
                        {" "}
                        <rect x="52" y="40" width="8" height="6"></rect>
                        {" "}
                        <rect x="38" y="52" width="16" height="8"></rect>
                      </svg>
                    </div>
                    <div className="space-y-xs px-sm">
                      <div id="sticker-ar" data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {" دورة مياه الرجال · بوابة 2 · الدور الأرضي "}
                      </div>
                      <div id="sticker-en" data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted" dir="ltr">
                        {" Men's Restroom · Gate 2 · Ground Floor "}
                      </div>
                    </div>
                    <div className="px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-md" data-design-text-token="label-md">
                      {" امسح للإبلاغ عن مشكلة "}
                    </div>
                  </div>
                </div>
              </div>
              <div id="print-feedback" hidden className="p-sm rounded-lg bg-success-100 border border-success/40 text-success font-label text-label-md text-center" data-design-text-token="label-md">
                {" تم تجهيز 3 ملصقات QR للطباعة بنجاح "}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
