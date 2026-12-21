// Generated from design/stitch/_10/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";

export default function TenantHome() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col justify-between relative">
        <main className="flex-1 px-lg pt-xl pb-24 flex flex-col gap-lg">
          <header className="flex items-center justify-between">
            <div className="flex flex-col gap-xs">
              <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                {"أهلاً سارة"}
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                {"كافيه ليالي · G-03 · مول النخيل"}
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md shrink-0">
              <span data-design-text-token="label-md">
                {"سق"}
              </span>
            </div>
          </header>
          <section className="bg-primary text-on-primary rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex items-center justify-between gap-md">
            <div className="flex items-center gap-md">
              <div className="w-12 h-12 rounded-full bg-primary-700 border border-secondary/60 text-secondary flex items-center justify-center font-headline text-headline-md shrink-0">
                <span data-design-text-token="headline-md">
                  {"كل"}
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-primary">
                  {"كافيه ليالي"}
                </h2>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-primary/80 tabular-nums">
                  {"وحدة G-03 · الدور الأرضي"}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-xs shrink-0">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-primary/70">
                {"نهاية العقد"}
              </span>
              {" "}
              <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-secondary">
                {"15/02/2027"}
              </span>
            </div>
          </section>
          <section aria-label="إجراءات سريعة" className="flex flex-col gap-sm">
            <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"إجراءات سريعة"}
            </h2>
            <div className="grid grid-cols-2 gap-md items-stretch">
              <Link href="/m/tenant/new-ticket" className="h-full bg-surface-raised border border-outline rounded-lg p-md flex flex-col items-start gap-sm shadow-[0_1px_2px_rgba(15,59,60,0.06)] hover:bg-sand/50 transition-colors duration-state-change">
                <div className="w-10 h-10 rounded-md bg-primary-100 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'wght' 300" }}>
                    {"build"}
                  </span>
                </div>
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"بلاغ صيانة"}
                </span>
              </Link>
              {" "}
              <Link href="/m/tenant/permits" className="h-full bg-surface-raised border border-outline rounded-lg p-md flex flex-col items-start gap-sm shadow-[0_1px_2px_rgba(15,59,60,0.06)] hover:bg-sand/50 transition-colors duration-state-change">
                <div className="w-10 h-10 rounded-md bg-sand text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'wght' 300" }}>
                    {"assignment"}
                  </span>
                </div>
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"طلب تصريح"}
                </span>
              </Link>
              {" "}
              <Link href="/m/tenant/permits" className="h-full bg-surface-raised border border-outline rounded-lg p-md flex flex-col items-start gap-sm shadow-[0_1px_2px_rgba(15,59,60,0.06)] hover:bg-sand/50 transition-colors duration-state-change">
                <div className="w-10 h-10 rounded-md bg-sand text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'wght' 300" }}>
                    {"local_shipping"}
                  </span>
                </div>
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"دخول بضائع"}
                </span>
              </Link>
              {" "}
              <Link href="/m/chat" className="h-full bg-surface-raised border border-outline rounded-lg p-md flex flex-col items-start gap-sm shadow-[0_1px_2px_rgba(15,59,60,0.06)] hover:bg-sand/50 transition-colors duration-state-change">
                <div className="w-10 h-10 rounded-md bg-sand text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'wght' 300" }}>
                    {"support_agent"}
                  </span>
                </div>
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"تواصل مع الإدارة"}
                </span>
              </Link>
            </div>
          </section>
          <section className="flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"طلباتي النشطة"}
              </h2>
              <Link href="/m/tenant/track" className="font-body text-body-sm text-primary">
                {"عرض الكل"}
              </Link>
            </div>
            <div className="flex flex-col gap-sm">
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="flex flex-col gap-xs min-w-0">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"انقطاع إنارة الواجهة"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                    {"#TK-1039 · اليوم 09:15"}
                  </span>
                </div>
                <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm shrink-0">
                  {"قيد التنفيذ"}
                </span>
              </article>
              <article className="bg-surface-raised border border-outline rounded-lg p-md flex items-center justify-between gap-md">
                <div className="flex flex-col gap-xs min-w-0">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"تصريح أعمال ليلية"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                    {"#PM-418 · الليلة 23:00"}
                  </span>
                </div>
                <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-info-100 text-info font-body text-body-sm shrink-0">
                  {"بانتظار الأمن"}
                </span>
              </article>
            </div>
          </section>
          <section aria-label="إعلان إدارة المول" className="bg-sand border border-outline rounded-lg p-md flex items-center justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-primary">
                {"تمديد ساعات العمل لنهاية الأسبوع"}
              </span>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted text-pretty">
                {" يفتح مول النخيل أبوابه حتى الساعة 01:00 صباحاً يومي الخميس والجمعة. "}
              </p>
            </div>
            <svg className="w-12 h-14 text-secondary-700 shrink-0" viewBox="0 0 48 56" fill="none" aria-hidden="true">
              <path d="M8 52V24C8 14 16 6 24 2C32 6 40 14 40 24V52" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
              <path d="M15 52V27C15 20 19 15 24 12C29 15 33 20 33 27V52" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.65"></path>
              <line x1="4" y1="52" x2="44" y2="52" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></line>
            </svg>
          </section>
        </main>
        <nav aria-label="التنقل السفلي" className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-sm py-xs grid grid-cols-5 items-center z-20">
          <Link href="/m/tenant" aria-current="page" className="h-[48px] flex flex-col items-center justify-center gap-xs text-primary">
            <span className="material-symbols-outlined text-[22px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
              {"home"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"الرئيسية"}
            </span>
          </Link>
          {" "}
          <Link href="/m/tenant/track" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"receipt_long"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"طلباتي"}
            </span>
          </Link>
          {" "}
          <Link href="/m/tenant/permits" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"assignment"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"التصاريح"}
            </span>
          </Link>
          {" "}
          <Link href="/m/tenant" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"notifications"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"الإشعارات"}
            </span>
          </Link>
          {" "}
          <Link href="/m/tenant/accounts" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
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
