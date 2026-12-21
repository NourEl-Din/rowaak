// Based on design/stitch/_18 (generated); the fines table and decision panel come from the demo store.
import { FineRows, FineDetail } from "@/components/live/FinesLive";
import ConsoleSidebar from "@/components/ConsoleSidebar";

export default function Fines() {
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
                      <FineRows />
                    </tbody>
                  </table>
                </div>
              </section>
              <FineDetail />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
