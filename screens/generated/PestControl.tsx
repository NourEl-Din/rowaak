"use client";
// Generated from design/stitch/_17/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const approveBtn = document.getElementById('btn-approve-treatment');\n      const statusBadge = document.getElementById('treatment-status');\n      approveBtn.addEventListener('click', () => {\n        statusBadge.textContent = 'تم الاعتماد';\n        statusBadge.classList.remove('bg-warning-100', 'text-warning');\n        statusBadge.classList.add('bg-success-100', 'text-success');\n      });\n    })();\n  ";

export default function PestControl() {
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
              <div className="flex items-center gap-lg">
                <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                  {"مكافحة الحشرات"}
                </h1>
                <div className="flex items-center gap-xs bg-surface-raised border border-outline rounded-md p-xs">
                  <button type="button" aria-label="الشهر السابق" className="w-8 h-8 rounded-sm flex items-center justify-center text-on-surface hover:bg-sand">
                    <span className="material-symbols-outlined text-[18px]">
                      {"chevron_right"}
                    </span>
                  </button>
                  {" "}
                  <span data-design-text-token="label-md" className="px-sm font-label text-label-md text-on-surface">
                    {"ديسمبر 2026"}
                  </span>
                  {" "}
                  <button type="button" aria-label="الشهر التالي" className="w-8 h-8 rounded-sm flex items-center justify-center text-on-surface hover:bg-sand">
                    <span className="material-symbols-outlined text-[18px]">
                      {"chevron_left"}
                    </span>
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-sm">
                <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-warning-100 text-warning">
                  <span className="w-2 h-2 rounded-full bg-warning"></span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"ردهة المطاعم"}
                  </span>
                </span>
                {" "}
                <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-info-100 text-info">
                  <span className="w-2 h-2 rounded-full bg-info"></span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"الممرات"}
                  </span>
                </span>
                {" "}
                <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-error-100 text-error">
                  <span className="w-2 h-2 rounded-full bg-error"></span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"غرف النفايات"}
                  </span>
                </span>
                {" "}
                <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-100 text-success">
                  <span className="w-2 h-2 rounded-full bg-success"></span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm">
                    {"المصارف"}
                  </span>
                </span>
              </div>
            </section>
            <div className="grid grid-cols-12 gap-xl items-start">
              <section className="col-span-12 xl:col-span-8 bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
                <div className="flex items-center justify-between">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {"جدول المعالجات الوقائية الشهري"}
                  </h2>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                    {"14 معالجة مجدولة"}
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-xs border-b border-outline pb-sm text-center">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"السبت"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"الأحد"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"الإثنين"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"الثلاثاء"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"الأربعاء"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"الخميس"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"الجمعة"}
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-xs">
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"1"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"2"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-warning-100 text-warning font-body text-body-sm">
                      {"ردهة المطاعم"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"3"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"4"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-error-100 text-error font-body text-body-sm">
                      {"غرف النفايات"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"5"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"6"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-info-100 text-info font-body text-body-sm">
                      {"الممرات"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"7"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"8"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-success-100 text-success font-body text-body-sm">
                      {"المصارف B1"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"9"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"10"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-warning-100 text-warning font-body text-body-sm">
                      {"ردهة المطاعم"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"11"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-error-100 text-error font-body text-body-sm">
                      {"غرف النفايات"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"12"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"13"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-info-100 text-info font-body text-body-sm">
                      {"الممرات"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"14"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"15"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-success-100 text-success font-body text-body-sm">
                      {"المصارف G"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"16"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-sand border-2 border-primary flex flex-col gap-xs">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-primary tabular-nums">
                        {"17"}
                      </span>
                      {" "}
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                    </div>
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-warning-100 text-warning font-body text-body-sm">
                      {"مطاعم F-02"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"18"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-error-100 text-error font-body text-body-sm">
                      {"غرف النفايات"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"19"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"20"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-info-100 text-info font-body text-body-sm">
                      {"الممرات"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"21"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"22"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-success-100 text-success font-body text-body-sm">
                      {"المصارف B2"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"23"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"24"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-warning-100 text-warning font-body text-body-sm">
                      {"ردهة المطاعم"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"25"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-error-100 text-error font-body text-body-sm">
                      {"غرف النفايات"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"26"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"27"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-info-100 text-info font-body text-body-sm">
                      {"الممرات"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"28"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"29"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-success-100 text-success font-body text-body-sm">
                      {"المصارف G"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"30"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface border border-outline/60 flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"31"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="px-xs py-xs rounded-sm bg-warning-100 text-warning font-body text-body-sm">
                      {"ردهة المطاعم"}
                    </span>
                  </div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface/40 border border-outline/30"></div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface/40 border border-outline/30"></div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface/40 border border-outline/30"></div>
                  <div className="min-h-[92px] p-sm rounded-md bg-surface/40 border border-outline/30"></div>
                </div>
              </section>
              <aside className="col-span-12 xl:col-span-4 flex flex-col gap-xl">
                <section className="bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
                  <div className="flex items-center justify-between gap-sm">
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-primary tabular-nums">
                      {"#PC-214"}
                    </span>
                    {" "}
                    <span id="treatment-status" data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                      {"بانتظار تحقق الجودة"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                      {"معالجة وقائية — ردهة المطاعم"}
                    </h2>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                      {"17 ديسمبر 2026 · 02:00 ص"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-sm pt-sm border-t border-outline">
                    <div className="flex items-center justify-between gap-sm">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"المنطقة"}
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"ردهة المطاعم F-01 إلى F-12"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-sm">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"المقاول / الفني"}
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"شركة النخيل · م. سامح رشوان"}
                      </span>
                    </div>
                  </div>
                  <div className="p-md rounded-md bg-sand border border-outline flex flex-col gap-xs">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"المواد المعتمدة المستخدمة"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                      {"• دلتامثرين 2.5% (مرخص بلدياً)"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                      {"• جل طُعم حيوي آمن للمناطق الغذائية"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-sm">
                    <div className="flex flex-col gap-xs">
                      <img src="/stitch/_17/image_1.jpg" alt="قبل المعالجة #PC-214" className="w-full h-28 object-cover rounded-md border border-outline" />
                      {" "}
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted text-center">
                        {"قبل المعالجة"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <img src="/stitch/_17/image_2.jpg" alt="بعد المعالجة #PC-214" className="w-full h-28 object-cover rounded-md border border-outline" />
                      {" "}
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-success text-center">
                        {"بعد المعالجة"}
                      </span>
                    </div>
                  </div>
                  <button id="btn-approve-treatment" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="w-full h-[44px] px-lg rounded-md bg-primary text-on-primary flex items-center justify-center gap-sm hover:bg-primary-500 transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[18px]">
                      {"verified"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md" className="font-label text-label-md">
                      {"اعتماد"}
                    </span>
                  </button>
                </section>
                <section className="bg-surface-raised border border-outline rounded-lg p-xl shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
                  <div className="flex items-center justify-between">
                    <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"بلاغات طارئة متفرقة"}
                    </h2>
                    <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm tabular-nums">
                      {"3 بلاغات"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-sm">
                    <article className="p-md rounded-md bg-surface border border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between">
                        <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-primary tabular-nums">
                          {"#PC-908"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                          {"عاجل"}
                        </span>
                      </div>
                      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                        {"رصد حشرات قرب مصرف مطبخ G-08"}
                      </p>
                    </article>
                    <article className="p-md rounded-md bg-surface border border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between">
                        <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-primary tabular-nums">
                          {"#PC-905"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                          {"عالي"}
                        </span>
                      </div>
                      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                        {"معالجة موضعية — غرفة النفايات B2"}
                      </p>
                    </article>
                    <article className="p-md rounded-md bg-surface border border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between">
                        <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-primary tabular-nums">
                          {"#PC-901"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"مغلق"}
                        </span>
                      </div>
                      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                        {"فحص مصيدة الممر الشرقي"}
                      </p>
                    </article>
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
