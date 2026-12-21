// Based on design/stitch/_13 (generated); the job list comes from the demo store.
import TechJobList from "@/components/live/TechJobList";

export default function TechJobs() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col relative pb-[100px]">
        <div className="w-full bg-sand border-b border-outline px-lg py-sm flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm min-w-0">
            <span className="material-symbols-outlined text-[18px] text-warning shrink-0">
              {"sync_problem"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
              {"غير متصل · 2 تحديث بانتظار المزامنة"}
            </span>
          </div>
          <button type="button" className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-surface-raised border border-outline text-primary font-body text-body-sm shrink-0 hover:bg-sand-300 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[16px]">
              {"sync"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"مزامنة"}
            </span>
          </button>
        </div>
        <header className="px-lg pt-lg pb-md flex items-center justify-between gap-md">
          <div className="flex items-center gap-md">
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">
                {"engineering"}
              </span>
            </div>
            <div className="flex flex-col">
              <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                {"مهامي"}
              </h1>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"أحمد السعيد · فني سباكة وتكييف"}
              </span>
            </div>
          </div>
          <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-primary-100 text-primary font-body text-body-sm shrink-0">
            {"مول النخيل"}
          </span>
        </header>
        <TechJobList />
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
        <nav aria-label="التنقل السفلي" className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-md py-sm z-20">
          <div className="grid grid-cols-4 gap-xs">
            <button type="button" className="flex flex-col items-center justify-center gap-xs py-xs text-primary">
              <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                {"assignment"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"مهامي"}
              </span>
            </button>
            {" "}
            <button type="button" className="flex flex-col items-center justify-center gap-xs py-xs text-on-surface-muted">
              <span className="material-symbols-outlined text-[22px]">
                {"calendar_today"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"الوقائية"}
              </span>
            </button>
            {" "}
            <button type="button" className="flex flex-col items-center justify-center gap-xs py-xs text-on-surface-muted">
              <span className="material-symbols-outlined text-[22px]">
                {"inventory_2"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm">
                {"القطع"}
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
