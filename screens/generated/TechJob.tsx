// Generated from design/stitch/tk_1042_3/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.

export default function TechJob() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col relative pb-[148px]">
        <header className="sticky top-0 z-20 bg-surface border-b border-outline px-lg py-md flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm min-w-0">
            <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="رجوع إلى مهامي" className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-md bg-surface-raised text-on-surface border border-outline shrink-0 hover:bg-sand transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[20px]">
                {"arrow_forward"}
              </span>
            </button>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-xs">
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-primary tabular-nums">
                  {"#TK-1042"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                  {"عاجل"}
                </span>
              </div>
              <h1 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"تسريب مياه في السقف"}
              </h1>
            </div>
          </div>
          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-error-100 text-error shrink-0">
            <span className="material-symbols-outlined text-[15px]">
              {"timer"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm tabular-nums">
              {"متأخر 15 د"}
            </span>
          </span>
        </header>
        <main className="flex-1 px-lg pt-lg flex flex-col gap-lg">
          <section className="bg-sand border border-outline rounded-lg p-lg flex items-center justify-between gap-md">
            <div className="flex items-start gap-sm min-w-0">
              <span className="material-symbols-outlined text-[22px] text-primary shrink-0">
                {"location_on"}
              </span>
              <div className="flex flex-col gap-xs">
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"محل B-14 · الدور الأرضي"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"المنطقة الشرقية · على بُعد 80 م"}
                </span>
              </div>
            </div>
            <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-surface-raised border border-outline text-primary font-body text-body-sm shrink-0">
              {"سباكة"}
            </span>
          </section>
          <section className="bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"وصف البلاغ"}
              </h2>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"المبلّغ: إدارة محل B-14"}
              </span>
            </div>
            <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface text-pretty">
              {" يوجد تسريب مياه مستمر من سقف منطقة التحضير الخلفية بالقرب من فتحة الصيانة، مما تسبب في تجمع مياه على الأرضية. "}
            </p>
            <div className="flex flex-col gap-xs">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"صورة قبل الإصلاح (من المبلّغ)"}
              </span>
              {" "}
              <img src="/stitch/tk_1042_3/image_1.jpg" alt="صورة تسريب المياه في سقف محل B-14 قبل الإصلاح" className="w-full h-44 object-cover rounded-md border border-outline" />
            </div>
          </section>
          <section className="bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"ملاحظات"}
              </h2>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                {"1 ملاحظة"}
              </span>
            </div>
            <div className="flex flex-col gap-sm">
              <div className="p-md rounded-md bg-surface border border-outline flex flex-col gap-xs">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-primary">
                    {"مشرف الوردية — خالد منصور"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                    {"10:15"}
                  </span>
                </div>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                  {"يرجى إغلاق محبس الخط الفرعي B2 قبل فتح لوحة السقف."}
                </p>
              </div>
            </div>
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"إضافة ملاحظة ميدانية"}
              </span>
              <div className="flex items-center gap-sm">
                <input type="text" placeholder="اكتب ملاحظتك هنا..." className="flex-1 h-[44px] px-md rounded-md bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                {" "}
                <button type="button" className="h-[44px] px-md rounded-md bg-sand text-primary border border-outline hover:bg-sand-300 transition-colors duration-state-change">
                  <span data-design-text-token="label-md" className="font-label text-label-md">
                    {"حفظ"}
                  </span>
                </button>
              </div>
            </label>
          </section>
          <section className="bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"قطع غيار مستخدمة"}
              </h2>
              <button type="button" className="inline-flex items-center gap-xs text-primary hover:underline">
                <span className="material-symbols-outlined text-[18px]">
                  {"add_circle"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"إضافة قطعة"}
                </span>
              </button>
            </div>
            <ul className="flex flex-col gap-sm">
              <li className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                <div className="flex items-center gap-sm min-w-0">
                  <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
                    {"plumbing"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                    {"وصلة نحاس 1/2 بوصة"}
                  </span>
                </div>
                <span data-design-text-token="numeric-md" className="px-sm py-xs rounded-full bg-sand text-on-surface font-numeric text-numeric-md tabular-nums">
                  {"× 2"}
                </span>
              </li>
              <li className="p-md rounded-md bg-surface border border-outline flex items-center justify-between gap-sm">
                <div className="flex items-center gap-sm min-w-0">
                  <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
                    {"layers"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                    {"شريط عزل حراري ومائي"}
                  </span>
                </div>
                <span data-design-text-token="numeric-md" className="px-sm py-xs rounded-full bg-sand text-on-surface font-numeric text-numeric-md tabular-nums">
                  {"× 1"}
                </span>
              </li>
            </ul>
          </section>
        </main>
        <div className="fixed bottom-[84px] left-lg z-30 flex flex-col items-start gap-sm">
          <button type="button" aria-label="خدمة العملاء" className="h-[44px] px-md rounded-full bg-surface-raised text-primary border border-outline shadow-[0_16px_40px_rgba(15,59,60,0.18)] flex items-center gap-xs hover:bg-sand transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[18px]">
              {"support_agent"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"خدمة العملاء"}
            </span>
          </button>
          {" "}
          <button type="button" aria-label="نداء طوارئ SOS" className="h-[44px] px-md rounded-full bg-error text-surface-raised shadow-[0_16px_40px_rgba(15,59,60,0.18)] flex items-center gap-xs hover:opacity-90 transition-opacity duration-state-change">
            <span className="material-symbols-outlined text-[18px]">
              {"emergency"}
            </span>
            {" "}
            <span data-design-text-token="label-md" className="font-label text-label-md">
              {"SOS طوارئ"}
            </span>
          </button>
        </div>
        <footer className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-lg py-md z-20">
          <div className="grid grid-cols-2 gap-sm">
            <button id="btn-accept" type="button" className="h-[48px] px-md rounded-md bg-surface-raised text-primary border border-primary font-label text-label-md flex items-center justify-center gap-xs hover:bg-primary-100 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[18px]">
                {"check_circle"}
              </span>
              {" "}
              <span data-design-text-token="label-md">
                {"قبول المهمة"}
              </span>
            </button>
            {" "}
            <button id="btn-start" type="button" className="h-[48px] px-md rounded-md bg-primary text-on-primary font-label text-label-md flex items-center justify-center gap-xs hover:bg-primary-500 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[18px]">
                {"play_arrow"}
              </span>
              {" "}
              <span data-design-text-token="label-md">
                {"بدء العمل"}
              </span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
