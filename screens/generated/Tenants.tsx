"use client";
// Generated from design/stitch/_4/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const tabs = document.querySelectorAll('.tenant-tab');\n      const panels = document.querySelectorAll('.tenant-panel');\n      tabs.forEach(function (tab) {\n        tab.addEventListener('click', function () {\n          const target = tab.getAttribute('data-tab');\n          tabs.forEach(function (t) {\n            const active = t === tab;\n            t.setAttribute('aria-selected', active ? 'true' : 'false');\n            t.className = active\n              ? 'tenant-tab h-[32px] rounded-sm bg-primary text-on-primary font-label text-body-sm'\n              : 'tenant-tab h-[32px] rounded-sm text-on-surface-muted hover:text-on-surface font-body text-body-sm';\n          });\n          panels.forEach(function (p) {\n            p.hidden = p.id !== 'tab-' + target;\n          });\n        });\n      });\n    })();\n  ";

export default function Tenants() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full min-h-screen flex">
        <ConsoleSidebar />
        <div className="flex-1 min-w-0 min-h-screen flex flex-col">
          <header className="w-full bg-surface-raised border-b border-outline px-xl py-md">
            <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between gap-lg">
              <div className="flex items-center gap-lg flex-1 min-w-0">
                <button type="button" className="inline-flex items-center gap-sm h-[44px] px-md rounded-md bg-sand text-on-surface border border-outline font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-sand-300 shrink-0">
                  <span className="material-symbols-outlined text-[18px] text-primary">
                    {"domain"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md">
                    {"مول النخيل ▾"}
                  </span>
                </button>
                <div className="relative flex items-center w-full max-w-md">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-muted absolute right-md pointer-events-none">
                    {"search"}
                  </span>
                  {" "}
                  <input type="search" placeholder="ابحث عن بلاغ، وحدة مثل B-14، أو مستأجر..." className="w-full h-[44px] pr-3xl pl-md rounded-md bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md transition-colors duration-state-change ease-state-change focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
              </div>
              <div className="flex items-center gap-lg shrink-0">
                <button type="button" aria-label="الإشعارات" className="relative inline-flex items-center justify-center w-[44px] h-[44px] rounded-md bg-surface text-on-surface border border-outline hover:bg-sand transition-colors duration-state-change ease-state-change">
                  <span className="material-symbols-outlined text-[22px]">
                    {"notifications"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="absolute -top-1 -left-1 min-w-[20px] h-[20px] px-xs rounded-full bg-error text-surface-raised font-numeric text-body-sm tabular-nums flex items-center justify-center">
                    {"5"}
                  </span>
                </button>
                <div className="flex items-center gap-md pr-md border-r border-outline">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md shrink-0">
                    <span data-design-text-token="label-md">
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
                {"المستأجرون"}
              </h1>
              <div className="flex flex-wrap items-center gap-md">
                <div className="relative flex items-center w-72">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-muted absolute right-md pointer-events-none">
                    {"search"}
                  </span>
                  {" "}
                  <input type="search" placeholder="بحث بالاسم التجاري أو الوحدة..." className="w-full h-[44px] pr-3xl pl-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md transition-colors duration-state-change focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
                <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center justify-center gap-sm h-[44px] px-lg rounded-md bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {"add"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md">
                    {"إضافة مستأجر"}
                  </span>
                </button>
              </div>
            </section>
            <section aria-label="إحصائيات الوحدات" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-lg items-stretch">
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex items-center justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"إجمالي الوحدات"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-on-surface">
                    {"148"}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-md bg-sand flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    {"apartment"}
                  </span>
                </div>
              </article>
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex items-center justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"مؤجرة"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-success">
                    {"131"}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-md bg-success-100 flex items-center justify-center text-success">
                  <span className="material-symbols-outlined text-[20px]">
                    {"check_circle"}
                  </span>
                </div>
              </article>
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex items-center justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"شاغرة"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-on-surface">
                    {"17"}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-md bg-sand flex items-center justify-center text-on-surface-muted">
                  <span className="material-symbols-outlined text-[20px]">
                    {"door_open"}
                  </span>
                </div>
              </article>
              <article className="h-full bg-secondary-100/60 border border-secondary rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex items-center justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-secondary-700">
                    {"عقود تنتهي خلال 60 يوم"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-on-surface">
                    {"8"}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-md bg-secondary text-primary-700 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    {"event_upcoming"}
                  </span>
                </div>
              </article>
            </section>
            <section className="grid grid-cols-1 xl:grid-cols-12 gap-xl items-start">
              <aside className="xl:col-span-4 bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg min-w-0">
                <div className="flex items-start justify-between gap-md pb-md border-b border-outline">
                  <div className="flex items-center gap-md">
                    <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-md shrink-0">
                      <span data-design-text-token="headline-md">
                        {"كل"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                        {"كافيه ليالي"}
                      </h2>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                        {"G-03 · الدور الأرضي · مطاعم"}
                      </span>
                    </div>
                  </div>
                  <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm shrink-0">
                    {"نشط"}
                  </span>
                </div>
                <div className="flex flex-col gap-sm">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"مسؤول التواصل"}
                  </span>
                  <div className="p-md rounded-md bg-surface border border-outline flex flex-col gap-xs">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"سارة القحطاني · مدير الفرع"}
                    </span>
                    <div className="flex items-center gap-xs text-primary">
                      <span className="material-symbols-outlined text-[16px]">
                        {"call"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" dir="ltr" className="font-numeric text-numeric-md tabular-nums">
                        {"+966 50 834 2219"}
                      </span>
                    </div>
                    <div className="flex items-center gap-xs text-on-surface-muted">
                      <span className="material-symbols-outlined text-[16px]">
                        {"mail"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" dir="ltr" className="font-numeric text-body-sm">
                        {"sara@layali-cafe.sa"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-sm">
                  <div className="flex items-center justify-between">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"موقع الوحدة"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"الجناح الشرقي · البوابة 1"}
                    </span>
                  </div>
                  <div className="rounded-md bg-sand/60 border border-outline p-sm">
                    <svg className="w-full h-28" viewBox="0 0 320 110" fill="none" aria-label="مخطط موقع وحدة G-03">
                      <rect x="8" y="68" width="304" height="32" rx="4" className="fill-surface-raised stroke-outline"></rect>
                      {" "}
                      <text x="160" y="88" textAnchor="middle" className="fill-on-surface-muted font-body text-body-sm">
                        {"الممر الرئيسي — الدور الأرضي"}
                      </text>
                      <rect x="8" y="10" width="70" height="50" rx="4" className="fill-surface stroke-outline"></rect>
                      {" "}
                      <text x="43" y="40" textAnchor="middle" className="fill-on-surface-muted font-numeric text-body-sm">
                        {"G-01"}
                      </text>
                      {" "}
                      <rect x="84" y="10" width="70" height="50" rx="4" className="fill-surface stroke-outline"></rect>
                      {" "}
                      <text x="119" y="40" textAnchor="middle" className="fill-on-surface-muted font-numeric text-body-sm">
                        {"G-02"}
                      </text>
                      <rect x="160" y="10" width="76" height="50" rx="4" className="fill-primary stroke-secondary" strokeWidth="2"></rect>
                      {" "}
                      <text x="198" y="40" textAnchor="middle" className="fill-on-primary font-numeric text-body-sm">
                        {"G-03"}
                      </text>
                      {" "}
                      <circle cx="224" cy="20" r="4" className="fill-secondary"></circle>
                      {" "}
                      <rect x="242" y="10" width="70" height="50" rx="4" className="fill-surface stroke-outline"></rect>
                      {" "}
                      <text x="277" y="40" textAnchor="middle" className="fill-on-surface-muted font-numeric text-body-sm">
                        {"G-04"}
                      </text>
                    </svg>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-md p-md rounded-md bg-surface border border-outline">
                  <div className="flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"بداية العقد"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface">
                      {"15/02/2024"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"نهاية العقد"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface">
                      {"15/02/2027"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"المساحة"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface">
                      {"145 م²"}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-md">
                  <div role="tablist" aria-label="تفاصيل المستأجر" className="grid grid-cols-4 gap-xs p-xs rounded-md bg-sand border border-outline">
                    <button type="button" role="tab" aria-selected="true" data-tab="requests" className="tenant-tab h-[32px] rounded-sm bg-primary text-on-primary font-label text-body-sm">
                      {"الطلبات"}
                    </button>
                    {" "}
                    <button type="button" role="tab" aria-selected="false" data-tab="permits" className="tenant-tab h-[32px] rounded-sm text-on-surface-muted hover:text-on-surface font-body text-body-sm">
                      {"التصاريح"}
                    </button>
                    {" "}
                    <button type="button" role="tab" aria-selected="false" data-tab="violations" className="tenant-tab h-[32px] rounded-sm text-on-surface-muted hover:text-on-surface font-body text-body-sm">
                      {"المخالفات"}
                    </button>
                    {" "}
                    <button type="button" role="tab" aria-selected="false" data-tab="docs" className="tenant-tab h-[32px] rounded-sm text-on-surface-muted hover:text-on-surface font-body text-body-sm">
                      {"المستندات"}
                    </button>
                  </div>
                  <div id="tab-requests" className="tenant-panel flex flex-col gap-sm">
                    <div className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                      <div className="flex flex-col">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"انقطاع إنارة الواجهة"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                          {"#TK-1039 · اليوم 09:15"}
                        </span>
                      </div>
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-warning-100 text-warning font-body text-body-sm">
                        {"قيد التنفيذ"}
                      </span>
                    </div>
                    <div className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                      <div className="flex flex-col">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"تمديد ساعات العمل لنهاية الأسبوع"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                          {"#RQ-208 · أمس"}
                        </span>
                      </div>
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-success-100 text-success font-body text-body-sm">
                        {"معتمد"}
                      </span>
                    </div>
                  </div>
                  <div id="tab-permits" className="tenant-panel flex flex-col gap-sm" hidden>
                    <div className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                      <div className="flex flex-col">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"تصريح أعمال ليلية (تعديل ديكور)"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                          {"#PM-412 · 16/12/2026"}
                        </span>
                      </div>
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-success-100 text-success font-body text-body-sm">
                        {"ساري"}
                      </span>
                    </div>
                  </div>
                  <div id="tab-violations" className="tenant-panel flex flex-col gap-sm" hidden>
                    <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted p-md rounded-md bg-surface border border-outline text-center">
                      {"لا توجد مخالفات مسجلة على وحدة G-03."}
                    </p>
                  </div>
                  <div id="tab-docs" className="tenant-panel flex flex-col gap-sm" hidden>
                    <div className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                      <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                        {"عقد الإيجار الموحد 2024–2027"}
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[18px] text-primary">
                        {"description"}
                      </span>
                    </div>
                    <div className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                      <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                        {"شهادة الدفاع المدني"}
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[18px] text-primary">
                        {"verified"}
                      </span>
                    </div>
                  </div>
                </div>
              </aside>
              <div className="xl:col-span-8 bg-surface-raised border border-outline rounded-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] overflow-x-auto min-w-0">
                <table className="w-full text-right border-collapse">
                  <thead className="bg-sand border-b border-outline sticky top-0">
                    <tr className="h-[48px]">
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"الشعار والاسم التجاري"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"الوحدة"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"الدور"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"النشاط"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"نهاية العقد"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"الطلبات"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"المخالفات"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"الحالة"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"إجراء"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline">
                    <tr className="h-[52px] bg-primary-100/40 hover:bg-sand/70 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm shrink-0">
                            {"كل"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"كافيه ليالي"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"G-03"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"الأرضي"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"مطاعم"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"15/02/2027"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"2"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface-muted whitespace-nowrap">
                        {"0"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"نشط"}
                        </span>
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <button type="button" aria-label="عرض تفاصيل كافيه ليالي" className="inline-flex items-center justify-center w-8 h-8 rounded-sm text-primary hover:bg-sand">
                          <span className="material-symbols-outlined text-[18px]">
                            {"more_horiz"}
                          </span>
                        </button>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-warning-100 text-warning flex items-center justify-center font-body text-body-sm shrink-0">
                            {"أن"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"أزياء النخبة"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"B-14"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"الأول"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"أزياء"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"30/01/2027"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"1"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface-muted whitespace-nowrap">
                        {"0"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                          {"عقد ينتهي قريباً"}
                        </span>
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <button type="button" aria-label="عرض تفاصيل أزياء النخبة" className="inline-flex items-center justify-center w-8 h-8 rounded-sm text-on-surface-muted hover:text-primary hover:bg-sand">
                          <span className="material-symbols-outlined text-[18px]">
                            {"more_horiz"}
                          </span>
                        </button>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-primary-100 text-primary flex items-center justify-center font-body text-body-sm shrink-0">
                            {"تس"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"تكنو ستور"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"S-08"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"الثاني"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"إلكترونيات"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"10/09/2027"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface-muted whitespace-nowrap">
                        {"0"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"1"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"نشط"}
                        </span>
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <button type="button" aria-label="عرض تفاصيل تكنو ستور" className="inline-flex items-center justify-center w-8 h-8 rounded-sm text-on-surface-muted hover:text-primary hover:bg-sand">
                          <span className="material-symbols-outlined text-[18px]">
                            {"more_horiz"}
                          </span>
                        </button>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-error-100 text-error flex items-center justify-center font-body text-body-sm shrink-0">
                            {"مم"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"مطعم المذاق"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"F-08"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"الثاني"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"مطاعم"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"20/01/2027"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"3"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-error whitespace-nowrap">
                        {"2"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                          {"متأخر في السداد"}
                        </span>
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <button type="button" aria-label="عرض تفاصيل مطعم المذاق" className="inline-flex items-center justify-center w-8 h-8 rounded-sm text-on-surface-muted hover:text-primary hover:bg-sand">
                          <span className="material-symbols-outlined text-[18px]">
                            {"more_horiz"}
                          </span>
                        </button>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-sand text-on-surface flex items-center justify-center font-body text-body-sm shrink-0">
                            {"عم"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"عود ومسك"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"G-12"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"الأرضي"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"عطور"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"05/11/2027"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface-muted whitespace-nowrap">
                        {"0"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface-muted whitespace-nowrap">
                        {"0"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"نشط"}
                        </span>
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <button type="button" aria-label="عرض تفاصيل عود ومسك" className="inline-flex items-center justify-center w-8 h-8 rounded-sm text-on-surface-muted hover:text-primary hover:bg-sand">
                          <span className="material-symbols-outlined text-[18px]">
                            {"more_horiz"}
                          </span>
                        </button>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-info-100 text-info flex items-center justify-center font-body text-body-sm shrink-0">
                            {"صد"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"صيدلية الدواء"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"S-11"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"الأول"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"صحة"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"18/02/2027"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"1"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface-muted whitespace-nowrap">
                        {"0"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                          {"عقد ينتهي قريباً"}
                        </span>
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <button type="button" aria-label="عرض تفاصيل صيدلية الدواء" className="inline-flex items-center justify-center w-8 h-8 rounded-sm text-on-surface-muted hover:text-primary hover:bg-sand">
                          <span className="material-symbols-outlined text-[18px]">
                            {"more_horiz"}
                          </span>
                        </button>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-primary-500 text-on-primary flex items-center justify-center font-body text-body-sm shrink-0">
                            {"نخ"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"نادي الخطوات"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"B-22"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"الأول"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"رياضة"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"01/06/2028"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface-muted whitespace-nowrap">
                        {"0"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"1"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"نشط"}
                        </span>
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <button type="button" aria-label="عرض تفاصيل نادي الخطوات" className="inline-flex items-center justify-center w-8 h-8 rounded-sm text-on-surface-muted hover:text-primary hover:bg-sand">
                          <span className="material-symbols-outlined text-[18px]">
                            {"more_horiz"}
                          </span>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
