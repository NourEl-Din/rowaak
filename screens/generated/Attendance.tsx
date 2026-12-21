// Generated from design/stitch/_9/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import ConsoleSidebar from "@/components/ConsoleSidebar";

export default function Attendance() {
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full min-h-screen flex">
        <ConsoleSidebar />
        <div className="flex-1 min-w-0 min-h-screen flex flex-col">
          <header className="w-full bg-surface-raised border-b border-outline px-xl py-md">
            <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between gap-lg">
              <div className="flex items-center gap-lg flex-1 min-w-0">
                <button type="button" className="inline-flex items-center gap-sm h-[44px] px-md rounded-md bg-sand text-on-surface border border-outline font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-sand-300 shrink-0">
                  <span className="material-symbols-outlined text-[18px] text-primary">
                    {"domain"}
                  </span>
                  {" "}
                  <span data-design-text-token="label-md">
                    {"مول النخيل ▾"}
                  </span>
                </button>
                <div className="relative flex items-center w-full max-w-md">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-muted absolute right-md pointer-events-none">
                    {"search"}
                  </span>
                  {" "}
                  <input type="search" placeholder="ابحث عن بلاغ، وحدة مثل B-14، أو مستأجر..." className="w-full h-[44px] pr-3xl pl-md rounded-md bg-surface text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md transition-colors duration-state-change ease-state-change focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                </div>
              </div>
              <div className="flex items-center gap-lg shrink-0">
                <button type="button" aria-label="الإشعارات" className="relative inline-flex items-center justify-center w-[44px] h-[44px] rounded-md bg-surface text-on-surface border border-outline hover:bg-sand transition-colors duration-state-change ease-state-change">
                  <span className="material-symbols-outlined text-[22px]">
                    {"notifications"}
                  </span>
                  {" "}
                  <span data-design-text-token="body-sm" className="absolute -top-1 -left-1 min-w-[20px] h-[20px] px-xs rounded-full bg-error text-surface-raised font-numeric text-body-sm tabular-nums flex items-center justify-center">
                    {"5"}
                  </span>
                </button>
                <div className="flex items-center gap-md pr-md border-r border-outline">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-md shrink-0">
                    <span data-design-text-token="label-md">
                      {"طم"}
                    </span>
                  </div>
                  <div className="hidden sm:flex flex-col">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface leading-tight">
                      {"طارق منصور"}
                    </span>
                    {" "}
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"مدير التشغيل"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </header>
          <main className="w-full max-w-[1440px] mx-auto px-xl py-xl flex flex-col gap-xl">
            <section className="flex flex-wrap items-center justify-between gap-md">
              <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                {"الحضور والورديات"}
              </h1>
              <div className="flex flex-wrap items-center gap-md">
                <button type="button" className="inline-flex items-center gap-sm h-[44px] px-md rounded-md bg-surface-raised text-on-surface border border-outline hover:bg-sand font-numeric text-numeric-md tabular-nums">
                  <span className="material-symbols-outlined text-[18px] text-primary">
                    {"calendar_today"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-md">
                    {"اليوم · 16/12/2026"}
                  </span>
                </button>
                <div role="group" aria-label="الوردية" className="inline-flex items-center p-xs rounded-md bg-sand border border-outline gap-xs">
                  <button type="button" className="h-[36px] px-md rounded-sm bg-primary text-on-primary font-label text-label-md">
                    <span data-design-text-token="label-md">
                      {"صباحية"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" className="h-[36px] px-md rounded-sm text-on-surface-muted hover:text-on-surface font-body text-body-md">
                    <span data-design-text-token="body-md">
                      {"مسائية"}
                    </span>
                  </button>
                  {" "}
                  <button type="button" className="h-[36px] px-md rounded-sm text-on-surface-muted hover:text-on-surface font-body text-body-md">
                    <span data-design-text-token="body-md">
                      {"ليلية"}
                    </span>
                  </button>
                </div>
                <button type="button" className="inline-flex items-center gap-xs h-[44px] px-md rounded-md bg-surface-raised text-on-surface border border-outline hover:bg-sand font-label text-label-md">
                  <span data-design-text-token="label-md">
                    {"جميع الفرق ▾"}
                  </span>
                </button>
                <div className="flex items-center gap-sm">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"التوزيع:"}
                  </span>
                  <div role="group" aria-label="توزيع الموظفين" className="inline-flex items-center p-xs rounded-md bg-sand border border-outline gap-xs">
                    <button type="button" className="h-[36px] px-md rounded-sm text-on-surface-muted hover:text-on-surface font-body text-body-md">
                      <span data-design-text-token="body-md">
                        {"يدوي"}
                      </span>
                    </button>
                    {" "}
                    <button type="button" className="h-[36px] px-md rounded-sm bg-primary text-on-primary font-label text-label-md">
                      <span data-design-text-token="label-md">
                        {"تلقائي"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
            <section aria-label="ملخص الحضور" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-lg items-stretch">
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex items-center justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"حاضر"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-success">
                    {"182"}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-md bg-success-100 flex items-center justify-center text-success">
                  <span className="material-symbols-outlined text-[20px]">
                    {"check_circle"}
                  </span>
                </div>
              </article>
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex items-center justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"متأخر"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-warning">
                    {"9"}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-md bg-warning-100 flex items-center justify-center text-warning">
                  <span className="material-symbols-outlined text-[20px]">
                    {"schedule"}
                  </span>
                </div>
              </article>
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex items-center justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"غائب"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-error">
                    {"5"}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-md bg-error-100 flex items-center justify-center text-error">
                  <span className="material-symbols-outlined text-[20px]">
                    {"person_off"}
                  </span>
                </div>
              </article>
              <article className="h-full bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex items-center justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                    {"تغطية المناطق"}
                  </span>
                  {" "}
                  <span data-design-text-token="numeric-kpi" className="font-numeric text-numeric-kpi tabular-nums text-primary">
                    {"96%"}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-md bg-sand flex items-center justify-center text-secondary-700">
                  <span className="material-symbols-outlined text-[20px]">
                    {"map"}
                  </span>
                </div>
              </article>
            </section>
            <section className="grid grid-cols-1 xl:grid-cols-12 gap-xl items-start">
              <div className="xl:col-span-7 bg-surface-raised border border-outline rounded-lg shadow-[0_1px_2px_rgba(15,59,60,0.06)] overflow-x-auto min-w-0">
                <table className="w-full text-right border-collapse">
                  <thead className="bg-sand border-b border-outline sticky top-0">
                    <tr className="h-[48px]">
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"الموظف"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"الفريق"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"المنطقة"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"المشرف"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"وقت الحضور"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"طريقة التسجيل"}
                      </th>
                      <th data-design-text-token="label-md" className="px-md font-label text-label-md text-on-surface whitespace-nowrap">
                        {"الحالة"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline">
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <img src="/stitch/_9/image_1.jpg" alt="محمود السيد" className="w-8 h-8 rounded-full object-cover border border-outline shrink-0" />
                          {" "}
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"محمود السيد"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"نظافة"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"الدور الأول · ب"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"كريم نبيل"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"06:58"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"QR بواسطة المشرف"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"حاضر"}
                        </span>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm shrink-0">
                            {"خع"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"خالد عبد الله"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"نظافة"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"الأرضي · البوابة 1"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"كريم نبيل"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"06:54"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"QR بواسطة المشرف"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"حاضر"}
                        </span>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-primary-500 text-on-primary flex items-center justify-center font-body text-body-sm shrink-0">
                            {"أس"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"أحمد السعيد"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"صيانة"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"الجناح الشرقي"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"فهد المطيري"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"07:52"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"بصمة"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"حاضر"}
                        </span>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-warning-100 text-warning flex items-center justify-center font-body text-body-sm shrink-0">
                            {"عح"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"علاء حسن"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"نظافة"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"منطقة المطاعم"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"كريم نبيل"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-warning whitespace-nowrap">
                        {"07:12"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"QR بواسطة المشرف"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-warning-100 text-warning font-body text-body-sm">
                          {"متأخر"}
                        </span>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-body text-body-sm shrink-0">
                            {"سق"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"سلطان القحطاني"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"أمن"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"البهو الرئيسي"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"نايف الشمري"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"06:48"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"QR بواسطة المشرف"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"حاضر"}
                        </span>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-error-100 text-error flex items-center justify-center font-body text-body-sm shrink-0">
                            {"رم"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"رامي منير"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"نظافة"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"ممر الخدمة الخلفي"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"كريم نبيل"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface-muted whitespace-nowrap">
                        {"—"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"لم يسجل"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-error-100 text-error font-body text-body-sm">
                          {"غائب"}
                        </span>
                      </td>
                    </tr>
                    <tr className="h-[52px] bg-surface-raised hover:bg-sand/60 transition-colors duration-state-change">
                      <td className="px-md whitespace-nowrap">
                        <div className="flex items-center gap-sm">
                          <div className="w-8 h-8 rounded-full bg-primary-100 text-primary flex items-center justify-center font-body text-body-sm shrink-0">
                            {"رع"}
                          </div>
                          <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                            {"ريم العتيبي"}
                          </span>
                        </div>
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"خدمة عملاء"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"مكتب الاستقبال"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface whitespace-nowrap">
                        {"سلوى الحربي"}
                      </td>
                      <td data-design-text-token="numeric-md" className="px-md font-numeric text-numeric-md tabular-nums text-on-surface whitespace-nowrap">
                        {"08:02"}
                      </td>
                      <td data-design-text-token="body-sm" className="px-md font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {"بصمة"}
                      </td>
                      <td className="px-md whitespace-nowrap">
                        <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-success-100 text-success font-body text-body-sm">
                          {"حاضر"}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <aside className="xl:col-span-5 bg-surface-raised border border-outline rounded-lg p-[20px] shadow-[0_1px_2px_rgba(15,59,60,0.06)] flex flex-col gap-lg min-w-0">
                <header className="flex flex-wrap items-center justify-between gap-sm">
                  <div className="flex flex-col gap-xs">
                    <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
                      {"تغطية المناطق — الدور الأرضي"}
                    </h2>
                    <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                      {"توزيع الطاقم المباشر على المخطط"}
                    </span>
                  </div>
                </header>
                <div className="flex flex-wrap items-center gap-md">
                  <span className="inline-flex items-center gap-xs text-body-sm text-on-surface-muted">
                    <span className="w-3 h-3 rounded-sm bg-success-100 border border-success"></span>
                    {" "}
                    <span data-design-text-token="body-sm">
                      {"مغطاة"}
                    </span>
                  </span>
                  {" "}
                  <span className="inline-flex items-center gap-xs text-body-sm text-on-surface-muted">
                    <span className="w-3 h-3 rounded-sm bg-warning-100 border border-secondary"></span>
                    {" "}
                    <span data-design-text-token="body-sm">
                      {"نقص طاقم"}
                    </span>
                  </span>
                  {" "}
                  <span className="inline-flex items-center gap-xs text-body-sm text-on-surface-muted">
                    <span className="w-3 h-3 rounded-sm bg-error-100 border border-error"></span>
                    {" "}
                    <span data-design-text-token="body-sm">
                      {"غير مغطاة"}
                    </span>
                  </span>
                </div>
                <div className="rounded-lg bg-sand border border-outline p-md">
                  <svg className="w-full h-64" viewBox="0 0 420 260" fill="none" aria-label="خريطة تغطية مناطق الدور الأرضي">
                    <rect x="8" y="8" width="404" height="244" rx="12" className="fill-surface stroke-outline" strokeWidth="1.5"></rect>
                    <rect x="20" y="20" width="380" height="38" rx="6" className="fill-error-100 stroke-error" strokeWidth="1.5"></rect>
                    {" "}
                    <text x="210" y="44" textAnchor="middle" className="fill-error font-label text-body-sm">
                      {"ممر الخدمة الخلفي (0 / 2)"}
                    </text>
                    <rect x="284" y="70" width="116" height="120" rx="6" className="fill-success-100 stroke-success" strokeWidth="1.5"></rect>
                    {" "}
                    <text x="342" y="126" textAnchor="middle" className="fill-success font-label text-body-sm">
                      {"الجناح الشرقي"}
                    </text>
                    {" "}
                    <text x="342" y="144" textAnchor="middle" className="fill-success font-numeric text-body-sm">
                      {"6 / 6"}
                    </text>
                    <rect x="148" y="70" width="124" height="120" rx="6" className="fill-success-100 stroke-success" strokeWidth="1.5"></rect>
                    {" "}
                    <text x="210" y="126" textAnchor="middle" className="fill-success font-label text-body-sm">
                      {"البهو الرئيسي"}
                    </text>
                    {" "}
                    <text x="210" y="144" textAnchor="middle" className="fill-success font-numeric text-body-sm">
                      {"4 / 4"}
                    </text>
                    <rect x="20" y="70" width="116" height="120" rx="6" className="fill-warning-100 stroke-secondary" strokeWidth="1.5"></rect>
                    {" "}
                    <text x="78" y="126" textAnchor="middle" className="fill-warning font-label text-body-sm">
                      {"الجناح الغربي"}
                    </text>
                    {" "}
                    <text x="78" y="144" textAnchor="middle" className="fill-warning font-numeric text-body-sm">
                      {"2 / 3"}
                    </text>
                    <rect x="230" y="202" width="170" height="38" rx="6" className="fill-success-100 stroke-success" strokeWidth="1.5"></rect>
                    {" "}
                    <text x="315" y="226" textAnchor="middle" className="fill-success font-label text-body-sm">
                      {"البوابة 1 (3 / 3)"}
                    </text>
                    <rect x="20" y="202" width="198" height="38" rx="6" className="fill-success-100 stroke-success" strokeWidth="1.5"></rect>
                    {" "}
                    <text x="119" y="226" textAnchor="middle" className="fill-success font-label text-body-sm">
                      {"البوابة 2 والاستقبال (3 / 3)"}
                    </text>
                  </svg>
                </div>
                <div className="flex flex-col gap-sm">
                  <div className="p-md rounded-md bg-error-100 border border-error/30 flex items-center justify-between gap-sm">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-error">
                      {"ممر الخدمة الخلفي بدون تغطية"}
                    </span>
                    {" "}
                    <button type="button" className="px-md py-xs rounded-md bg-error text-surface-raised font-label text-body-sm">
                      {"تعيين بديل"}
                    </button>
                  </div>
                  <div className="p-md rounded-md bg-warning-100 border border-secondary/50 flex items-center justify-between gap-sm">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-warning">
                      {"الجناح الغربي يحتاج موظفاً إضافياً"}
                    </span>
                    {" "}
                    <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-warning">
                      {"2 / 3"}
                    </span>
                  </div>
                </div>
              </aside>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
