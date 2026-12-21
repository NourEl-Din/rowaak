// Generated from design/stitch/tk_1088/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.

export default function PublicReportSent() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col justify-between px-lg py-xl gap-xl">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-xs">
            <svg className="w-5 h-5 text-primary" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M6 28V15C6 9.5 11 4.5 16 2C21 4.5 26 9.5 26 15V28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
              <path d="M11 28V17C11 13.5 13.5 10.5 16 9C18.5 10.5 21 13.5 21 17V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
            </svg>
            <span data-design-text-token="label-md" className="font-headline text-label-md text-primary">
              {"رِواق"}
            </span>
          </div>
          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
            {"مول النخيل"}
          </span>
        </header>
        <main className="flex-1 flex flex-col items-center justify-center text-center gap-xl">
          <div className="relative w-40 h-48 flex items-center justify-center">
            <svg className="w-full h-full text-secondary" viewBox="0 0 160 192" fill="none" aria-hidden="true">
              <path d="M12 184V76C12 40 46 14 80 4C114 14 148 40 148 76V184H12Z" className="fill-sand stroke-secondary" strokeWidth="2"></path>
              <path d="M26 184V82C26 52 52 30 80 20C108 30 134 52 134 82V184" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45"></path>
            </svg>
            <div className="absolute w-16 h-16 rounded-full bg-success text-surface-raised flex items-center justify-center shadow-[0_1px_2px_rgba(15,59,60,0.06)]">
              <span className="material-symbols-outlined text-[34px]">
                {"check"}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-center gap-sm">
            <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
              {"شكراً، وصل بلاغك"}
            </h1>
            <span data-design-text-token="numeric-md" className="px-lg py-xs rounded-full bg-primary-100 text-primary font-numeric text-numeric-md tabular-nums">
              {"#TK-1088"}
            </span>
            <p data-design-text-token="body-lg" className="font-body text-body-lg text-on-surface">
              {"فريق النظافة في الطريق"}
            </p>
          </div>
          <div className="w-full rounded-lg bg-surface-raised border border-outline px-md py-md flex items-center justify-center gap-sm">
            <span className="material-symbols-outlined text-[18px] text-primary">
              {"location_on"}
            </span>
            {" "}
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
              {"دورة مياه الرجال · بوابة 2 · الدور الأرضي"}
            </span>
          </div>
        </main>
        <footer className="flex items-center justify-center gap-md pb-md">
          <button type="button" className="flex-1 h-[48px] px-md rounded-md bg-surface-raised text-primary border border-outline font-label text-label-md flex items-center justify-center gap-xs hover:bg-sand transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[18px]">
              {"support_agent"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"خدمة العملاء"}
            </span>
          </button>
          {" "}
          <button type="button" className="flex-1 h-[48px] px-md rounded-md bg-surface-raised text-error border border-error font-label text-label-md flex items-center justify-center gap-xs hover:bg-error-100 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[18px]">
              {"emergency"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"طوارئ"}
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
}
