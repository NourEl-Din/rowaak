// Generated from design/stitch/tk_1042_2/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";

export default function TenantTrack() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col justify-between relative">
        <header className="bg-surface-raised border-b border-outline px-lg py-md flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <Link href="/m/tenant/track" aria-label="رجوع" className="w-10 h-10 rounded-md flex items-center justify-center text-primary hover:bg-sand">
              <span className="material-symbols-outlined text-[22px]">
                {"arrow_forward"}
              </span>
            </Link>
            <div className="flex flex-col">
              <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                {"متابعة البلاغ"}
              </h1>
              <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                {"#TK-1042 · G-03"}
              </span>
            </div>
          </div>
          <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
            {"قيد التنفيذ"}
          </span>
        </header>
        <main className="flex-1 px-lg py-lg pb-24 flex flex-col gap-lg">
          <section className="bg-surface-raised border border-outline rounded-lg p-md flex flex-col gap-xs shadow-[0_1px_2px_rgba(15,59,60,0.06)]">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"تسريب مياه في السقف"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
              {"سباكة · فُتح اليوم 09:45"}
            </span>
          </section>
          <section className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex items-center justify-between gap-md">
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
                  {"فني صيانة"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="inline-flex items-center gap-xs px-sm rounded-full bg-warning-100 text-warning font-body text-body-sm w-fit">
                  {"خلال 20 دقيقة"}
                </span>
              </div>
            </div>
            <button type="button" aria-label="اتصال بالفني" className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">
                {"call"}
              </span>
            </button>
          </section>
          <section className="bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
            <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"حالة الطلب"}
            </h2>
            <div className="flex flex-col gap-md">
              <div className="flex items-start gap-md">
                <div className="w-7 h-7 rounded-full bg-success text-surface-raised flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[16px]">
                    {"check"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"تم استلام البلاغ"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                    {"09:45"}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-md">
                <div className="w-7 h-7 rounded-full bg-success text-surface-raised flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[16px]">
                    {"check"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                    {"تم تعيين الفني أحمد السعيد"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-numeric text-body-sm tabular-nums text-on-surface-muted">
                    {"09:57"}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-md">
                <div className="w-7 h-7 rounded-full bg-primary text-on-primary ring-4 ring-secondary/40 flex items-center justify-center font-numeric text-body-sm shrink-0">
                  {"3"}
                </div>
                <div className="flex flex-col">
                  <span data-design-text-token="label-md" className="font-label text-label-md text-primary">
                    {"الفني في الطريق إليك"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"الوصول المتوقع خلال 20 دقيقة"}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-md">
                <div className="w-7 h-7 rounded-full bg-sand border border-outline text-on-surface-muted flex items-center justify-center font-numeric text-body-sm shrink-0">
                  {"4"}
                </div>
                <div className="flex flex-col">
                  <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted">
                    {"إتمام الإصلاح"}
                  </span>
                </div>
              </div>
            </div>
          </section>
          <section className="bg-sand/70 border border-outline rounded-lg p-lg flex flex-col items-center gap-sm text-center">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"تقييم الخدمة بعد الانتهاء"}
            </span>
            <div className="flex items-center gap-sm" role="group" aria-label="تقييم من 5 نجوم">
              <button type="button" className="star-btn text-secondary" aria-label="نجمة 1">
                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {"star"}
                </span>
              </button>
              {" "}
              <button type="button" className="star-btn text-secondary" aria-label="نجمة 2">
                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {"star"}
                </span>
              </button>
              {" "}
              <button type="button" className="star-btn text-secondary" aria-label="نجمة 3">
                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {"star"}
                </span>
              </button>
              {" "}
              <button type="button" className="star-btn text-secondary" aria-label="نجمة 4">
                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {"star"}
                </span>
              </button>
              {" "}
              <button type="button" className="star-btn text-on-surface-muted" aria-label="نجمة 5">
                <span className="material-symbols-outlined text-[28px]">
                  {"star"}
                </span>
              </button>
            </div>
          </section>
        </main>
        <nav aria-label="التنقل السفلي" className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-sm py-xs grid grid-cols-5 items-center z-20">
          <Link href="/m/tenant" className="h-[48px] flex flex-col items-center justify-center gap-xs text-on-surface-muted">
            <span className="material-symbols-outlined text-[22px]">
              {"home"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"الرئيسية"}
            </span>
          </Link>
          {" "}
          <Link href="/m/tenant/track" aria-current="page" className="h-[48px] flex flex-col items-center justify-center gap-xs text-primary">
            <span className="material-symbols-outlined text-[22px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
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
