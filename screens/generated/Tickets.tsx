// Generated from design/stitch/_3/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import ConsoleSidebar from "@/components/ConsoleSidebar";

export default function Tickets() {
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
          <main className="w-full max-w-[1440px] mx-auto px-xl py-xl flex flex-col gap-lg">
            <section className="flex flex-wrap items-center justify-between gap-md">
              <div className="flex items-center gap-md">
                <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                  {"البلاغات والصيانة"}
                </h1>
              </div>
              <div className="flex items-center gap-md">
                <div role="group" aria-label="طريقة العرض" className="inline-flex items-center p-xs rounded-md bg-sand border border-outline gap-xs">
                  <button type="button" className="inline-flex items-center gap-xs h-[36px] px-md rounded-sm text-on-surface-muted hover:text-on-surface font-label text-label-md transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[18px]">
                      {"view_list"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md">
                      {"قائمة"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" aria-pressed="true" className="inline-flex items-center gap-xs h-[36px] px-md rounded-sm bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[18px]">
                      {"view_kanban"}
                    </span>
                    {" "}
                    <span data-design-text-token="label-md">
                      {"لوحة"}
                    </span>
                  </button>
                </div>
                <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center justify-center gap-sm h-[44px] px-lg rounded-md bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {"add"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md">
                    {"بلاغ جديد"}
                  </span>
                </button>
              </div>
            </section>
            <section className="flex flex-col gap-md">
              <div className="flex flex-wrap items-center justify-between gap-md">
                <div className="flex flex-wrap items-center gap-sm">
                  <button type="button" className="inline-flex items-center h-[36px] px-lg rounded-full bg-primary text-on-primary font-label text-label-md">
                    <span data-design-text-token="label-md">
                      {"الكل"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" className="inline-flex items-center gap-xs h-[36px] px-lg rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand font-label text-label-md transition-colors duration-state-change">
                    <span data-design-text-token="label-md">
                      {"عاجل"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" className="inline-flex items-center gap-xs h-[36px] px-lg rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand font-label text-label-md transition-colors duration-state-change">
                    <span data-design-text-token="label-md">
                      {"متأخرة"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" className="inline-flex items-center gap-xs h-[36px] px-lg rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand font-label text-label-md transition-colors duration-state-change">
                    <span data-design-text-token="label-md">
                      {"بلاغاتي"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" className="inline-flex items-center gap-xs h-[36px] px-lg rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand font-label text-label-md transition-colors duration-state-change">
                    <span data-design-text-token="label-md">
                      {"حسب الفئة ▾"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" className="inline-flex items-center gap-xs h-[36px] px-lg rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand font-label text-label-md transition-colors duration-state-change">
                    <span data-design-text-token="label-md">
                      {"حسب الدور ▾"}
                    </span>
                  </button>
                </div>
              </div>
              <div className="w-full rounded-md bg-sand border border-outline px-lg py-sm flex flex-wrap items-center gap-xl">
                <div className="flex items-center gap-sm">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"متوسط زمن الاستجابة"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface">
                    {"18 د"}
                  </span>
                </div>
                <span className="text-outline">
                  {"|"}
                </span>
                <div className="flex items-center gap-sm">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"متوسط زمن الإغلاق"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface">
                    {"3.2 س"}
                  </span>
                </div>
                <span className="text-outline">
                  {"|"}
                </span>
                <div className="flex items-center gap-sm">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"التزام SLA"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-success">
                    {"94%"}
                  </span>
                </div>
              </div>
            </section>
            <section aria-label="لوحة البلاغات" className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-md items-start">
              <div className="bg-sand/70 border border-outline rounded-lg p-md flex flex-col gap-md">
                <header className="flex items-center justify-between px-xs">
                  <div className="flex items-center gap-sm">
                    <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"جديد"}
                    </h2>
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums px-sm rounded-full bg-surface-raised border border-outline text-on-surface-muted">
                      {"4"}
                    </span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-info"></span>
                </header>
                <div className="flex flex-col gap-md">
                  <article className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"#TK-1042"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                        {"عاجل"}
                      </span>
                    </div>
                    <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"تسريب مياه في السقف"}
                    </h3>
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                        {"B-14 · الدور الأول"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-sand text-on-surface font-body text-body-sm">
                        {"سباكة"}
                      </span>
                    </div>
                    <div className="pt-sm border-t border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between gap-xs">
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"غير معين"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm rounded-full bg-warning-100 text-warning font-body text-body-sm tabular-nums">
                          {"متبقي 25 د"}
                        </span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-sand overflow-hidden">
                        <div className="w-3/4 h-full bg-secondary rounded-full"></div>
                      </div>
                    </div>
                  </article>
                  <article className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"#TK-1041"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                        {"عالي"}
                      </span>
                    </div>
                    <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"ضعف التبريد في المعرض"}
                    </h3>
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                        {"G-08 · الدور الأرضي"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-sand text-on-surface font-body text-body-sm">
                        {"تكييف"}
                      </span>
                    </div>
                    <div className="pt-sm border-t border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between gap-xs">
                        <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                          {"غير معين"}
                        </span>
                        {" "}
                        <span data-design-text-token="body-sm" className="px-sm rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"في الوقت"}
                        </span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-sand overflow-hidden">
                        <div className="w-1/3 h-full bg-secondary rounded-full"></div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
              <div className="bg-sand/70 border border-outline rounded-lg p-md flex flex-col gap-md">
                <header className="flex items-center justify-between px-xs">
                  <div className="flex items-center gap-sm">
                    <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"تم التعيين"}
                    </h2>
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums px-sm rounded-full bg-surface-raised border border-outline text-on-surface-muted">
                      {"6"}
                    </span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                </header>
                <div className="flex flex-col gap-md">
                  <article className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"#TK-1039"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                        {"عاجل"}
                      </span>
                    </div>
                    <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"انقطاع إنارة الواجهة"}
                    </h3>
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                        {"G-03 · الدور الأرضي"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-sand text-on-surface font-body text-body-sm">
                        {"كهرباء"}
                      </span>
                    </div>
                    <div className="pt-sm border-t border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between gap-xs">
                        <div className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"مف"}
                        </div>
                        <span data-design-text-token="body-sm" className="px-sm rounded-full bg-warning-100 text-warning font-body text-body-sm tabular-nums">
                          {"متبقي 18 د"}
                        </span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-sand overflow-hidden">
                        <div className="w-4/5 h-full bg-secondary rounded-full"></div>
                      </div>
                    </div>
                  </article>
                  <article className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"#TK-1037"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-sand text-on-surface-muted font-body text-body-sm">
                        {"عادي"}
                      </span>
                    </div>
                    <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"تنظيف زجاج الممر الشرقي"}
                    </h3>
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                        {"S-04 · الدور الثاني"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-sand text-on-surface font-body text-body-sm">
                        {"نظافة"}
                      </span>
                    </div>
                    <div className="pt-sm border-t border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between gap-xs">
                        <div className="w-6 h-6 rounded-full bg-primary-500 text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"عح"}
                        </div>
                        <span data-design-text-token="body-sm" className="px-sm rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"في الوقت"}
                        </span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-sand overflow-hidden">
                        <div className="w-2/5 h-full bg-secondary rounded-full"></div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
              <div className="bg-sand/70 border border-outline rounded-lg p-md flex flex-col gap-md">
                <header className="flex items-center justify-between px-xs">
                  <div className="flex items-center gap-sm">
                    <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"قيد التنفيذ"}
                    </h2>
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums px-sm rounded-full bg-surface-raised border border-outline text-on-surface-muted">
                      {"9"}
                    </span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-primary"></span>
                </header>
                <div className="flex flex-col gap-md">
                  <article className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"#TK-1033"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                        {"عاجل"}
                      </span>
                    </div>
                    <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"عطل وحدة التكييف المركزية"}
                    </h3>
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                        {"B-14 · الدور الأول"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-sand text-on-surface font-body text-body-sm">
                        {"تكييف"}
                      </span>
                    </div>
                    <div className="pt-sm border-t border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between gap-xs">
                        <div className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"أس"}
                        </div>
                        <span data-design-text-token="body-sm" className="px-sm rounded-full bg-error-100 text-error font-body text-body-sm tabular-nums">
                          {"متأخر 15 د"}
                        </span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-sand overflow-hidden">
                        <div className="w-full h-full bg-error rounded-full"></div>
                      </div>
                    </div>
                  </article>
                  <article className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"#TK-1031"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                        {"عالي"}
                      </span>
                    </div>
                    <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"إصلاح لوحة التوزيع الفرعية"}
                    </h3>
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                        {"F-08 · الدور الثاني"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-sand text-on-surface font-body text-body-sm">
                        {"كهرباء"}
                      </span>
                    </div>
                    <div className="pt-sm border-t border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between gap-xs">
                        <div className="w-6 h-6 rounded-full bg-primary-500 text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"خح"}
                        </div>
                        <span data-design-text-token="body-sm" className="px-sm rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"في الوقت"}
                        </span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-sand overflow-hidden">
                        <div className="w-1/2 h-full bg-secondary rounded-full"></div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
              <div className="bg-sand/70 border border-outline rounded-lg p-md flex flex-col gap-md">
                <header className="flex items-center justify-between px-xs">
                  <div className="flex items-center gap-sm">
                    <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"بانتظار قطع غيار"}
                    </h2>
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums px-sm rounded-full bg-surface-raised border border-outline text-on-surface-muted">
                      {"3"}
                    </span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-warning"></span>
                </header>
                <div className="flex flex-col gap-md">
                  <article className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"#TK-1028"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                        {"عالي"}
                      </span>
                    </div>
                    <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"استبدال صمام المياه الرئيسي"}
                    </h3>
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                        {"F-08 · الدور الثاني"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-sand text-on-surface font-body text-body-sm">
                        {"سباكة"}
                      </span>
                    </div>
                    <div className="pt-sm border-t border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between gap-xs">
                        <div className="w-6 h-6 rounded-full bg-primary-500 text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"سد"}
                        </div>
                        <span data-design-text-token="body-sm" className="px-sm rounded-full bg-warning-100 text-warning font-body text-body-sm tabular-nums">
                          {"متبقي 25 د"}
                        </span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-sand overflow-hidden">
                        <div className="w-3/4 h-full bg-secondary rounded-full"></div>
                      </div>
                    </div>
                  </article>
                  <article className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"#TK-1024"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-sand text-on-surface-muted font-body text-body-sm">
                        {"عادي"}
                      </span>
                    </div>
                    <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"تغيير حساس باب الطوارئ"}
                    </h3>
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                        {"S-11 · الدور الأول"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-sand text-on-surface font-body text-body-sm">
                        {"كهرباء"}
                      </span>
                    </div>
                    <div className="pt-sm border-t border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between gap-xs">
                        <div className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"عش"}
                        </div>
                        <span data-design-text-token="body-sm" className="px-sm rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"في الوقت"}
                        </span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-sand overflow-hidden">
                        <div className="w-2/5 h-full bg-secondary rounded-full"></div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
              <div className="bg-sand/70 border border-outline rounded-lg p-md flex flex-col gap-md">
                <header className="flex items-center justify-between px-xs">
                  <div className="flex items-center gap-sm">
                    <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"مغلق"}
                    </h2>
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums px-sm rounded-full bg-surface-raised border border-outline text-on-surface-muted">
                      {"12"}
                    </span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-success"></span>
                </header>
                <div className="flex flex-col gap-md">
                  <article className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"#TK-1019"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-sand text-on-surface-muted font-body text-body-sm">
                        {"عادي"}
                      </span>
                    </div>
                    <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"تنظيف بهو البوابة الرئيسية"}
                    </h3>
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                        {"G-01 · الدور الأرضي"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-sand text-on-surface font-body text-body-sm">
                        {"نظافة"}
                      </span>
                    </div>
                    <div className="pt-sm border-t border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between gap-xs">
                        <div className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"نس"}
                        </div>
                        <span data-design-text-token="body-sm" className="px-sm rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"في الوقت"}
                        </span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-sand overflow-hidden">
                        <div className="w-full h-full bg-success rounded-full"></div>
                      </div>
                    </div>
                  </article>
                  <article className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"#TK-1015"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                        {"عالي"}
                      </span>
                    </div>
                    <h3 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"صيانة مجرى الصرف الصحي"}
                    </h3>
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
                        {"B-02 · الدور الأول"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="px-sm rounded-full bg-sand text-on-surface font-body text-body-sm">
                        {"سباكة"}
                      </span>
                    </div>
                    <div className="pt-sm border-t border-outline flex flex-col gap-xs">
                      <div className="flex items-center justify-between gap-xs">
                        <div className="w-6 h-6 rounded-full bg-primary-500 text-on-primary flex items-center justify-center font-body text-body-sm">
                          {"سد"}
                        </div>
                        <span data-design-text-token="body-sm" className="px-sm rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"في الوقت"}
                        </span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-sand overflow-hidden">
                        <div className="w-full h-full bg-success rounded-full"></div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
