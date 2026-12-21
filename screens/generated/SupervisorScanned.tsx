// Generated from design/stitch/_8/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.

export default function SupervisorScanned() {
  return (
    <div className="bg-dark-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full relative overflow-hidden flex flex-col justify-between">
        <img src="/stitch/_8/image_1.jpg" alt="خلفية الكاميرا بعد مسح البطاقة" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary-700/80"></div>
        <header className="relative z-10 px-lg pt-2xl pb-md flex items-center justify-between">
          <button type="button" aria-label="إغلاق الماسح" className="w-[48px] h-[48px] rounded-full bg-primary-700/90 border border-outline/30 text-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[24px]">
              {"close"}
            </span>
          </button>
          <div className="px-lg py-sm rounded-full bg-primary-700/90 border border-outline/30">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-primary">
              {"مسح بطاقة موظف"}
            </span>
          </div>
          <div className="w-[48px] h-[48px]"></div>
        </header>
        <div className="relative z-10 flex-1 flex items-center justify-center px-xl">
          <svg className="w-48 h-56 text-success" viewBox="0 0 256 320" fill="none" aria-hidden="true">
            <path d="M12 308V124C12 66 68 24 128 8C188 24 244 66 244 124V308H12Z" stroke="currentColor" strokeWidth="3" strokeOpacity="0.7"></path>
          </svg>
        </div>
        <section aria-label="نتيجة مسح البطاقة" className="relative z-20 w-full bg-surface-raised rounded-t-xl border-t border-outline shadow-[0_16px_40px_rgba(15,59,60,0.18)] px-lg pt-md pb-2xl flex flex-col gap-lg">
          <div className="w-10 h-1 rounded-full bg-outline mx-auto"></div>
          <div className="flex items-center justify-between">
            <span data-design-text-token="label-md" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-success-100 text-success font-label text-label-md">
              <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                {"check_circle"}
              </span>
              {" "}
              <span>
                {"تم تسجيل الحضور"}
              </span>
            </span>
            {" "}
            <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted">
              {"06:58"}
            </span>
          </div>
          <div className="flex items-center gap-lg p-md rounded-lg bg-surface border border-outline">
            <img src="/stitch/_8/image_2.jpg" alt="صورة الموظف محمود السيد" className="w-16 h-16 rounded-full object-cover border-2 border-secondary shrink-0" />
            <div className="flex flex-col gap-xs min-w-0">
              <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                {"محمود السيد"}
              </h1>
              <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted">
                {"عامل نظافة"}
              </span>
              <div className="flex items-center gap-xs text-primary">
                <span className="material-symbols-outlined text-[16px]">
                  {"location_on"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"الدور الأول - المنطقة ب"}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-sm">
            <button type="button" className="w-full h-[48px] px-lg rounded-md bg-primary text-on-primary font-label text-label-md flex items-center justify-center gap-sm transition-colors duration-state-change hover:bg-primary-500">
              <span className="material-symbols-outlined text-[20px]">
                {"qr_code_scanner"}
              </span>
              {" "}
              <span data-design-text-token="label-md">
                {"مسح التالي"}
              </span>
            </button>
            {" "}
            <button type="button" className="w-full h-[48px] px-lg rounded-md bg-surface-raised text-primary border border-outline font-label text-label-md flex items-center justify-center gap-sm transition-colors duration-state-change hover:bg-sand">
              <span className="material-symbols-outlined text-[20px]">
                {"map"}
              </span>
              {" "}
              <span data-design-text-token="label-md">
                {"تعيين منطقة"}
              </span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
