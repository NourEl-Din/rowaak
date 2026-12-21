"use client";
// Generated from design/stitch/_20/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const suspendBtn = document.getElementById('btn-suspend-sub');\n      const badge = document.getElementById('sub-status-badge');\n      suspendBtn.addEventListener('click', () => {\n        badge.textContent = 'موقوف';\n        badge.classList.remove('bg-success-100', 'text-success');\n        badge.classList.add('bg-error-100', 'text-error');\n      });\n    })();\n  ";

export default function Parking() {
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
                  <input type="search" placeholder="ابحث برقم اللوحة، الاشتراك، أو المستأجر..." className="w-full h-[44px] pr-3xl pl-md rounded-md bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md transition-colors duration-state-change ease-state-change focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" />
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
              <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                {"اشتراكات الجراج"}
              </h1>
              <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="h-[44px] px-lg rounded-md bg-primary text-on-primary flex items-center gap-sm hover:bg-primary-500 transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]">
                  {"add"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md">
                  {"اشتراك جديد"}
                </span>
              </button>
            </section>
            <section aria-label="مؤشرات اشتراكات الجراج" className="grid grid-cols-1 sm:grid-cols-3 gap-lg items-stretch">
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"اشتراكات نشطة"}
                </span>
                {" "}
                <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi text-on-surface tabular-nums">
                  {"212"}
                </span>
              </article>
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"تنتهي خلال 7 أيام"}
                </span>
                {" "}
                <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi text-warning tabular-nums">
                  {"14"}
                </span>
              </article>
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"طلبات جديدة"}
                </span>
                {" "}
                <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi text-primary tabular-nums">
                  {"6"}
                </span>
              </article>
            </section>
            <div className="grid grid-cols-12 gap-xl items-start">
              <aside className="col-span-12 xl:col-span-4 bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg">
                <div className="flex items-start justify-between gap-sm pb-md border-b border-outline">
                  <div className="flex flex-col gap-xs">
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-primary tabular-nums">
                      {"#PRK-884"}
                    </span>
                    <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                      {"كافيه ليالي · G-03"}
                    </h2>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"صاحب الاشتراك: أحمد جمال"}
                    </span>
                  </div>
                  <span id="sub-status-badge" data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm shrink-0">
                    {"نشط"}
                  </span>
                </div>
                <div className="p-md rounded-md bg-sand border border-outline flex flex-col gap-sm">
                  <div className="flex items-center justify-between">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"حصة المواقف المخصصة"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md" className="font-label text-label-md text-primary tabular-nums">
                      {"8 من 10 أماكن"}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-raised border border-outline overflow-hidden">
                    <div className="h-full w-4/5 rounded-full bg-primary"></div>
                  </div>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"متبقي مكانان متاحان للتسجيل"}
                  </span>
                </div>
                <div className="p-lg rounded-lg bg-surface border border-outline flex flex-col items-center gap-md text-center">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"تصريح الجراج الرقمي (QR)"}
                  </span>
                  <div className="relative w-40 h-44 flex items-center justify-center">
                    <svg className="w-full h-full text-secondary" viewBox="0 0 160 176" fill="none" aria-hidden="true">
                      <path d="M12 170V72C12 38 46 14 80 4C114 14 148 38 148 72V170H12Z" className="fill-surface-raised stroke-secondary" strokeWidth="2"></path>
                    </svg>
                    <svg className="absolute w-24 h-24 text-primary" viewBox="0 0 48 48" fill="currentColor" aria-label="رمز QR لدخول الجراج">
                      <rect x="4" y="4" width="14" height="14" rx="2"></rect>
                      {" "}
                      <rect x="7" y="7" width="8" height="8" className="fill-surface-raised"></rect>
                      {" "}
                      <rect x="9" y="9" width="4" height="4"></rect>
                      {" "}
                      <rect x="30" y="4" width="14" height="14" rx="2"></rect>
                      {" "}
                      <rect x="33" y="7" width="8" height="8" className="fill-surface-raised"></rect>
                      {" "}
                      <rect x="35" y="9" width="4" height="4"></rect>
                      {" "}
                      <rect x="4" y="30" width="14" height="14" rx="2"></rect>
                      {" "}
                      <rect x="7" y="33" width="8" height="8" className="fill-surface-raised"></rect>
                      {" "}
                      <rect x="9" y="35" width="4" height="4"></rect>
                      {" "}
                      <rect x="22" y="6" width="4" height="4"></rect>
                      {" "}
                      <rect x="22" y="14" width="4" height="6"></rect>
                      {" "}
                      <rect x="6" y="22" width="6" height="4"></rect>
                      {" "}
                      <rect x="16" y="22" width="8" height="4"></rect>
                      {" "}
                      <rect x="28" y="22" width="6" height="4"></rect>
                      {" "}
                      <rect x="38" y="22" width="6" height="4"></rect>
                      {" "}
                      <rect x="22" y="30" width="4" height="8"></rect>
                      {" "}
                      <rect x="30" y="30" width="6" height="6"></rect>
                      {" "}
                      <rect x="38" y="34" width="6" height="10"></rect>
                      {" "}
                      <rect x="30" y="40" width="4" height="4"></rect>
                    </svg>
                  </div>
                  <div className="inline-flex flex-col rounded-md border border-on-surface overflow-hidden bg-surface-raised">
                    <div className="px-md py-xs bg-info text-surface-raised text-center">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm">
                        {"مصر · ملاكي"}
                      </span>
                    </div>
                    <div className="px-lg py-xs flex items-center gap-sm justify-center">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"س ص ن"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                        {"4821"}
                      </span>
                    </div>
                  </div>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                    {"بوابة المواقف B1 / B2 · ساري حتى 31/12/2026"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-sm pt-sm border-t border-outline">
                  <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="h-[44px] px-md rounded-md bg-primary text-on-primary flex items-center justify-center gap-xs hover:bg-primary-500 transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[18px]">
                      {"autorenew"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md" className="font-label text-label-md">
                      {"تجديد"}
                    </span>
                  </button>
                  {" "}
                  <button id="btn-suspend-sub" type="button" className="h-[44px] px-md rounded-md bg-surface-raised text-error border border-error flex items-center justify-center gap-xs hover:bg-error-100 transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[18px]">
                      {"pause_circle"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md" className="font-label text-label-md">
                      {"إيقاف"}
                    </span>
                  </button>
                </div>
              </aside>
              <section className="col-span-12 xl:col-span-8 bg-surface-raised border border-outline rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(15,59,60,0.06)]">
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse">
                    <thead className="bg-sand border-b border-outline">
                      <tr className="h-[48px]">
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"رقم الاشتراك"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"المستأجر"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"صاحب الاشتراك"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"رقم اللوحة"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"الخطة"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"تاريخ الانتهاء"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"الحالة"}
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline">
                      <tr className="h-[52px] bg-sand/60">
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-primary tabular-nums">
                            {"#PRK-884"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"كافيه ليالي · G-03"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"أحمد جمال"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-sm bg-surface-raised border border-on-surface/40">
                            <span className="w-2 h-3 rounded-sm bg-info shrink-0"></span>
                            {" "}
                            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface tabular-nums">
                              {"س ص ن 4821"}
                            </span>
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"سنوي"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"31/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                            {"نشط"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"#PRK-881"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"متجر النخيل · B-14"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"سارة محمود"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-sm bg-surface-raised border border-on-surface/40">
                            <span className="w-2 h-3 rounded-sm bg-info shrink-0"></span>
                            {" "}
                            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface tabular-nums">
                              {"أ ب ج 7390"}
                            </span>
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"شهري"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-warning tabular-nums">
                            {"22/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                            {"ينتهي قريباً"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"#PRK-879"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"مطعم الديوان · F-02"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"ياسر عبد الله"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-sm bg-surface-raised border border-on-surface/40">
                            <span className="w-2 h-3 rounded-sm bg-info shrink-0"></span>
                            {" "}
                            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface tabular-nums">
                              {"م هـ د 1504"}
                            </span>
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"ربع سنوي"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"15/02/2027"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                            {"نشط"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"#PRK-876"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"بصريات الرؤية · A-08"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"هاني شريف"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-sm bg-surface-raised border border-on-surface/40">
                            <span className="w-2 h-3 rounded-sm bg-info shrink-0"></span>
                            {" "}
                            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface tabular-nums">
                              {"ق ر ط 9218"}
                            </span>
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"شهري"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"17/01/2027"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-info-100 text-info font-body text-body-sm">
                            {"طلب جديد"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"#PRK-872"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"أزياء الشرق · C-19"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"نورا حسن"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-sm bg-surface-raised border border-on-surface/40">
                            <span className="w-2 h-3 rounded-sm bg-info shrink-0"></span>
                            {" "}
                            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface tabular-nums">
                              {"ل م ن 3062"}
                            </span>
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"ربع سنوي"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"01/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                            {"موقوف"}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
