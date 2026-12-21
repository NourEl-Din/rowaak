"use client";
// Generated from design/stitch/q_0315_1/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const sendBtn = document.getElementById('btn-send-tenant');\n      const badge = document.getElementById('quote-status-badge');\n      sendBtn.addEventListener('click', () => {\n        badge.textContent = 'تم الإرسال للمستأجر';\n        badge.classList.remove('bg-warning-100', 'text-warning');\n        badge.classList.add('bg-success-100', 'text-success');\n      });\n    })();\n  ";

export default function PaidServiceQuote() {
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
                  <input type="search" placeholder="ابحث عن عرض سعر، وحدة مثل G-03، أو مستأجر..." className="w-full h-[44px] pr-3xl pl-md rounded-md bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md transition-colors duration-state-change ease-state-change focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" />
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
                <div className="flex items-center gap-md">
                  <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                    {"عرض سعر خدمة مدفوعة #Q-0315"}
                  </h1>
                  <span id="quote-status-badge" data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                    {"جاهز للإرسال"}
                  </span>
                </div>
                <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted">
                  {"كافيه ليالي · G-03 — تمديد خط تكييف ومأخذ كهرباء إضافي"}
                </span>
              </div>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                {"تاريخ المعاينة: 17/12/2026"}
              </span>
            </section>
            <div className="grid grid-cols-12 gap-xl items-start">
              <section className="col-span-12 xl:col-span-8 bg-surface-raised border border-outline rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col">
                <div className="px-xl py-lg border-b border-outline flex items-center justify-between">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {"تفاصيل التكلفة (العمالة وقطع الغيار)"}
                  </h2>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"صالح لمدة 14 يوماً"}
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse">
                    <thead className="bg-sand border-b border-outline">
                      <tr className="h-[48px]">
                        <th scope="col" className="px-lg py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"بند"}
                          </span>
                        </th>
                        <th scope="col" className="px-lg py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"كمية"}
                          </span>
                        </th>
                        <th scope="col" className="px-lg py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"سعر الوحدة"}
                          </span>
                        </th>
                        <th scope="col" className="px-lg py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"الإجمالي"}
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline">
                      <tr className="h-[52px]">
                        <td className="px-lg py-sm">
                          <div className="flex flex-col">
                            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                              {"تركيب خط تغذية كهربائي 3-Phase"}
                            </span>
                            {" "}
                            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                              {"عمالة فنية متخصصة"}
                            </span>
                          </div>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"1"}
                          </span>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"1,200 ج.م"}
                          </span>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"1,200 ج.م"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px]">
                        <td className="px-lg py-sm">
                          <div className="flex flex-col">
                            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                              {"تمديد مجرى هواء تكييف إضافي (6 م)"}
                            </span>
                            {" "}
                            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                              {"عمالة فنية + موازنة هواء"}
                            </span>
                          </div>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"1"}
                          </span>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"1,500 ج.م"}
                          </span>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"1,500 ج.م"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px]">
                        <td className="px-lg py-sm">
                          <div className="flex flex-col">
                            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                              {"قاطع كهربائي فرعي 32A — شنيدر"}
                            </span>
                            {" "}
                            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                              {"قطع غيار معتمدة"}
                            </span>
                          </div>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"2"}
                          </span>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"450 ج.م"}
                          </span>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"900 ج.م"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px]">
                        <td className="px-lg py-sm">
                          <div className="flex flex-col">
                            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                              {"كابل نحاس معزول 4 مم (متر طولي)"}
                            </span>
                            {" "}
                            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                              {"قطع غيار معتمدة"}
                            </span>
                          </div>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"12"}
                          </span>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"75 ج.م"}
                          </span>
                        </td>
                        <td className="px-lg py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"900 ج.م"}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="p-xl bg-sand/60 border-t border-outline flex flex-col gap-md">
                  <div className="flex items-center justify-between">
                    <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted">
                      {"المجموع الفرعي"}
                    </span>
                    {" "}
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                      {"4,500 ج.م"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted">
                      {"ضريبة القيمة المضافة (14%)"}
                    </span>
                    {" "}
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                      {"630 ج.م"}
                    </span>
                  </div>
                  <div className="pt-md border-t border-outline flex flex-wrap items-center justify-between gap-md">
                    <div className="flex flex-col">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"الإجمالي النهائي"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi text-primary tabular-nums">
                        {"5,130 ج.م"}
                      </span>
                    </div>
                    <button id="btn-send-tenant" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="h-[48px] px-xl rounded-md bg-primary text-on-primary flex items-center justify-center gap-sm hover:bg-primary-500 transition-colors duration-state-change">
                      <span className="material-symbols-outlined text-[20px]">
                        {"send"}
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md">
                        {"إرسال للمستأجر"}
                      </span>
                    </button>
                  </div>
                </div>
              </section>
              <aside className="col-span-12 xl:col-span-4 bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg">
                <div className="flex items-center justify-between pb-md border-b border-outline">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {"تقرير المعاينة الهندسية"}
                  </h2>
                  <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-primary-100 text-primary font-body text-body-sm">
                    {"تمت المعاينة"}
                  </span>
                </div>
                <div className="flex items-center gap-md">
                  <div className="w-10 h-10 rounded-full bg-sand border border-outline flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px] text-primary">
                      {"engineering"}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"م. كريم فؤاد"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"مهندس الصيانة والمرافق"}
                    </span>
                  </div>
                </div>
                <div className="p-md rounded-md bg-sand border border-outline flex flex-col gap-xs">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"ملاحظات المعاينة"}
                  </span>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface text-pretty">
                    {" «تم فحص منطقة التحضير الخلفية في كافيه ليالي G-03؛ مسار السقف المستعار متاح لتمديد الخط الكهربائي ومجرى التكييف خلال 4 ساعات عمل ليلية دون تعطيل المحل.» "}
                  </p>
                </div>
                <div className="flex flex-col gap-sm">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"صور المعاينة المرفقة"}
                  </span>
                  <div className="grid grid-cols-2 gap-sm">
                    <img src="/stitch/q_0315_1/image_1.jpg" alt="صورة معاينة السقف 1" className="w-full h-32 object-cover rounded-md border border-outline" />
                    {" "}
                    <img src="/stitch/q_0315_1/image_2.jpg" alt="صورة معاينة التمديدات 2" className="w-full h-32 object-cover rounded-md border border-outline" />
                  </div>
                </div>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
