// Based on design/stitch/_3 (generated), with the board driven by the demo store.
import Board from "@/components/live/Board";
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
            <Board />
          </main>
        </div>
      </div>
    </div>
  );
}
