// Based on design/stitch/_14 (generated); the verification queue comes from the demo store.
import QualityQueue from "@/components/live/QualityQueue";

export default function QualityRound() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col relative pb-[88px]">
        <header className="px-lg pt-lg pb-md flex items-center justify-between gap-md">
          <div className="flex items-center gap-md">
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">
                {"fact_check"}
              </span>
            </div>
            <div className="flex flex-col">
              <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                {"جولة تفتيش"}
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"طارق العتيبي · مفتش الجودة"}
              </span>
            </div>
          </div>
          <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-primary-100 text-primary font-body text-body-sm shrink-0">
            {"مول النخيل"}
          </span>
        </header>
        <main className="flex-1 px-lg flex flex-col gap-lg">
          <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="w-full h-[52px] px-lg rounded-md bg-primary text-on-primary flex items-center justify-center gap-sm hover:bg-primary-500 transition-colors duration-state-change shadow-[0_1px_2px_rgba(15,59,60,0.06)]">
            <span className="material-symbols-outlined text-[22px]">
              {"add_a_photo"}
            </span>
            {" "}
            <span data-design-text-token="label-md" className="font-label text-label-md">
              {"بلاغ جديد"}
            </span>
          </button>
          <QualityQueue />
        </main>
        <nav aria-label="التنقل السفلي" className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-md py-sm z-20">
          <div className="grid grid-cols-4 gap-xs">
            <button type="button" className="flex flex-col items-center justify-center gap-xs py-xs text-primary">
              <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                {"fact_check"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"جولة تفتيش"}
              </span>
            </button>
            {" "}
            <button type="button" className="flex flex-col items-center justify-center gap-xs py-xs text-on-surface-muted">
              <span className="material-symbols-outlined text-[22px]">
                {"verified"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"التحقق"}
              </span>
            </button>
            {" "}
            <button type="button" className="flex flex-col items-center justify-center gap-xs py-xs text-on-surface-muted">
              <span className="material-symbols-outlined text-[22px]">
                {"gavel"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"المخالفات"}
              </span>
            </button>
            {" "}
            <button type="button" className="flex flex-col items-center justify-center gap-xs py-xs text-on-surface-muted">
              <span className="material-symbols-outlined text-[22px]">
                {"person"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"حسابي"}
              </span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
