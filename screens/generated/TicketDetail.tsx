"use client";
// Generated from design/stitch/tk_1042_1/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const form = document.getElementById('comment-form');\n      const input = document.getElementById('comment-input');\n      const list = document.getElementById('timeline-list');\n      if (form && input && list) {\n        form.addEventListener('submit', function (e) {\n          e.preventDefault();\n          const text = input.value.trim();\n          if (!text) return;\n          const item = document.createElement('div');\n          item.className = 'flex items-start gap-md';\n          item.innerHTML =\n            '<div class=\"w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm shrink-0\">طم</div>' +\n            '<div class=\"flex-1 bg-surface border border-outline rounded-md p-md flex flex-col gap-xs\">' +\n              '<div class=\"flex items-center justify-between\">' +\n                '<span data-design-text-token=\"label-md\" class=\"font-label text-label-md text-on-surface\">طارق منصور</span>' +\n                '<span data-design-text-token=\"body-sm\" class=\"font-numeric text-body-sm tabular-nums text-on-surface-muted\">الآن</span>' +\n              '</div>' +\n              '<p data-design-text-token=\"body-sm\" class=\"font-body text-body-sm text-on-surface\"></p>' +\n            '</div>';\n          item.querySelector('p').textContent = text;\n          list.prepend(item);\n          input.value = '';\n        });\n      }\n    })();\n  ";

export default function TicketDetail() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full min-h-screen flex">
        <ConsoleSidebar />
        <div className="flex-1 min-w-0 min-h-screen flex flex-col justify-between">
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
          <main className="w-full max-w-[1440px] mx-auto px-xl py-xl flex flex-col gap-xl flex-1">
            <section className="flex flex-col gap-md">
              <Link href="/console/tickets" className="inline-flex items-center gap-xs text-primary hover:text-primary-500 font-label text-label-md w-fit transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]">
                  {"arrow_forward"}
                </span>
                {" "}
                <span data-design-text-token="label-md">
                  {"العودة إلى البلاغات والصيانة"}
                </span>
              </Link>
              <div className="flex flex-wrap items-center justify-between gap-md">
                <div className="flex flex-wrap items-center gap-md">
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums px-md py-xs rounded-md bg-sand border border-outline text-on-surface">
                    {"#TK-1042"}
                  </span>
                  <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                    {"تسريب مياه في السقف · محل B-14 · الدور الأرضي"}
                  </h1>
                </div>
                <span data-design-text-token="label-md" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-primary-100 text-primary font-label text-label-md">
                  {"قيد التنفيذ"}
                </span>
              </div>
            </section>
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
              <div className="lg:col-span-7 flex flex-col gap-xl min-w-0">
                <article className="bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
                  <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface-muted">
                    {"مسار حالة البلاغ"}
                  </h2>
                  <div className="grid grid-cols-5 gap-sm items-start">
                    <div className="flex flex-col items-center gap-xs text-center">
                      <div className="w-8 h-8 rounded-full bg-success text-surface-raised flex items-center justify-center">
                        <span className="material-symbols-outlined text-[18px]">
                          {"check"}
                        </span>
                      </div>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                        {"تم الاستلام"}
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-xs text-center">
                      <div className="w-8 h-8 rounded-full bg-success text-surface-raised flex items-center justify-center">
                        <span className="material-symbols-outlined text-[18px]">
                          {"check"}
                        </span>
                      </div>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                        {"تم التعيين"}
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-xs text-center">
                      <div className="w-8 h-8 rounded-full bg-primary text-on-primary ring-4 ring-secondary/40 flex items-center justify-center font-numeric text-body-sm tabular-nums">
                        {" 3 "}
                      </div>
                      <span data-design-text-token="label-md" className="font-label text-label-md text-primary">
                        {"قيد التنفيذ"}
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-xs text-center">
                      <div className="w-8 h-8 rounded-full bg-sand border border-outline text-on-surface-muted flex items-center justify-center font-numeric text-body-sm tabular-nums">
                        {" 4 "}
                      </div>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"تم الإصلاح"}
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-xs text-center">
                      <div className="w-8 h-8 rounded-full bg-sand border border-outline text-on-surface-muted flex items-center justify-center font-numeric text-body-sm tabular-nums">
                        {" 5 "}
                      </div>
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"مغلق"}
                      </span>
                    </div>
                  </div>
                </article>
                <article className="bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg">
                  <header className="flex items-center justify-between">
                    <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                      {"وصف البلاغ والصور المرفقة"}
                    </h2>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"3 صور"}
                    </span>
                  </header>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface text-pretty">
                    {" لاحظنا تسريباً مستمراً للمياه من السقف المستعار فوق ركن العرض الأمامي في محل B-14 منذ الساعة 09:30 صباحاً، مما تسبب في تجمع مياه على الأرضية الرخامية بالقرب من المدخل. تم وضع حاجز تحذيري مؤقت لحين وصول فريق الصيانة. "}
                  </p>
                  <div className="grid grid-cols-3 gap-md">
                    <div className="flex flex-col gap-xs">
                      <img src="/stitch/tk_1042_1/image_1.jpg" alt="صورة التسريب في السقف المستعار لمحل B-14" className="w-full h-36 object-cover rounded-md border border-outline" />
                      {" "}
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"السقف المستعار — 09:42"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <img src="/stitch/tk_1042_1/image_2.jpg" alt="صورة فحص أنابيب المياه المبردة أعلى السقف" className="w-full h-36 object-cover rounded-md border border-outline" />
                      {" "}
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"فتحة الصيانة — 10:14"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <img src="/stitch/tk_1042_1/image_3.jpg" alt="صورة تجمع المياه على أرضية المحل" className="w-full h-36 object-cover rounded-md border border-outline" />
                      {" "}
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"أرضية المدخل — 09:43"}
                      </span>
                    </div>
                  </div>
                </article>
                <article className="bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {"اتفاقية مستوى الخدمة (SLA)"}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
                    <div className="p-lg rounded-md bg-surface border border-outline flex flex-col gap-sm">
                      <div className="flex items-center justify-between">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"SLA الاستجابة"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"مستوفى"}
                        </span>
                      </div>
                      <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-success">
                        {"12 د"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"الحد الأقصى للاستجابة: 30 دقيقة"}
                      </span>
                    </div>
                    <div className="p-lg rounded-md bg-surface border border-outline flex flex-col gap-sm">
                      <div className="flex items-center justify-between">
                        <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                          {"SLA الحل والإغلاق"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                          {"معرض للخطر"}
                        </span>
                      </div>
                      <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-warning">
                        {"01:12:40"}
                      </span>
                      <div className="w-full h-2 rounded-full bg-sand overflow-hidden">
                        <div className="w-3/4 h-full bg-secondary rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-wrap items-center justify-between gap-lg">
                  <div className="flex items-center gap-md">
                    <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md shrink-0">
                      <span data-design-text-token="label-md">
                        {"أس"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"أحمد السعيد"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"فني سباكة وتكييف أول · الوردية الصباحية"}
                      </span>
                      <div className="inline-flex items-center gap-xs text-primary">
                        <span className="material-symbols-outlined text-[16px]">
                          {"call"}
                        </span>
                        {" "}
                        <span data-design-text-token="numeric-md" dir="ltr" className="font-numeric text-numeric-md tabular-nums">
                          {"+966 55 412 8890"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" type="button" className="inline-flex items-center justify-center gap-sm h-[44px] px-lg rounded-md bg-surface-raised text-primary border border-outline font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <span className="material-symbols-outlined text-[18px]">
                      {"swap_horiz"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md">
                      {"إعادة تعيين"}
                    </span>
                  </button>
                </article>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-xl min-w-0">
                <article className="bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {"تفاصيل البلاغ"}
                  </h2>
                  <dl className="flex flex-col divide-y divide-outline">
                    <div className="py-sm first:pt-0 flex items-center justify-between gap-md">
                      <dt data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"التصنيف"}
                      </dt>
                      <dd>
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-sand text-on-surface font-body text-body-sm">
                          {"سباكة"}
                        </span>
                      </dd>
                    </div>
                    <div className="py-sm flex items-center justify-between gap-md">
                      <dt data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"الأولوية"}
                      </dt>
                      <dd>
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                          {"عاجل"}
                        </span>
                      </dd>
                    </div>
                    <div className="py-sm flex items-center justify-between gap-md">
                      <dt data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"المبلّغ"}
                      </dt>
                      <dd data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"نورة العتيبي · محل B-14 (أزياء النخبة)"}
                      </dd>
                    </div>
                    <div className="py-sm flex items-center justify-between gap-md">
                      <dt data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"المصدر"}
                      </dt>
                      <dd data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                        {"تطبيق المستأجر"}
                      </dd>
                    </div>
                    <div className="py-sm last:pb-0 flex items-center justify-between gap-md">
                      <dt data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"تاريخ الفتح"}
                      </dt>
                      <dd data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface">
                        {"16/12/2026 · 09:45"}
                      </dd>
                    </div>
                  </dl>
                </article>
                <article className="bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
                  <header className="flex items-center justify-between">
                    <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                      {"المواد المستخدمة"}
                    </h2>
                    <button type="button" className="inline-flex items-center gap-xs font-label text-label-md text-primary hover:text-primary-500">
                      <span className="material-symbols-outlined text-[18px]">
                        {"add"}
                      </span>
                      {" "}
                      <span data-design-text-token="label-md">
                        {"إضافة مادة"}
                      </span>
                    </button>
                  </header>
                  <ul className="flex flex-col divide-y divide-outline">
                    <li className="py-sm first:pt-0 flex items-center justify-between gap-md">
                      <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                        {"جلبة عزل ماسورة مياه مبردة"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted">
                        {"2 قطعة"}
                      </span>
                    </li>
                    <li className="py-sm flex items-center justify-between gap-md">
                      <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                        {"مانع تسرب سيليكون حراري"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted">
                        {"1 عبوة"}
                      </span>
                    </li>
                    <li className="py-sm last:pb-0 flex items-center justify-between gap-md">
                      <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                        {"شريط لحام عازل مقاوم للرطوبة"}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted">
                        {"1 لفة"}
                      </span>
                    </li>
                  </ul>
                </article>
                <article className="bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg">
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                    {"سجل النشاط والتعليقات"}
                  </h2>
                  <div id="timeline-list" className="flex flex-col gap-md">
                    <div className="flex items-start gap-md">
                      <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm shrink-0">
                        {"أس"}
                      </div>
                      <div className="flex-1 bg-surface border border-outline rounded-md p-md flex flex-col gap-xs">
                        <div className="flex items-center justify-between">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"أحمد السعيد"}
                          </span>
                          {" "}
                          <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                            {"10:32"}
                          </span>
                        </div>
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                          {"تم تحديد مصدر التسريب في وصلة الصرف فوق السقف المستعار وجارٍ استبدال الجلبة العازلة."}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-md">
                      <div className="w-8 h-8 rounded-full bg-sand text-on-surface flex items-center justify-center font-body text-body-sm shrink-0">
                        {"نع"}
                      </div>
                      <div className="flex-1 bg-surface border border-outline rounded-md p-md flex flex-col gap-xs">
                        <div className="flex items-center justify-between">
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"نورة العتيبي (المستأجر)"}
                          </span>
                          {" "}
                          <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                            {"10:05"}
                          </span>
                        </div>
                        <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                          {"شكراً لسرعة الاستجابة، الفني متواجد حالياً داخل المحل."}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-md">
                      <div className="w-8 h-8 rounded-full bg-primary-100 text-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[18px]">
                          {"person_add"}
                        </span>
                      </div>
                      <div className="flex flex-col gap-xs">
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                          {"تم تعيين الفني أحمد السعيد للبلاغ"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                          {"09:57"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <form id="comment-form" className="flex items-center gap-sm pt-sm border-t border-outline">
                    <input id="comment-input" type="text" placeholder="أضف تعليقاً" className="flex-1 h-[44px] px-md rounded-md bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md transition-colors duration-state-change focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                    {" "}
                    <button type="submit" aria-label="إرسال التعليق" className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-md bg-primary text-on-primary hover:bg-primary-500 transition-colors duration-state-change shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        {"send"}
                      </span>
                    </button>
                  </form>
                </article>
              </div>
            </section>
          </main>
          <footer className="w-full bg-surface-raised border-t border-outline px-xl py-md">
            <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between gap-md">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"آخر تحديث: اليوم 10:32"}
              </span>
              <div className="flex items-center gap-md">
                <button data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" type="button" className="inline-flex items-center justify-center gap-sm h-[44px] px-lg rounded-md bg-surface-raised text-primary border border-outline font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <span data-design-text-token="label-md">
                    {"تصعيد"}
                  </span>
                </button>
                <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="inline-flex items-center justify-center gap-sm h-[44px] px-lg rounded-md bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <span data-design-text-token="label-md">
                    {"إغلاق البلاغ"}
                  </span>
                </button>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
