// Based on design/stitch/_5 (generated); the request list and approval chain come from the demo store.
import { ConsolePermitList } from "@/components/live/PermitsLive";
import ConsoleSidebar from "@/components/ConsoleSidebar";

export default function Permits() {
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
            <section className="flex flex-col gap-md">
              <div className="flex flex-wrap items-center justify-between gap-md">
                <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                  {"الطلبات والتصاريح"}
                </h1>
                <span />
              </div>
              <div className="flex flex-wrap items-center gap-sm">
                <button type="button" className="inline-flex items-center h-[36px] px-md rounded-full bg-primary text-on-primary font-label text-label-md">
                  <span data-design-text-token="label-md">
                    {"الكل"}
                  </span>
                </button>
                {" "}
                <button type="button" className="inline-flex items-center h-[36px] px-md rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand font-body text-body-sm">
                  <span data-design-text-token="body-sm">
                    {"تصريح أعمال/تجديدات"}
                  </span>
                </button>
                {" "}
                <button type="button" className="inline-flex items-center h-[36px] px-md rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand font-body text-body-sm">
                  <span data-design-text-token="body-sm">
                    {"تصريح أعمال ليلية"}
                  </span>
                </button>
                {" "}
                <button type="button" className="inline-flex items-center h-[36px] px-md rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand font-body text-body-sm">
                  <span data-design-text-token="body-sm">
                    {"دخول بضائع"}
                  </span>
                </button>
                {" "}
                <button type="button" className="inline-flex items-center h-[36px] px-md rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand font-body text-body-sm">
                  <span data-design-text-token="body-sm">
                    {"تصريح عمل ساخن"}
                  </span>
                </button>
                {" "}
                <button type="button" className="inline-flex items-center h-[36px] px-md rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand font-body text-body-sm">
                  <span data-design-text-token="body-sm">
                    {"فعالية ترويجية"}
                  </span>
                </button>
                {" "}
                <button type="button" className="inline-flex items-center h-[36px] px-md rounded-full bg-surface-raised text-on-surface border border-outline hover:bg-sand font-body text-body-sm">
                  <span data-design-text-token="body-sm">
                    {"طلب صيانة"}
                  </span>
                </button>
              </div>
            </section>
            <section className="grid grid-cols-1 xl:grid-cols-12 gap-xl items-start">
              <div className="xl:col-span-7 flex flex-col gap-md min-w-0">
                <ConsolePermitList />
              </div>
              <aside className="xl:col-span-5 bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg min-w-0">
                <header className="flex items-start justify-between gap-md pb-md border-b border-outline">
                  <div className="flex flex-col gap-xs">
                    <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                      {"طلب #PM-418 · تصريح أعمال ليلية"}
                    </span>
                    <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                      {"كافيه ليالي — وحدة G-03"}
                    </h2>
                  </div>
                  <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm shrink-0">
                    {"قيد المراجعة"}
                  </span>
                </header>
                <div className="flex flex-col gap-sm">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"نطاق العمل والمقاول"}
                  </span>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {" تركيب شرائط إضاءة مخفية وتعديل واجهة الكاشير الداخلية بعد ساعات الإغلاق دون أي أعمال تكسير أو لحام. "}
                  </p>
                  <div className="grid grid-cols-2 gap-sm p-md rounded-md bg-surface border border-outline">
                    <div className="flex flex-col gap-xs">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"المقاول"}
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"شركة المدار للمقاولات"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                        {"مشرف الموقع"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" dir="ltr" className="font-numeric text-body-sm tabular-nums text-right text-primary">
                        {"+966 54 209 1140"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-sm">
                  <div className="flex items-center justify-between">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"أعمال مجدولة ليلة 16/12"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                      {"3 تصاريح"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-xs p-md rounded-md bg-surface border border-outline">
                    <div className="flex items-center justify-between p-sm rounded-sm bg-primary-100/60 border border-primary/30">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-primary">
                        {"G-03 · كافيه ليالي (الحالي)"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-primary">
                        {"23:00 - 04:00"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-sm rounded-sm bg-surface-raised border border-outline">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                        {"B-14 · أزياء النخبة (تبديل واجهة)"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"23:30 - 03:00"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-sm rounded-sm bg-surface-raised border border-outline">
                      <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                        {"F-08 · مطعم المذاق (تنظيف مداخن)"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"00:00 - 04:00"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-sm">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"معاينة التصريح الرقمي"}
                  </span>
                  <div className="rounded-lg border border-outline bg-sand/60 p-lg flex flex-col items-center gap-md text-center">
                    <div className="w-full flex items-center justify-between pb-sm border-b border-outline">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-primary">
                        {"تصريح دخول أعمال ليلية"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"PM-2026-418"}
                      </span>
                    </div>
                    <div className="relative w-44 h-52 flex flex-col items-center justify-center pt-lg pb-md px-md">
                      <svg className="absolute inset-0 w-full h-full text-secondary pointer-events-none" viewBox="0 0 176 208" fill="none" aria-hidden="true">
                        <path d="M4 204V80C4 42 44 14 88 4C132 14 172 42 172 80V204H4Z" className="fill-surface-raised stroke-secondary" strokeWidth="2"></path>
                      </svg>
                      <svg className="relative z-10 w-28 h-28 text-primary" viewBox="0 0 100 100" fill="currentColor" aria-label="رمز الاستجابة السريعة للتصريح">
                        <rect x="6" y="6" width="26" height="26" rx="2" fill="none" stroke="currentColor" strokeWidth="4"></rect>
                        {" "}
                        <rect x="13" y="13" width="12" height="12" rx="1"></rect>
                        <rect x="68" y="6" width="26" height="26" rx="2" fill="none" stroke="currentColor" strokeWidth="4"></rect>
                        {" "}
                        <rect x="75" y="13" width="12" height="12" rx="1"></rect>
                        <rect x="6" y="68" width="26" height="26" rx="2" fill="none" stroke="currentColor" strokeWidth="4"></rect>
                        {" "}
                        <rect x="13" y="75" width="12" height="12" rx="1"></rect>
                        <rect x="40" y="8" width="6" height="6"></rect>
                        {" "}
                        <rect x="52" y="8" width="8" height="6"></rect>
                        {" "}
                        <rect x="40" y="20" width="8" height="6"></rect>
                        {" "}
                        <rect x="54" y="22" width="6" height="8"></rect>
                        {" "}
                        <rect x="8" y="40" width="6" height="8"></rect>
                        {" "}
                        <rect x="20" y="44" width="10" height="6"></rect>
                        {" "}
                        <rect x="38" y="38" width="10" height="10"></rect>
                        {" "}
                        <rect x="54" y="38" width="6" height="6"></rect>
                        {" "}
                        <rect x="68" y="40" width="12" height="6"></rect>
                        {" "}
                        <rect x="86" y="42" width="8" height="8"></rect>
                        {" "}
                        <rect x="38" y="54" width="6" height="10"></rect>
                        {" "}
                        <rect x="50" y="52" width="10" height="6"></rect>
                        {" "}
                        <rect x="66" y="54" width="8" height="10"></rect>
                        {" "}
                        <rect x="82" y="56" width="12" height="6"></rect>
                        {" "}
                        <rect x="40" y="70" width="10" height="6"></rect>
                        {" "}
                        <rect x="56" y="68" width="8" height="8"></rect>
                        {" "}
                        <rect x="70" y="72" width="10" height="8"></rect>
                        {" "}
                        <rect x="86" y="70" width="8" height="10"></rect>
                        {" "}
                        <rect x="42" y="84" width="12" height="8"></rect>
                        {" "}
                        <rect x="62" y="86" width="8" height="6"></rect>
                        {" "}
                        <rect x="78" y="84" width="14" height="8"></rect>
                      </svg>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                        {"وحدة G-03 · 6 عمال · بوابة الخدمة 2"}
                      </span>
                      {" "}
                      <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                        {"صالح ليلة 16/12/2026 من 23:00 إلى 04:00"}
                      </span>
                    </div>
                  </div>
                </div>
              </aside>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
