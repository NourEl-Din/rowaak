"use client";
// Generated from design/stitch/_12/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const tiles = document.querySelectorAll('.issue-tile');\n      tiles.forEach(function (tile) {\n        tile.addEventListener('click', function () {\n          tiles.forEach(function (t) {\n            t.classList.remove('bg-primary-100', 'border-2', 'border-primary');\n            t.classList.add('bg-surface-raised', 'border', 'border-outline');\n          });\n          tile.classList.remove('bg-surface-raised', 'border', 'border-outline');\n          tile.classList.add('bg-primary-100', 'border-2', 'border-primary');\n        });\n      });\n    })();\n  ";

export default function PublicReport() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col justify-between px-lg py-lg gap-lg">
        <header className="flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-xs">
              <svg className="w-5 h-5 text-primary" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M6 28V15C6 9.5 11 4.5 16 2C21 4.5 26 9.5 26 15V28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                <path d="M11 28V17C11 13.5 13.5 10.5 16 9C18.5 10.5 21 13.5 21 17V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
              </svg>
              <span data-design-text-token="label-md" className="font-headline text-label-md text-primary">
                {"رِواق"}
              </span>
            </div>
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
              {"مول النخيل"}
            </span>
          </div>
          <div className="w-full rounded-lg bg-sand border border-outline px-md py-md flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm min-w-0">
              <span className="material-symbols-outlined text-[20px] text-primary shrink-0">
                {"location_on"}
              </span>
              {" "}
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"دورة مياه الرجال · بوابة 2 · الدور الأرضي"}
              </span>
            </div>
            <span className="material-symbols-outlined text-[18px] text-on-surface-muted shrink-0" aria-label="موقع محدد تلقائياً">
              {"lock"}
            </span>
          </div>
        </header>
        <main className="flex-1 flex flex-col gap-lg">
          <section className="flex flex-col gap-md">
            <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
              {"إيه المشكلة؟"}
            </h1>
            <div id="issue-grid" className="grid grid-cols-2 gap-md">
              <button type="button" data-selected="false" className="issue-tile min-h-[84px] p-md rounded-lg bg-surface-raised border border-outline flex flex-col items-center justify-center gap-sm text-center transition-colors duration-state-change hover:bg-sand/50">
                <span className="material-symbols-outlined text-[26px] text-primary">
                  {"water_drop"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"مفيش مياه"}
                </span>
              </button>
              {" "}
              <button type="button" data-selected="true" className="issue-tile min-h-[84px] p-md rounded-lg bg-primary-100 border-2 border-primary flex flex-col items-center justify-center gap-sm text-center transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[26px] text-primary">
                  {"cleaning_services"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-primary">
                  {"الأرضية مش نظيفة"}
                </span>
              </button>
              {" "}
              <button type="button" data-selected="false" className="issue-tile min-h-[84px] p-md rounded-lg bg-surface-raised border border-outline flex flex-col items-center justify-center gap-sm text-center transition-colors duration-state-change hover:bg-sand/50">
                <span className="material-symbols-outlined text-[26px] text-primary">
                  {"lock_open"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"قفل مكسور"}
                </span>
              </button>
              {" "}
              <button type="button" data-selected="false" className="issue-tile min-h-[84px] p-md rounded-lg bg-surface-raised border border-outline flex flex-col items-center justify-center gap-sm text-center transition-colors duration-state-change hover:bg-sand/50">
                <span className="material-symbols-outlined text-[26px] text-primary">
                  {"soap"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"مفيش مناديل/صابون"}
                </span>
              </button>
              {" "}
              <button type="button" data-selected="false" className="issue-tile min-h-[84px] p-md rounded-lg bg-surface-raised border border-outline flex flex-col items-center justify-center gap-sm text-center transition-colors duration-state-change hover:bg-sand/50">
                <span className="material-symbols-outlined text-[26px] text-primary">
                  {"thermostat"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"التكييف حر"}
                </span>
              </button>
              {" "}
              <button type="button" data-selected="false" className="issue-tile min-h-[84px] p-md rounded-lg bg-surface-raised border border-outline flex flex-col items-center justify-center gap-sm text-center transition-colors duration-state-change hover:bg-sand/50">
                <span className="material-symbols-outlined text-[26px] text-primary">
                  {"lightbulb"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"إضاءة بايظة"}
                </span>
              </button>
              {" "}
              <button type="button" data-selected="false" className="issue-tile col-span-2 h-[56px] px-lg rounded-lg bg-surface-raised border border-outline flex items-center justify-center gap-sm transition-colors duration-state-change hover:bg-sand/50">
                <span className="material-symbols-outlined text-[22px] text-primary">
                  {"more_horiz"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"أخرى"}
                </span>
              </button>
            </div>
          </section>
          <section className="flex flex-col gap-md">
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"تفاصيل إضافية (اختياري)"}
              </span>
              {" "}
              <input type="text" placeholder="اكتب ملاحظة سريعة لو تحب..." className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
            </label>
            <div className="grid grid-cols-2 gap-sm">
              <button type="button" className="h-[44px] px-md rounded-md bg-surface-raised border border-dashed border-outline text-primary font-label text-label-md flex items-center justify-center gap-xs hover:bg-sand/50">
                <span className="material-symbols-outlined text-[20px]">
                  {"add_a_photo"}
                </span>
                {" "}
                <span data-design-text-token="label-md">
                  {"أضف صورة"}
                </span>
              </button>
              {" "}
              <input type="tel" dir="ltr" placeholder="رقم الهاتف (اختياري)" className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-numeric text-body-sm text-right focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
            </div>
          </section>
        </main>
        <footer className="pt-sm pb-md">
          <button type="button" className="w-full h-[52px] px-lg rounded-md bg-primary text-on-primary font-label text-label-md flex items-center justify-center gap-sm hover:bg-primary-500 transition-colors duration-state-change">
            <span data-design-text-token="label-md">
              {"إرسال"}
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
}
