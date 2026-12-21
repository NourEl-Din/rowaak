"use client";
// Generated from design/stitch/k_03/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const fileTabs = document.querySelectorAll('.file-tab');\n      fileTabs.forEach((tab) => {\n        tab.addEventListener('click', () => {\n          fileTabs.forEach((t) => {\n            const active = t === tab;\n            t.classList.toggle('bg-surface-raised', active);\n            t.classList.toggle('text-primary', active);\n            t.classList.toggle('border', active);\n            t.classList.toggle('border-outline', active);\n            t.classList.toggle('text-on-surface-muted', !active);\n          });\n        });\n      });\n\n      let zoom = 100;\n      const zoomLabel = document.getElementById('zoom-label');\n      const drawingImg = document.getElementById('drawing-img');\n      document.getElementById('zoom-in').addEventListener('click', () => {\n        zoom = Math.min(150, zoom + 10);\n        zoomLabel.textContent = zoom + '%';\n        drawingImg.style.transform = 'scale(' + (zoom / 100) + ')';\n      });\n      document.getElementById('zoom-out').addEventListener('click', () => {\n        zoom = Math.max(80, zoom - 10);\n        zoomLabel.textContent = zoom + '%';\n        drawingImg.style.transform = 'scale(' + (zoom / 100) + ')';\n      });\n    })();\n  ";

export default function DesignReview() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full min-h-screen flex">
        <ConsoleSidebar />
        <div className="flex-1 min-w-0 min-h-screen flex flex-col">
          <header className="w-full bg-surface-raised border-b border-outline px-xl py-md">
            <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between gap-lg">
              <div className="flex items-center gap-lg flex-1 min-w-0">
                <button type="button" className="inline-flex items-center gap-sm h-[44px] px-md rounded-md bg-sand text-on-surface border border-outline transition-colors duration-state-change ease-state-change hover:bg-sand-300 shrink-0">
                  <span className="material-symbols-outlined text-[18px] text-primary">
                    {"domain"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md" className="font-label text-label-md">
                    {"مول النخيل ▾"}
                  </span>
                </button>
                <div className="relative flex items-center w-full max-w-md">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-muted absolute right-md pointer-events-none">
                    {"search"}
                  </span>
                  {" "}
                  <input type="search" placeholder="ابحث عن تصميم، وحدة مثل K-03، أو مستأجر..." className="w-full h-[44px] pr-3xl pl-md rounded-md bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md transition-colors duration-state-change ease-state-change focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" />
                </div>
              </div>
              <div className="flex items-center gap-lg shrink-0">
                <button type="button" aria-label="الإشعارات" className="relative inline-flex items-center justify-center w-[44px] h-[44px] rounded-md bg-surface text-on-surface border border-outline hover:bg-sand transition-colors duration-state-change ease-state-change">
                  <span className="material-symbols-outlined text-[22px]">
                    {"notifications"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="absolute -top-1 -left-1 min-w-[20px] h-[20px] px-xs rounded-full bg-error text-surface-raised font-body text-body-sm tabular-nums flex items-center justify-center">
                    {"5"}
                  </span>
                </button>
                <div className="flex items-center gap-md pr-md border-r border-outline">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                    <span data-design-text-token="label-md" className="font-label text-label-md">
                      {"طم"}
                    </span>
                  </div>
                  <div className="hidden sm:flex flex-col">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface leading-tight">
                      {"طارق منصور"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"مدير التشغيل"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </header>
          <main className="w-full max-w-[1440px] mx-auto px-xl py-xl flex flex-col gap-xl">
            <section className="flex flex-wrap items-center justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                  {"مراجعة تصميم · كشك K-03 · مراجعة رقم 2"}
                </h1>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"العلامة التجارية: بن واحة · الدور الأرضي — البهو الشرقي"}
                </span>
              </div>
              <nav aria-label="ملفات التصميم" className="flex flex-wrap items-center gap-xs p-xs rounded-md bg-sand border border-outline">
                <button type="button" data-file-tab="arch" className="file-tab px-md py-sm rounded-sm bg-surface-raised text-primary border border-outline transition-colors duration-state-change">
                  <span data-design-text-token="label-md" className="font-label text-label-md">
                    {"معماري"}
                  </span>
                </button>
                {" "}
                <button type="button" data-file-tab="mep" className="file-tab px-md py-sm rounded-sm text-on-surface-muted hover:text-on-surface transition-colors duration-state-change">
                  <span data-design-text-token="label-md" className="font-label text-label-md">
                    {"كهرباء وميكانيكا"}
                  </span>
                </button>
                {" "}
                <button type="button" data-file-tab="signage" className="file-tab px-md py-sm rounded-sm text-on-surface-muted hover:text-on-surface transition-colors duration-state-change">
                  <span data-design-text-token="label-md" className="font-label text-label-md">
                    {"لافتات"}
                  </span>
                </button>
                {" "}
                <button type="button" data-file-tab="3d" className="file-tab px-md py-sm rounded-sm text-on-surface-muted hover:text-on-surface transition-colors duration-state-change">
                  <span data-design-text-token="label-md" className="font-label text-label-md">
                    {"3D"}
                  </span>
                </button>
              </nav>
            </section>
            <div className="grid grid-cols-12 gap-xl items-start">
              <section className="col-span-12 xl:col-span-8 flex flex-col gap-lg">
                <div className="bg-surface-raised border border-outline rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col">
                  <div className="px-lg py-md bg-sand border-b border-outline flex flex-wrap items-center justify-between gap-md">
                    <div className="flex items-center gap-sm">
                      <span className="material-symbols-outlined text-[18px] text-primary">
                        {"description"}
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"K03-ARCH-REV02.pdf"}
                      </span>
                    </div>
                    <div className="flex items-center gap-xs">
                      <button id="zoom-out" type="button" aria-label="تصغير" className="w-9 h-9 rounded-sm bg-surface-raised border border-outline text-on-surface flex items-center justify-center hover:bg-sand-300">
                        <span className="material-symbols-outlined text-[18px]">
                          {"zoom_out"}
                        </span>
                      </button>
                      {" "}
                      <span id="zoom-label" data-design-text-token="numeric-md" className="px-sm font-numeric text-numeric-md text-on-surface tabular-nums">
                        {"100%"}
                      </span>
                      {" "}
                      <button id="zoom-in" type="button" aria-label="تكبير" className="w-9 h-9 rounded-sm bg-surface-raised border border-outline text-on-surface flex items-center justify-center hover:bg-sand-300">
                        <span className="material-symbols-outlined text-[18px]">
                          {"zoom_in"}
                        </span>
                      </button>
                      {" "}
                      <button type="button" className="h-9 px-md rounded-sm bg-surface-raised border border-outline text-primary flex items-center gap-xs hover:bg-sand-300">
                        <span className="material-symbols-outlined text-[16px]">
                          {"fit_screen"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm">
                          {"ملاءمة"}
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="relative w-full bg-surface overflow-hidden">
                    <img id="drawing-img" src="/stitch/k_03/embedded_1.jpg" alt="المخطط المعماري لكشك K-03 مراجعة رقم 2" className="w-full h-[440px] object-cover transition-transform duration-state-change" />
                    <button type="button" aria-label="ملاحظة 1" className="absolute top-[22%] right-[28%] w-8 h-8 rounded-full bg-error text-surface-raised border-2 border-surface-raised shadow-[0_16px_40px_rgba(15,59,60,0.18)] flex items-center justify-center">
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums">
                        {"1"}
                      </span>
                    </button>
                    <button type="button" aria-label="ملاحظة 2" className="absolute top-[52%] right-[55%] w-8 h-8 rounded-full bg-warning text-surface-raised border-2 border-surface-raised shadow-[0_16px_40px_rgba(15,59,60,0.18)] flex items-center justify-center">
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums">
                        {"2"}
                      </span>
                    </button>
                    <button type="button" aria-label="ملاحظة 3" className="absolute top-[68%] right-[34%] w-8 h-8 rounded-full bg-success text-surface-raised border-2 border-surface-raised shadow-[0_16px_40px_rgba(15,59,60,0.18)] flex items-center justify-center">
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums">
                        {"3"}
                      </span>
                    </button>
                  </div>
                </div>
                <section className="bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
                  <div className="flex items-center justify-between">
                    <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                      {"ملاحظات المخطط (3)"}
                    </h2>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"انقر على أي دبوس للمعاينة"}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-sm">
                    <li className="p-md rounded-md bg-error-100/40 border border-error/30 flex items-center justify-between gap-md">
                      <div className="flex items-center gap-md">
                        <span className="w-7 h-7 rounded-full bg-error text-surface-raised flex items-center justify-center shrink-0">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                            {"1"}
                          </span>
                        </span>
                        <div className="flex flex-col">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"1. ارتفاع اللافتة يتجاوز 60 سم"}
                          </span>
                          {" "}
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"الحد الأقصى المعتمد للأكشاك في البهو الرئيسي هو 60 سم."}
                          </span>
                        </div>
                      </div>
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm shrink-0">
                        {"مطلوب تعديل"}
                      </span>
                    </li>
                    <li className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-md">
                      <div className="flex items-center gap-md">
                        <span className="w-7 h-7 rounded-full bg-warning text-surface-raised flex items-center justify-center shrink-0">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                            {"2"}
                          </span>
                        </span>
                        <div className="flex flex-col">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"2. نقطة التغذية الكهربائية تحتاج قاطع حماية إضافي"}
                          </span>
                          {" "}
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"توضيح سعة القاطع الفرعي لآلات تحضير القهوة."}
                          </span>
                        </div>
                      </div>
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm shrink-0">
                        {"ملاحظة فنية"}
                      </span>
                    </li>
                    <li className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-md">
                      <div className="flex items-center gap-md">
                        <span className="w-7 h-7 rounded-full bg-success text-surface-raised flex items-center justify-center shrink-0">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                            {"3"}
                          </span>
                        </span>
                        <div className="flex flex-col">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"3. مسار الحركة حول الكشك يحقق 3.2 م"}
                          </span>
                          {" "}
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"مطابق لاشتراطات الدفاع المدني ومسارات الإخلاء."}
                          </span>
                        </div>
                      </div>
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm shrink-0">
                        {"مطابق"}
                      </span>
                    </li>
                  </ul>
                </section>
              </section>
              <aside className="col-span-12 xl:col-span-4 flex flex-col gap-xl">
                <section className="bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
                  <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"مسار اعتماد التصميم"}
                  </h2>
                  <div className="grid grid-cols-2 gap-xs text-center">
                    <div className="px-sm py-sm rounded-sm bg-sand text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm">
                        {"مقدم"}
                      </span>
                    </div>
                    <div className="px-sm py-sm rounded-sm bg-warning-100 text-warning border border-warning">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm">
                        {"قيد المراجعة"}
                      </span>
                    </div>
                    <div className="px-sm py-sm rounded-sm bg-surface border border-outline text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm">
                        {"مطلوب تعديلات"}
                      </span>
                    </div>
                    <div className="px-sm py-sm rounded-sm bg-surface border border-outline text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm">
                        {"معتمد"}
                      </span>
                    </div>
                  </div>
                </section>
                <section className="bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
                  <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"سجل المراجعات"}
                  </h2>
                  <div className="flex flex-col gap-sm">
                    <div className="p-md rounded-md bg-sand border border-primary flex flex-col gap-xs">
                      <div className="flex items-center justify-between">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"مراجعة 2"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                          {"قيد المراجعة"}
                        </span>
                      </div>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                        {"17/12/2026 · تحديث المخطط المعماري واللافتات"}
                      </span>
                    </div>
                    <div className="p-md rounded-md bg-surface border border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"مراجعة 1"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                          {"مطلوب تعديلات"}
                        </span>
                      </div>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                        {"12/12/2026 · 4 ملاحظات على الارتفاع والكهرباء"}
                      </span>
                    </div>
                  </div>
                </section>
                <section className="bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
                  <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"قرار المراجعة"}
                  </h2>
                  <div className="flex flex-col gap-sm">
                    <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="w-full h-[44px] px-lg rounded-md bg-primary text-on-primary flex items-center justify-center gap-xs hover:bg-primary-500 transition-colors duration-state-change">
                      <span className="material-symbols-outlined text-[18px]">
                        {"verified"}
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md">
                        {"اعتماد التصميم"}
                      </span>
                    </button>
                    {" "}
                    <button type="button" className="w-full h-[44px] px-lg rounded-md bg-surface-raised text-warning border border-outline flex items-center justify-center gap-xs hover:bg-sand transition-colors duration-state-change">
                      <span className="material-symbols-outlined text-[18px]">
                        {"edit_note"}
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md">
                        {"طلب تعديلات"}
                      </span>
                    </button>
                  </div>
                  <div className="p-md rounded-md bg-sand border border-outline flex items-center gap-sm">
                    <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
                      {"info"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                      {"الاعتماد يفتح طلب تصريح التجهيز"}
                    </span>
                  </div>
                </section>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
