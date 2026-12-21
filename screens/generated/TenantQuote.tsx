// Generated from design/stitch/q_0315_2/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.

export default function TenantQuote() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col relative pb-[100px]">
        <header className="sticky top-0 z-20 bg-surface border-b border-outline px-lg py-md flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm min-w-0">
            <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="رجوع" className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-md bg-surface-raised text-on-surface border border-outline shrink-0 hover:bg-sand transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[20px]">
                {"arrow_forward"}
              </span>
            </button>
            <div className="flex flex-col min-w-0">
              <h1 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"عرض السعر "}
                <span className="font-numeric tabular-nums text-primary">
                  {"#Q-0315"}
                </span>
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"كافيه ليالي · G-03 · مول النخيل"}
              </span>
            </div>
          </div>
          <span data-design-text-token="body-sm" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm shrink-0">
            {"بانتظار موافقتك"}
          </span>
        </header>
        <main className="flex-1 px-lg pt-lg flex flex-col gap-lg">
          <section className="bg-surface-raised border border-outline rounded-lg p-md shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-sm">
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
              {"مراحل الطلب"}
            </span>
            <div className="grid grid-cols-5 gap-xs text-center">
              <div className="py-xs px-xs rounded-sm bg-sand text-on-surface">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"طلب"}
                </span>
              </div>
              <div className="py-xs px-xs rounded-sm bg-sand text-on-surface">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"معاينة"}
                </span>
              </div>
              <div className="py-xs px-xs rounded-sm bg-warning-100 text-warning border border-warning">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"عرض سعر"}
                </span>
              </div>
              <div className="py-xs px-xs rounded-sm bg-surface border border-outline text-on-surface-muted">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"موافقة"}
                </span>
              </div>
              <div className="py-xs px-xs rounded-sm bg-surface border border-outline text-on-surface-muted">
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"تنفيذ"}
                </span>
              </div>
            </div>
          </section>
          <section className="bg-sand border border-outline rounded-lg p-lg flex flex-col gap-xs">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"تمديد خط تكييف ومأخذ كهرباء إضافي"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
              {"بناءً على معاينة م. كريم فؤاد بتاريخ 17/12/2026"}
            </span>
          </section>
          <section className="bg-surface-raised border border-outline rounded-lg p-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-md">
            <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"بنود عرض السعر"}
            </h2>
            <ul className="flex flex-col divide-y divide-outline">
              <li className="py-sm flex items-center justify-between gap-sm">
                <div className="flex flex-col">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                    {"خط تغذية كهربائي 3-Phase (عمالة)"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                    {"الكمية: 1"}
                  </span>
                </div>
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums shrink-0">
                  {"1,200 ج.م"}
                </span>
              </li>
              <li className="py-sm flex items-center justify-between gap-sm">
                <div className="flex flex-col">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                    {"مجرى هواء تكييف إضافي 6 م (عمالة)"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                    {"الكمية: 1"}
                  </span>
                </div>
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums shrink-0">
                  {"1,500 ج.م"}
                </span>
              </li>
              <li className="py-sm flex items-center justify-between gap-sm">
                <div className="flex flex-col">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                    {"قاطع كهربائي فرعي 32A — شنيدر"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                    {"2 × 450 ج.م"}
                  </span>
                </div>
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums shrink-0">
                  {"900 ج.م"}
                </span>
              </li>
              <li className="py-sm flex items-center justify-between gap-sm">
                <div className="flex flex-col">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                    {"كابل نحاس معزول 4 مم"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted tabular-nums">
                    {"12 م × 75 ج.م"}
                  </span>
                </div>
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums shrink-0">
                  {"900 ج.م"}
                </span>
              </li>
            </ul>
            <div className="pt-md border-t border-outline flex flex-col gap-xs">
              <div className="flex items-center justify-between">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"المجموع الفرعي"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                  {"4,500 ج.م"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {"ضريبة القيمة المضافة (14%)"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface tabular-nums">
                  {"630 ج.م"}
                </span>
              </div>
              <div className="pt-sm border-t border-outline flex items-center justify-between">
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"الإجمالي"}
                </span>
                {" "}
                <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi text-primary tabular-nums">
                  {"5,130 ج.م"}
                </span>
              </div>
            </div>
          </section>
        </main>
        <footer className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-lg py-md z-20">
          <div className="grid grid-cols-3 gap-sm">
            <button type="button" className="col-span-1 h-[48px] px-md rounded-md bg-surface-raised text-error border border-outline flex items-center justify-center hover:bg-error-100 transition-colors duration-state-change">
              <span data-design-text-token="label-md" className="font-label text-label-md">
                {"رفض"}
              </span>
            </button>
            {" "}
            <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="col-span-2 h-[48px] px-lg rounded-md bg-primary text-on-primary flex items-center justify-center gap-xs hover:bg-primary-500 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[18px]">
                {"payments"}
              </span>
              {" "}
              <span data-design-text-token="label-md" className="font-label text-label-md">
                {"موافقة والدفع"}
              </span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
