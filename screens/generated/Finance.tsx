"use client";
// Generated from design/stitch/_19/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const btnException = document.getElementById('btn-exception');\n      const reasonBox = document.getElementById('exception-reason-box');\n      btnException.addEventListener('click', () => {\n        reasonBox.hidden = !reasonBox.hidden;\n      });\n    })();\n  ";

export default function Finance() {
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
                  <input type="search" placeholder="ابحث عن مستأجر، وحدة مثل G-03، أو فاتورة..." className="w-full h-[44px] pr-3xl pl-md rounded-md bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md transition-colors duration-state-change ease-state-change focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" />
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
                {"قائمة الموافقات المالية"}
              </h1>
              <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-sand text-on-surface font-body text-body-sm tabular-nums">
                {"6 طلبات تصاريح بانتظار المراجعة"}
              </span>
            </section>
            <div className="grid grid-cols-12 gap-xl items-start">
              <aside className="col-span-12 xl:col-span-5 bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg">
                <div className="flex items-start justify-between gap-md pb-md border-b border-outline">
                  <div className="flex items-center gap-md">
                    <div className="w-11 h-11 rounded-full bg-sand border border-outline flex items-center justify-center shrink-0">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-primary">
                        {"كل"}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                        {"كافيه ليالي · G-03"}
                      </h2>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"تصريح أعمال ليلية · 17/12/2026"}
                      </span>
                    </div>
                  </div>
                  <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm tabular-nums shrink-0">
                    {"متأخر 35 يوم"}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-sm">
                  <div className="p-md rounded-md bg-sand border border-outline flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"إجمالي المديونية"}
                    </span>
                    {" "}
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-error tabular-nums">
                      {"48,500 ج.م"}
                    </span>
                  </div>
                  <div className="p-md rounded-md bg-surface border border-outline flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"أقدم تأخير"}
                    </span>
                    {" "}
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-error tabular-nums">
                      {"35 يوم"}
                    </span>
                  </div>
                  <div className="p-md rounded-md bg-surface border border-outline flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"حد الائتمان"}
                    </span>
                    {" "}
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                      {"30,000 ج.م"}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-sm">
                  <div className="flex items-center justify-between">
                    <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"الفواتير غير المسددة"}
                    </h3>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"6 بنود"}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-xs">
                    <li className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                      <div className="flex flex-col">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"إيجار"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"إيجار ديسمبر 2026"}
                        </span>
                      </div>
                      <div className="flex items-center gap-sm shrink-0">
                        <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                          {"28,000 ج.م"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                          {"متأخرة"}
                        </span>
                      </div>
                    </li>
                    <li className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                      <div className="flex flex-col">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"رسوم خدمات"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"صيانة وتشغيل المرافق العامة"}
                        </span>
                      </div>
                      <div className="flex items-center gap-sm shrink-0">
                        <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                          {"8,500 ج.م"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                          {"متأخرة"}
                        </span>
                      </div>
                    </li>
                    <li className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                      <div className="flex flex-col">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"مرافق"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"فاتورة كهرباء ومياه نوفمبر"}
                        </span>
                      </div>
                      <div className="flex items-center gap-sm shrink-0">
                        <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                          {"4,200 ج.م"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                          {"مدفوعة جزئياً"}
                        </span>
                      </div>
                    </li>
                    <li className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                      <div className="flex flex-col">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"مخالفة"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"#VL-412 سد مخرج طوارئ"}
                        </span>
                      </div>
                      <div className="flex items-center gap-sm shrink-0">
                        <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                          {"2,000 ج.م"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-info-100 text-info font-body text-body-sm">
                          {"مرسلة/غير مدفوعة"}
                        </span>
                      </div>
                    </li>
                    <li className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                      <div className="flex flex-col">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"خدمة مدفوعة"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"تمديد ساعات التكييف الإضافية"}
                        </span>
                      </div>
                      <div className="flex items-center gap-sm shrink-0">
                        <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                          {"4,000 ج.م"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-info-100 text-info font-body text-body-sm">
                          {"مرسلة/غير مدفوعة"}
                        </span>
                      </div>
                    </li>
                    <li className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                      <div className="flex flex-col">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"اشتراك جراج"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"4 بطاقات مواقف موظفين"}
                        </span>
                      </div>
                      <div className="flex items-center gap-sm shrink-0">
                        <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                          {"1,800 ج.م"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                          {"مدفوعة جزئياً"}
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>
                <div id="exception-reason-box" className="p-md rounded-md bg-warning-100/50 border border-warning/30 flex flex-col gap-xs" hidden>
                  <label className="flex flex-col gap-xs">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"سبب الموافقة الاستثنائية "}
                      <span className="text-error">
                        {"*"}
                      </span>
                    </span>
                    {" "}
                    <input type="text" placeholder="مثال: تعهد بالسداد خلال 48 ساعة ومرفق شيك مؤجل..." className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-sm focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" />
                  </label>
                </div>
                <div className="flex flex-col gap-sm pt-sm border-t border-outline">
                  <div className="grid grid-cols-2 gap-sm">
                    <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="h-[44px] px-md rounded-md bg-primary text-on-primary flex items-center justify-center gap-xs hover:bg-primary-500 transition-colors duration-state-change">
                      <span className="material-symbols-outlined text-[18px]">
                        {"check_circle"}
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md">
                        {"موافقة"}
                      </span>
                    </button>
                    {" "}
                    <button type="button" className="h-[44px] px-md rounded-md bg-surface-raised text-error border border-error flex items-center justify-center gap-xs hover:bg-error-100 transition-colors duration-state-change">
                      <span className="material-symbols-outlined text-[18px]">
                        {"block"}
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md">
                        {"إيقاف مالي"}
                      </span>
                    </button>
                  </div>
                  <button id="btn-exception" type="button" className="w-full h-[44px] px-md rounded-md bg-sand text-warning border border-outline flex items-center justify-center gap-xs hover:bg-sand-300 transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[18px]">
                      {"verified_user"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md" className="font-label text-label-md">
                      {"موافقة استثنائية"}
                    </span>
                  </button>
                </div>
              </aside>
              <section className="col-span-12 xl:col-span-7 bg-surface-raised border border-outline rounded-lg overflow-hidden shadow-[0_1px_2px_rgba(15,59,60,0.06)]">
                <div className="px-xl py-lg border-b border-outline flex items-center justify-between">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {"طلبات التصاريح بانتظار الإخلاء المالي"}
                  </h2>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"مرتّبة حسب أيام التأخير"}
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse">
                    <thead className="bg-sand border-b border-outline">
                      <tr className="h-[48px]">
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"المستأجر والوحدة"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"نوع التصريح"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"تاريخ الطلب"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"المديونية الحالية"}
                          </span>
                        </th>
                        <th scope="col" className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                            {"أيام التأخير"}
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline">
                      <tr className="h-[52px] bg-sand/60">
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"كافيه ليالي · G-03"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"تصريح أعمال ليلية"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"17/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-error tabular-nums">
                            {"48,500 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm tabular-nums">
                            {"35 يوم"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"مخبز الواحة · G-11"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"تصريح عمل ساخن"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"16/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-error tabular-nums">
                            {"34,200 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm tabular-nums">
                            {"42 يوم"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"متجر النخيل · B-14"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"دخول بضائع"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"17/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"12,400 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm tabular-nums">
                            {"14 يوم"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"أزياء الشرق · C-19"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"تصريح أعمال/تجديدات"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"15/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                            {"6,800 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm tabular-nums">
                            {"8 يوم"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"مطعم الديوان · F-02"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"فعالية ترويجية"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"16/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-success tabular-nums">
                            {"0 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm tabular-nums">
                            {"0 يوم"}
                          </span>
                        </td>
                      </tr>
                      <tr className="h-[52px] hover:bg-sand/40 transition-colors duration-state-change">
                        <td className="px-md py-sm">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"بصريات الرؤية · A-08"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                            {"دخول بضائع"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                            {"15/12/2026"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-success tabular-nums">
                            {"0 ج.م"}
                          </span>
                        </td>
                        <td className="px-md py-sm">
                          <span data-design-text-token="body-sm" className="inline-flex px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm tabular-nums">
                            {"0 يوم"}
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
