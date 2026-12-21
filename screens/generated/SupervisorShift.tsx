// Generated from design/stitch/_6/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";

export default function SupervisorShift() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col justify-between relative">
        <header className="bg-primary text-on-primary px-lg pt-xl pb-lg rounded-b-xl flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-sm">
              <svg className="w-6 h-6 text-secondary shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M6 28V15C6 9.5 11 4.5 16 2C21 4.5 26 9.5 26 15V28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                <path d="M11 28V17C11 13.5 13.5 10.5 16 9C18.5 10.5 21 13.5 21 17V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
              </svg>
              <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-primary">
                {"تسجيل الحضور"}
              </h1>
            </div>
            <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-primary-700 text-on-primary font-body text-body-sm">
              {"مول النخيل"}
            </span>
          </div>
          <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-primary/90 tabular-nums">
            {" وردية الصباح · فريق النظافة · 7:00 - 15:00 "}
          </p>
        </header>
        <main className="flex-1 px-lg py-lg pb-24 flex flex-col gap-lg">
          <section className="bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex items-center justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"إجمالي حضور الوردية"}
              </span>
              <div className="flex items-baseline gap-xs">
                <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-on-surface">
                  {"18 / 24"}
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"حضروا"}
                </span>
              </div>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                {"2 متأخر · 4 لم يحضر بعد"}
              </span>
            </div>
            <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                <circle cx="40" cy="40" r="32" className="stroke-sand" strokeWidth="7"></circle>
                {" "}
                <circle cx="40" cy="40" r="32" className="stroke-secondary" strokeWidth="7" strokeLinecap="round" strokeDasharray="201" strokeDashoffset="50"></circle>
              </svg>
              <span data-design-text-token="numeric-md" className="absolute font-numeric text-numeric-md tabular-nums text-on-surface">
                {"75%"}
              </span>
            </div>
          </section>
          <button type="button" className="w-full h-[56px] px-lg rounded-md bg-surface-raised border-2 border-secondary text-primary font-label text-label-md flex items-center justify-center gap-sm shadow-[0_1px_2px_rgba(15,59,60,0.06)] transition-colors duration-state-change hover:bg-secondary-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary">
            <span className="material-symbols-outlined text-[24px] text-secondary-700">
              {"qr_code_scanner"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"مسح بطاقة موظف"}
            </span>
          </button>
          <section className="flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                {"أفراد الفريق"}
              </h2>
              <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted">
                {"24 موظف"}
              </span>
            </div>
            <div className="flex flex-col gap-sm">
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="flex items-center gap-md min-w-0">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm shrink-0">
                    {"خع"}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"خالد عبد الله"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"الدور الأرضي · البوابة 1"}
                    </span>
                  </div>
                </div>
                <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-numeric text-body-sm tabular-nums shrink-0">
                  {"حاضر 6:54"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="flex items-center gap-md min-w-0">
                  <div className="w-10 h-10 rounded-full bg-primary-500 text-on-primary flex items-center justify-center font-body text-body-sm shrink-0">
                    {"مس"}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"مصطفى سعيد"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"الدور الأول · المنطقة أ"}
                    </span>
                  </div>
                </div>
                <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-numeric text-body-sm tabular-nums shrink-0">
                  {"حاضر 6:58"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="flex items-center gap-md min-w-0">
                  <div className="w-10 h-10 rounded-full bg-warning-100 text-warning flex items-center justify-center font-body text-body-sm shrink-0">
                    {"عح"}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"علاء حسن"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"منطقة المطاعم · الدور الثاني"}
                    </span>
                  </div>
                </div>
                <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-warning-100 text-warning font-numeric text-body-sm tabular-nums shrink-0">
                  {"متأخر 7:12"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="flex items-center gap-md min-w-0">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm shrink-0">
                    {"ين"}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"ياسر ناصر"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"مواقف الزوار · P1"}
                    </span>
                  </div>
                </div>
                <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-numeric text-body-sm tabular-nums shrink-0">
                  {"حاضر 6:51"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="flex items-center gap-md min-w-0">
                  <div className="w-10 h-10 rounded-full bg-sand text-on-surface-muted flex items-center justify-center font-body text-body-sm shrink-0">
                    {"رم"}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"رامي منير"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"الدور الأول · المنطقة ج"}
                    </span>
                  </div>
                </div>
                <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-sand text-on-surface-muted font-body text-body-sm shrink-0">
                  {"لم يحضر بعد"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="flex items-center gap-md min-w-0">
                  <div className="w-10 h-10 rounded-full bg-sand text-on-surface-muted flex items-center justify-center font-body text-body-sm shrink-0">
                    {"سج"}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                      {"سامح جمال"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"البوابة الغربية"}
                    </span>
                  </div>
                </div>
                <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-sand text-on-surface-muted font-body text-body-sm shrink-0">
                  {"لم يحضر بعد"}
                </span>
              </article>
            </div>
          </section>
        </main>
        <nav aria-label="التنقل السفلي" className="fixed bottom-0 w-full max-w-[390px] bg-surface-raised border-t border-outline px-sm py-xs grid grid-cols-5 items-center z-20">
          <Link href="/m/supervisor" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"home"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"الرئيسية"}
            </span>
          </Link>
          {" "}
          <Link href="/m/supervisor" aria-current="page" className="h-[48px] flex flex-col items-center justify-center gap-xs text-primary">
            <span className="material-symbols-outlined text-[22px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
              {"qr_code_scanner"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"الحضور"}
            </span>
          </Link>
          {" "}
          <Link href="/m/supervisor" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"checklist"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"المهام"}
            </span>
          </Link>
          {" "}
          <Link href="/m/supervisor" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"report_problem"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"البلاغات"}
            </span>
          </Link>
          {" "}
          <Link href="/m/supervisor" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"person"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"حسابي"}
            </span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
