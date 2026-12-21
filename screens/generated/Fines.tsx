"use client";
// Generated from design/stitch/_18/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const cancelBtn = document.getElementById('btn-cancel-fine');\n      const reasonBox = document.getElementById('cancel-reason-box');\n      cancelBtn.addEventListener('click', () => {\n        reasonBox.hidden = !reasonBox.hidden;\n      });\n    })();\n  ";

export default function Fines() {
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
                  <input type="search" placeholder="ابحث عن بلاغ، وحدة مثل B-14، أو مستأجر..." className="w-full h-[44px] pr-3xl pl-md rounded-md bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md transition-colors duration-state-change ease-state-change focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" />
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
                {"مخالفات المستأجرين"}
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"ديسمبر 2026"}
              </span>
            </section>
            <section aria-label="ملخص المخالفات" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"مخالفات هذا الشهر"}
                </span>
                {" "}
                <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi text-on-surface tabular-nums">
                  {"23"}
                </span>
              </article>
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"إجمالي المبالغ"}
                </span>
                {" "}
                <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi text-on-surface tabular-nums">
                  {"61,000 ج.م"}
                </span>
              </article>
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"محصّل"}
                </span>
                {" "}
                <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi text-success tabular-nums">
                  {"38,500 ج.م"}
                </span>
              </article>
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-sm">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"اعتراضات مفتوحة"}
                </span>
                {" "}
                <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi text-warning tabular-nums">
                  {"4"}
                </span>
              </article>
            </section>
            <div className="grid grid-cols-12 gap-xl items-start">
              <section className="col-span-12 xl:col-span-7 bg-surface-raised border border-outline rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(15,59,60,0.06)]">
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse">
                    <thead className="bg-sand border-b border-outline">
                      <tr className="h-[48px]">
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"رقم المخالفة"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"المستأجر والوحدة"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"نوع المخالفة"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"المبلغ"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"أصدرها"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"التاريخ"}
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
                            {"#VL-412"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"كافيه ليالي · G-03"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"سد مخرج طوارئ"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"2,000 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"طارق العتيبي"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"16/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                            {"معترض عليها"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"#VL-411"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"متجر النخيل · B-14"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"لافتة غير مصرح بها"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"1,000 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"طارق العتيبي"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"15/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                            {"صادرة/غير مدفوعة"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"#VL-409"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"مطعم الديوان · F-02"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"التخلص الخاطئ من القمامة"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"1,500 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"سامي جمال"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"13/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                            {"مدفوعة"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"#VL-406"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"بصريات الرؤية · A-08"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"تأخر فتح المحل"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"500 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"طارق العتيبي"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"11/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-sand text-on-surface-muted font-body text-body-sm">
                            {"ملغاة"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"#VL-403"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"مخبز الواحة · G-11"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"سد مخرج طوارئ"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"2,000 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"خالد منصور"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"09/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                            {"معترض عليها"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"#VL-399"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"أزياء الشرق · C-19"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"لافتة غير مصرح بها"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"1,000 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"طارق العتيبي"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"06/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                            {"مدفوعة"}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <aside className="col-span-12 xl:col-span-5 bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg">
                <div className="flex items-start justify-between gap-md pb-md border-b border-outline">
                  <div className="flex flex-col gap-xs">
                    <div className="flex items-center gap-sm">
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-primary tabular-nums">
                        {"#VL-412"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                        {"معترض عليها"}
                      </span>
                    </div>
                    <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                      {"كافيه ليالي · G-03"}
                    </h2>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"سد مخرج طوارئ · "}
                      <span className="font-numeric tabular-nums">
                        {"2,000 ج.م"}
                      </span>
                    </span>
                  </div>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                    {"16/12/2026"}
                  </span>
                </div>
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"مسار المخالفة"}
                  </span>
                  <div className="grid grid-cols-4 gap-xs items-center text-center">
                    <div className="px-xs py-sm rounded-sm bg-sand text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm">
                        {"مسودة"}
                      </span>
                    </div>
                    <div className="px-xs py-sm rounded-sm bg-sand text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm">
                        {"صادرة"}
                      </span>
                    </div>
                    <div className="px-xs py-sm rounded-sm bg-warning-100 text-warning border border-warning">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm">
                        {"معترض عليها"}
                      </span>
                    </div>
                    <div className="px-xs py-sm rounded-sm bg-surface border border-outline text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm">
                        {"مدفوعة/ملغاة"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-md">
                  <div className="flex flex-col gap-xs">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"إثبات المفتش"}
                    </span>
                    {" "}
                    <img src="/stitch/_18/image_1.jpg" alt="صورة إثبات المفتش لسد مخرج الطوارئ" className="w-full h-32 object-cover rounded-md border border-outline" />
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"المفتش: طارق العتيبي"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"صورة المستأجر"}
                    </span>
                    {" "}
                    <img src="/stitch/_18/image_2.jpg" alt="صورة المستأجر بعد إزالة الكراتين" className="w-full h-32 object-cover rounded-md border border-outline" />
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"مرفق الاعتراض"}
                    </span>
                  </div>
                </div>
                <div className="p-md rounded-md bg-sand border border-outline flex flex-col gap-xs">
                  <div className="flex items-center justify-between">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"نص اعتراض المستأجر"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"16/12 · 11:40"}
                    </span>
                  </div>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface text-pretty">
                    {" «تم إزالة كراتين التوريد خلال 10 دقائق فور انتهاء التفريغ، والممر مفتوح بالكامل الآن كما يظهر في الصورة المرفقة.» "}
                  </p>
                </div>
                <div id="cancel-reason-box" className="p-md rounded-md bg-error-100/50 border border-error/30 flex flex-col gap-xs" hidden>
                  <label className="flex flex-col gap-xs">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"سبب إلغاء المخالفة "}
                      <span className="text-error">
                        {"*"}
                      </span>
                    </span>
                    {" "}
                    <input id="cancel-reason-input" type="text" placeholder="اكتب سبب قبول الاعتراض وإلغاء المخالفة..." className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-sm focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" />
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-sm pt-sm border-t border-outline">
                  <button id="btn-reject-dispute" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="h-[44px] px-md rounded-md bg-primary text-on-primary flex items-center justify-center gap-xs hover:bg-primary-500 transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[18px]">
                      {"gavel"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md" className="font-label text-label-md">
                      {"رفض الاعتراض"}
                    </span>
                  </button>
                  {" "}
                  <button id="btn-cancel-fine" type="button" className="h-[44px] px-md rounded-md bg-surface-raised text-error border border-error flex items-center justify-center gap-xs hover:bg-error-100 transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[18px]">
                      {"cancel"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md" className="font-label text-label-md">
                      {"إلغاء المخالفة"}
                    </span>
                  </button>
                </div>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
