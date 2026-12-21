// Generated from design/stitch/_11/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";

export default function TenantNewTicket() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col justify-between relative">
        <header className="bg-surface-raised border-b border-outline px-lg py-md flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <Link href="/m/tenant" aria-label="رجوع" className="w-10 h-10 rounded-md flex items-center justify-center text-primary hover:bg-sand">
              <span className="material-symbols-outlined text-[22px]">
                {"arrow_forward"}
              </span>
            </Link>
            <div className="flex flex-col">
              <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                {"بلاغ صيانة جديد"}
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"كافيه ليالي · G-03"}
              </span>
            </div>
          </div>
        </header>
        <main className="flex-1 px-lg py-lg pb-24 flex flex-col gap-lg">
          <section className="flex flex-col gap-sm">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"التصنيف"}
            </span>
            <div className="flex flex-wrap items-center gap-sm">
              <button type="button" className="h-[36px] px-md rounded-full bg-primary text-on-primary font-label text-label-md">
                <span data-design-text-token="label-md">
                  {"سباكة"}
                </span>
              </button>
              {" "}
              <button type="button" className="h-[36px] px-md rounded-full bg-surface-raised text-on-surface border border-outline font-body text-body-sm">
                <span data-design-text-token="body-sm">
                  {"كهرباء"}
                </span>
              </button>
              {" "}
              <button type="button" className="h-[36px] px-md rounded-full bg-surface-raised text-on-surface border border-outline font-body text-body-sm">
                <span data-design-text-token="body-sm">
                  {"تكييف"}
                </span>
              </button>
              {" "}
              <button type="button" className="h-[36px] px-md rounded-full bg-surface-raised text-on-surface border border-outline font-body text-body-sm">
                <span data-design-text-token="body-sm">
                  {"نظافة"}
                </span>
              </button>
              {" "}
              <button type="button" className="h-[36px] px-md rounded-full bg-surface-raised text-on-surface border border-outline font-body text-body-sm">
                <span data-design-text-token="body-sm">
                  {"أخرى"}
                </span>
              </button>
            </div>
          </section>
          <label className="flex flex-col gap-sm">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"وصف المشكلة"}
            </span>
            {" "}
            <textarea rows={3} placeholder="اشرح المشكلة باختصار وموقعها داخل المحل..." className="w-full p-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" defaultValue={"تسريب مياه خفيف من السقف بالقرب من ركن القهوة"} />
          </label>
          <section className="flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"إضافة صور"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                {"1 / 3 صور"}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-sm">
              <div className="relative h-24 rounded-md overflow-hidden border border-outline">
                <img src="/stitch/_11/image_1.jpg" alt="صورة مرفقة" className="w-full h-full object-cover" />
                {" "}
                <button type="button" aria-label="حذف الصورة" className="absolute top-1 left-1 w-6 h-6 rounded-full bg-primary-700/80 text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[14px]">
                    {"close"}
                  </span>
                </button>
              </div>
              <button type="button" className="h-24 rounded-md border border-dashed border-outline bg-surface-raised flex flex-col items-center justify-center gap-xs text-on-surface-muted hover:bg-sand/50">
                <span className="material-symbols-outlined text-[22px] text-primary">
                  {"add_a_photo"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"إضافة"}
                </span>
              </button>
              <button type="button" className="h-24 rounded-md border border-dashed border-outline bg-surface-raised flex flex-col items-center justify-center gap-xs text-on-surface-muted hover:bg-sand/50">
                <span className="material-symbols-outlined text-[22px] text-primary">
                  {"add_a_photo"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"إضافة"}
                </span>
              </button>
            </div>
          </section>
          <section className="flex flex-col gap-sm">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"درجة الأهمية"}
            </span>
            <div className="grid grid-cols-3 gap-sm">
              <button type="button" className="h-[44px] rounded-md bg-error-100 border border-error text-error font-label text-label-md">
                <span data-design-text-token="label-md">
                  {"عاجل"}
                </span>
              </button>
              {" "}
              <button type="button" className="h-[44px] rounded-md bg-surface-raised border border-outline text-on-surface font-body text-body-md">
                <span data-design-text-token="body-md">
                  {"عالي"}
                </span>
              </button>
              {" "}
              <button type="button" className="h-[44px] rounded-md bg-surface-raised border border-outline text-on-surface font-body text-body-md">
                <span data-design-text-token="body-md">
                  {"عادي"}
                </span>
              </button>
            </div>
          </section>
          <label className="flex flex-col gap-sm">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"الوقت المفضل لزيارة الفني"}
            </span>
            <select className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface border border-outline font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
              <option>
                {"الآن (بلاغ طارئ)"}
              </option>
              <option>
                {"صباحاً (09:00 - 12:00)"}
              </option>
              <option>
                {"مساءً (16:00 - 20:00)"}
              </option>
            </select>
          </label>
          <button type="button" className="w-full h-[48px] px-lg rounded-md bg-primary text-on-primary font-label text-label-md flex items-center justify-center gap-sm hover:bg-primary-500 transition-colors duration-state-change">
            <span data-design-text-token="label-md">
              {"إرسال البلاغ"}
            </span>
          </button>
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
