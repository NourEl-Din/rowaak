// Based on design/stitch/_2 (generated), with live counts, critical tickets and activity from the demo store.
import { AttendanceOf, PendingPermits } from "@/components/live/AttendanceLive";
import { OpenCount, CriticalCount, CriticalRows, ActivityRows } from "@/components/live/DashboardLive";
import Link from "next/link";
import ConsoleSidebar from "@/components/ConsoleSidebar";

export default function Dashboard() {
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
            <section className="flex flex-col gap-lg">
              <div className="flex flex-wrap items-center justify-between gap-md">
                <div className="flex items-baseline gap-md">
                  <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                    {"صباح الخير"}
                  </h1>
                  <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted">
                    {"طارق — نظرة عامة على تشغيل مول النخيل"}
                  </span>
                </div>
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted">
                  {"الأربعاء، 16 ديسمبر 2026"}
                </span>
              </div>
              <div role="alert" className="w-full rounded-lg bg-error-100 border border-error/30 px-lg py-md flex flex-wrap items-center justify-between gap-md">
                <div className="flex items-center gap-md">
                  <span className="material-symbols-outlined text-[22px] text-error" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {"warning"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md" className="font-label text-label-md text-error">
                    {"3 بلاغات تخطت وقت الاستجابة"}
                  </span>
                </div>
                <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="inline-flex items-center justify-center gap-sm h-[36px] px-lg rounded-md bg-error text-surface-raised font-label text-label-md transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error">
                  <span data-design-text-token="label-md">
                    {"عرض"}
                  </span>
                </button>
              </div>
            </section>
            <section aria-label="المؤشرات الرئيسية" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-xl items-stretch">
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-md">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-muted">
                    {"التزام SLA"}
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[20px] text-secondary">
                    {"verified"}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-md">
                  <div className="flex flex-col gap-xs">
                    <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-on-surface">
                      {"94%"}
                    </span>
                    <div className="inline-flex items-center gap-xs text-success">
                      <span className="material-symbols-outlined text-[16px]">
                        {"arrow_upward"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums">
                        {"+2% عن أمس"}
                      </span>
                    </div>
                  </div>
                  <svg className="w-24 h-10 text-secondary shrink-0" viewBox="0 0 96 40" fill="none" aria-hidden="true">
                    <polyline points="4,32 18,28 32,30 48,20 64,22 80,12 92,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></polyline>
                    {" "}
                    <circle cx="92" cy="8" r="3" fill="currentColor"></circle>
                  </svg>
                </div>
              </article>
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-md">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-muted">
                    {"بلاغات مفتوحة"}
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[20px] text-primary">
                    {"confirmation_number"}
                  </span>
                </div>
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-on-surface">
                    <OpenCount />
                  </span>
                  <div className="inline-flex items-center gap-xs text-on-surface-muted">
                    <span className="material-symbols-outlined text-[16px] text-success">
                      {"arrow_downward"}
                    </span>
                    {" "}
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums">
                      {"-4 عن أمس"}
                    </span>
                  </div>
                </div>
              </article>
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-md">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-muted">
                    {"الحضور اليوم"}
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[20px] text-primary">
                    {"groups"}
                  </span>
                </div>
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-on-surface">
                    <AttendanceOf />
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"92.8% نسبة الحضور الفعلي"}
                  </span>
                </div>
              </article>
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-md">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface-muted">
                    {"طلبات بانتظار الموافقة"}
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[20px] text-warning">
                    {"pending_actions"}
                  </span>
                </div>
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-on-surface">
                    <PendingPermits />
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"4 تصاريح أعمال ليلية"}
                  </span>
                </div>
              </article>
            </section>
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
              <article className="lg:col-span-7 h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg">
                <header className="flex items-center justify-between">
                  <div className="flex items-center gap-sm">
                    <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                      {"بلاغات حرجة"}
                    </h2>
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums px-sm rounded-full bg-sand text-on-surface-muted">
                      <CriticalCount />
                    </span>
                  </div>
                  <Link href="/console/tickets" className="font-label text-label-md text-primary hover:text-primary-500 transition-colors duration-state-change">
                    <span data-design-text-token="label-md">
                      {"كل البلاغات"}
                    </span>
                  </Link>
                </header>
                <div className="flex flex-col divide-y divide-outline">
                  <CriticalRows />
                  <div className="py-md first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-md">
                    <div className="flex items-center gap-md min-w-0">
                      <div className="w-10 h-10 rounded-md bg-sand flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">
                          {"ac_unit"}
                        </span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"عطل وحدة التكييف المركزية"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"B-14 · أزياء النخبة"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-lg shrink-0">
                      <div className="flex items-center gap-sm">
                        <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"أس"}
                        </div>
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"أحمد السعيد"}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-xs min-w-[120px]">
                        <span data-design-text-token="label-md" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-error-100 text-error font-label text-label-md tabular-nums">
                          {"متجاوز +24د"}
                        </span>
                        <div className="w-24 h-1 rounded-full bg-sand overflow-hidden">
                          <div className="w-full h-full bg-error rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="py-md flex flex-wrap items-center justify-between gap-md">
                    <div className="flex items-center gap-md min-w-0">
                      <div className="w-10 h-10 rounded-md bg-sand flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">
                          {"elevator"}
                        </span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"توقف مصعد البوابة الشرقية"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"E-02 · بهو البوابة 2"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-lg shrink-0">
                      <div className="flex items-center gap-sm">
                        <div className="w-7 h-7 rounded-full bg-primary-500 text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"خح"}
                        </div>
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"خالد الحربي"}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-xs min-w-[120px]">
                        <span data-design-text-token="label-md" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-error-100 text-error font-label text-label-md tabular-nums">
                          {"متجاوز +12د"}
                        </span>
                        <div className="w-24 h-1 rounded-full bg-sand overflow-hidden">
                          <div className="w-full h-full bg-error rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="py-md flex flex-wrap items-center justify-between gap-md">
                    <div className="flex items-center gap-md min-w-0">
                      <div className="w-10 h-10 rounded-md bg-sand flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">
                          {"electrical_services"}
                        </span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"انقطاع إنارة الواجهة الرئيسية"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"G-03 · مقهى الرواق"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-lg shrink-0">
                      <div className="flex items-center gap-sm">
                        <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"مف"}
                        </div>
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"محمود فتحي"}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-xs min-w-[120px]">
                        <span data-design-text-token="label-md" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-warning-100 text-warning font-label text-label-md tabular-nums">
                          {"معرض للخطر 18د"}
                        </span>
                        <div className="w-24 h-1 rounded-full bg-sand overflow-hidden">
                          <div className="w-4/5 h-full bg-secondary rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="py-md flex flex-wrap items-center justify-between gap-md">
                    <div className="flex items-center gap-md min-w-0">
                      <div className="w-10 h-10 rounded-md bg-sand flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">
                          {"plumbing"}
                        </span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"تسرب مياه في منطقة المطاعم"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"F-08 · مطعم المذاق"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-lg shrink-0">
                      <div className="flex items-center gap-sm">
                        <div className="w-7 h-7 rounded-full bg-primary-500 text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"سد"}
                        </div>
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"سالم الدوسري"}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-xs min-w-[120px]">
                        <span data-design-text-token="label-md" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-warning-100 text-warning font-label text-label-md tabular-nums">
                          {"معرض للخطر 25د"}
                        </span>
                        <div className="w-24 h-1 rounded-full bg-sand overflow-hidden">
                          <div className="w-3/4 h-full bg-secondary rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="py-md last:pb-0 flex flex-wrap items-center justify-between gap-md">
                    <div className="flex items-center gap-md min-w-0">
                      <div className="w-10 h-10 rounded-md bg-sand flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">
                          {"door_front"}
                        </span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"فحص قفل مخرج الطوارئ"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"S-11 · صيدلية الدواء"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-lg shrink-0">
                      <div className="flex items-center gap-sm">
                        <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"عش"}
                        </div>
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"عمر الشريف"}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-xs min-w-[120px]">
                        <span data-design-text-token="label-md" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-100 text-success font-label text-label-md tabular-nums">
                          {"في الوقت 1س 40د"}
                        </span>
                        <div className="w-24 h-1 rounded-full bg-sand overflow-hidden">
                          <div className="w-2/5 h-full bg-secondary rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
              <article className="lg:col-span-5 h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-lg">
                <header className="flex flex-wrap items-center justify-between gap-sm">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {"حضور الورديات"}
                  </h2>
                  <div className="flex items-center gap-md">
                    <span className="inline-flex items-center gap-xs text-body-sm text-on-surface-muted">
                      <span className="w-2.5 h-2.5 rounded-full bg-success"></span>
                      {" "}
                      <span data-design-text-token="body-sm">
                        {"حاضر"}
                      </span>
                    </span>
                    {" "}
                    <span className="inline-flex items-center gap-xs text-body-sm text-on-surface-muted">
                      <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                      {" "}
                      <span data-design-text-token="body-sm">
                        {"متأخر"}
                      </span>
                    </span>
                    {" "}
                    <span className="inline-flex items-center gap-xs text-body-sm text-on-surface-muted">
                      <span className="w-2.5 h-2.5 rounded-full bg-error"></span>
                      {" "}
                      <span data-design-text-token="body-sm">
                        {"غائب"}
                      </span>
                    </span>
                  </div>
                </header>
                <div className="flex flex-col gap-xl my-auto">
                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"نظافة"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted">
                        {"54 / 58"}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-sand overflow-hidden flex">
                      <div className="h-full bg-success" style={{ width: "86%" }} title="حاضر: 50"></div>
                      <div className="h-full bg-secondary" style={{ width: "7%" }} title="متأخر: 4"></div>
                      <div className="h-full bg-error" style={{ width: "7%" }} title="غائب: 4"></div>
                    </div>
                    <div className="flex items-center gap-lg text-body-sm text-on-surface-muted font-numeric tabular-nums">
                      <span>
                        {"حاضر: 50"}
                      </span>
                      {" "}
                      <span>
                        {"متأخر: 4"}
                      </span>
                      {" "}
                      <span>
                        {"غائب: 4"}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"أمن"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted">
                        {"46 / 48"}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-sand overflow-hidden flex">
                      <div className="h-full bg-success" style={{ width: "92%" }} title="حاضر: 44"></div>
                      <div className="h-full bg-secondary" style={{ width: "4%" }} title="متأخر: 2"></div>
                      <div className="h-full bg-error" style={{ width: "4%" }} title="غائب: 2"></div>
                    </div>
                    <div className="flex items-center gap-lg text-body-sm text-on-surface-muted font-numeric tabular-nums">
                      <span>
                        {"حاضر: 44"}
                      </span>
                      {" "}
                      <span>
                        {"متأخر: 2"}
                      </span>
                      {" "}
                      <span>
                        {"غائب: 2"}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"صيانة"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted">
                        {"42 / 46"}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-sand overflow-hidden flex">
                      <div className="h-full bg-success" style={{ width: "83%" }} title="حاضر: 38"></div>
                      <div className="h-full bg-secondary" style={{ width: "9%" }} title="متأخر: 4"></div>
                      <div className="h-full bg-error" style={{ width: "8%" }} title="غائب: 4"></div>
                    </div>
                    <div className="flex items-center gap-lg text-body-sm text-on-surface-muted font-numeric tabular-nums">
                      <span>
                        {"حاضر: 38"}
                      </span>
                      {" "}
                      <span>
                        {"متأخر: 4"}
                      </span>
                      {" "}
                      <span>
                        {"غائب: 4"}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"خدمة عملاء"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted">
                        {"40 / 44"}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-sand overflow-hidden flex">
                      <div className="h-full bg-success" style={{ width: "84%" }} title="حاضر: 37"></div>
                      <div className="h-full bg-secondary" style={{ width: "7%" }} title="متأخر: 3"></div>
                      <div className="h-full bg-error" style={{ width: "9%" }} title="غائب: 4"></div>
                    </div>
                    <div className="flex items-center gap-lg text-body-sm text-on-surface-muted font-numeric tabular-nums">
                      <span>
                        {"حاضر: 37"}
                      </span>
                      {" "}
                      <span>
                        {"متأخر: 3"}
                      </span>
                      {" "}
                      <span>
                        {"غائب: 4"}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </section>
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
              <article className="lg:col-span-7 h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col justify-between gap-lg">
                <header className="flex flex-wrap items-center justify-between gap-md">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {"البلاغات خلال 7 أيام"}
                  </h2>
                  <div className="flex items-center gap-lg">
                    <span className="inline-flex items-center gap-xs text-body-sm text-on-surface-muted">
                      <span className="w-3 h-1 rounded-full bg-primary"></span>
                      {" "}
                      <span data-design-text-token="body-sm">
                        {"مفتوحة"}
                      </span>
                    </span>
                    {" "}
                    <span className="inline-flex items-center gap-xs text-body-sm text-on-surface-muted">
                      <span className="w-3 h-1 rounded-full bg-secondary"></span>
                      {" "}
                      <span data-design-text-token="body-sm">
                        {"مغلقة"}
                      </span>
                    </span>
                  </div>
                </header>
                <div className="w-full">
                  <svg className="w-full h-56" viewBox="0 0 640 210" fill="none" aria-label="رسم بياني خطي للبلاغات المفتوحة والمغلقة خلال 7 أيام">
                    <line x1="40" y1="20" x2="620" y2="20" className="stroke-outline" strokeWidth="1" strokeDasharray="4 4"></line>
                    {" "}
                    <line x1="40" y1="65" x2="620" y2="65" className="stroke-outline" strokeWidth="1" strokeDasharray="4 4"></line>
                    {" "}
                    <line x1="40" y1="110" x2="620" y2="110" className="stroke-outline" strokeWidth="1" strokeDasharray="4 4"></line>
                    {" "}
                    <line x1="40" y1="155" x2="620" y2="155" className="stroke-outline" strokeWidth="1"></line>
                    <text x="12" y="24" className="fill-on-surface-muted font-numeric text-body-sm">
                      {"40"}
                    </text>
                    {" "}
                    <text x="12" y="69" className="fill-on-surface-muted font-numeric text-body-sm">
                      {"30"}
                    </text>
                    {" "}
                    <text x="12" y="114" className="fill-on-surface-muted font-numeric text-body-sm">
                      {"20"}
                    </text>
                    {" "}
                    <text x="12" y="159" className="fill-on-surface-muted font-numeric text-body-sm">
                      {"10"}
                    </text>
                    <polyline points="70,88 158,64 246,74 334,48 422,78 510,56 598,82" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></polyline>
                    {" "}
                    <circle cx="70" cy="88" r="4" className="fill-primary"></circle>
                    {" "}
                    <circle cx="158" cy="64" r="4" className="fill-primary"></circle>
                    {" "}
                    <circle cx="246" cy="74" r="4" className="fill-primary"></circle>
                    {" "}
                    <circle cx="334" cy="48" r="4" className="fill-primary"></circle>
                    {" "}
                    <circle cx="422" cy="78" r="4" className="fill-primary"></circle>
                    {" "}
                    <circle cx="510" cy="56" r="4" className="fill-primary"></circle>
                    {" "}
                    <circle cx="598" cy="82" r="4" className="fill-primary"></circle>
                    <polyline points="70,104 158,82 246,68 334,62 422,68 510,44 598,58" className="stroke-secondary" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></polyline>
                    {" "}
                    <circle cx="70" cy="104" r="4" className="fill-secondary"></circle>
                    {" "}
                    <circle cx="158" cy="82" r="4" className="fill-secondary"></circle>
                    {" "}
                    <circle cx="246" cy="68" r="4" className="fill-secondary"></circle>
                    {" "}
                    <circle cx="334" cy="62" r="4" className="fill-secondary"></circle>
                    {" "}
                    <circle cx="422" cy="68" r="4" className="fill-secondary"></circle>
                    {" "}
                    <circle cx="510" cy="44" r="4" className="fill-secondary"></circle>
                    {" "}
                    <circle cx="598" cy="58" r="4" className="fill-secondary"></circle>
                    <text x="58" y="185" className="fill-on-surface-muted font-numeric text-body-sm">
                      {"10/12"}
                    </text>
                    {" "}
                    <text x="146" y="185" className="fill-on-surface-muted font-numeric text-body-sm">
                      {"11/12"}
                    </text>
                    {" "}
                    <text x="234" y="185" className="fill-on-surface-muted font-numeric text-body-sm">
                      {"12/12"}
                    </text>
                    {" "}
                    <text x="322" y="185" className="fill-on-surface-muted font-numeric text-body-sm">
                      {"13/12"}
                    </text>
                    {" "}
                    <text x="410" y="185" className="fill-on-surface-muted font-numeric text-body-sm">
                      {"14/12"}
                    </text>
                    {" "}
                    <text x="498" y="185" className="fill-on-surface-muted font-numeric text-body-sm">
                      {"15/12"}
                    </text>
                    {" "}
                    <text x="586" y="185" className="fill-on-surface-muted font-numeric text-body-sm">
                      {"16/12"}
                    </text>
                  </svg>
                </div>
              </article>
              <article className="lg:col-span-5 h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg">
                <header className="flex items-center justify-between">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {"نشاط اليوم"}
                  </h2>
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"مباشر"}
                  </span>
                </header>
                <div className="flex flex-col gap-lg">
                  <ActivityRows />
                  <div className="flex items-start gap-md">
                    <div className="w-8 h-8 rounded-full bg-success-100 text-success flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">
                        {"check_circle"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                        {"تم اعتماد تصريح أعمال ليلية لمحل G-03"}
                      </p>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"طارق منصور · منذ 10 دقائق"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-md">
                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">
                        {"engineering"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                        {"تم تعيين الفني أحمد السعيد لبلاغ وحدة B-14"}
                      </p>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"مشرف الصيانة · منذ 22 دقيقة"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-md">
                    <div className="w-8 h-8 rounded-full bg-error-100 text-error flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">
                        {"gavel"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                        {"تسجيل مخالفة إشغال ممر خدمة لوحدة A-05"}
                      </p>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"دورية الأمن · منذ 45 دقيقة"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-md">
                    <div className="w-8 h-8 rounded-full bg-secondary-100 text-warning flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">
                        {"inventory_2"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                        {"تحديث حالة بلاغ وحدة F-08 إلى بانتظار قطع غيار"}
                      </p>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"سالم الدوسري · منذ ساعة"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-md">
                    <div className="w-8 h-8 rounded-full bg-info-100 text-info flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]">
                        {"badge"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                        {"اكتمال تسجيل حضور فريق الأمن للوردية الصباحية"}
                      </p>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"النظام · 08:15"}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
