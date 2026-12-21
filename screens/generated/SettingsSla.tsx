"use client";
// Generated from design/stitch/sla/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const saveBtn = document.getElementById('save-sla-btn');\n      const feedback = document.getElementById('sla-feedback');\n      if (saveBtn && feedback) {\n        saveBtn.addEventListener('click', function () {\n          feedback.hidden = false;\n        });\n      }\n    })();\n  ";

export default function SettingsSla() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full min-h-screen flex">
        <ConsoleSidebar />
        <div className="flex-1 min-w-0 flex flex-col">
          <header className="bg-surface-raised border-b border-outline px-xl pt-lg pb-0 space-y-md">
            <div className="flex flex-wrap items-center justify-between gap-md">
              <div>
                <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface">
                  {" الإعدادات · قواعد SLA "}
                </h1>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {" تحديد أزمنة الاستجابة والإصلاح وقواعد التصعيد التلقائي حسب الأولوية "}
                </p>
              </div>
              <button type="button" id="save-sla-btn" className="h-[44px] px-xl rounded-lg bg-primary text-on-primary hover:bg-primary-700 font-label text-label-md inline-flex items-center gap-sm transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]">
                  {"save"}
                </span>
                {" "}
                <span data-design-text-token="label-md">
                  {"حفظ قواعد SLA"}
                </span>
              </button>
            </div>
            <nav aria-label="أقسام الإعدادات" className="flex items-center gap-md overflow-x-auto">
              <Link href="/console/settings/sla" aria-current="page" className="px-md py-md border-b-2 border-primary text-primary font-label text-label-md shrink-0">
                {" قواعد SLA "}
              </Link>
              {" "}
              <Link href="/console/settings/zones" className="px-md py-md border-b-2 border-transparent text-on-surface-muted hover:text-on-surface font-body text-body-md shrink-0">
                {" المناطق وأكواد QR "}
              </Link>
              {" "}
              <Link href="/console/settings/roles" className="px-md py-md border-b-2 border-transparent text-on-surface-muted hover:text-on-surface font-body text-body-md shrink-0">
                {" الأدوار والصلاحيات "}
              </Link>
              {" "}
              <a href="#departments" className="px-md py-md border-b-2 border-transparent text-on-surface-muted hover:text-on-surface font-body text-body-md shrink-0">
                {" الأقسام "}
              </a>
              {" "}
              <a href="#shifts" className="px-md py-md border-b-2 border-transparent text-on-surface-muted hover:text-on-surface font-body text-body-md shrink-0">
                {" الورديات "}
              </a>
            </nav>
          </header>
          <main className="flex-1 p-xl space-y-lg">
            <div id="sla-feedback" hidden className="p-md rounded-lg bg-success-100 border border-success/40 text-success font-label text-label-md" data-design-text-token="label-md">
              {" تم حفظ تعديلات قواعد SLA وتطبيقها على جميع البلاغات الجديدة "}
            </div>
            <section className="bg-surface-raised border border-outline rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse">
                  <thead className="bg-sand border-b border-outline">
                    <tr>
                      <th className="px-lg py-md font-label text-label-md text-on-surface" data-design-text-token="label-md">
                        {"الأولوية"}
                      </th>
                      <th className="px-lg py-md font-label text-label-md text-on-surface" data-design-text-token="label-md">
                        {"أمثلة"}
                      </th>
                      <th className="px-lg py-md font-label text-label-md text-on-surface" data-design-text-token="label-md">
                        {"أقصى وقت قبول"}
                      </th>
                      <th className="px-lg py-md font-label text-label-md text-on-surface" data-design-text-token="label-md">
                        {"أقصى وقت إصلاح"}
                      </th>
                      <th className="px-lg py-md font-label text-label-md text-on-surface" data-design-text-token="label-md">
                        {"قاعدة التصعيد"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline">
                    <tr>
                      <td className="px-lg py-lg align-top">
                        <span data-design-text-token="label-md" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-error-100 text-error font-label text-label-md">
                          {" عالية "}
                        </span>
                      </td>
                      <td className="px-lg py-lg align-top">
                        <input type="text" className="w-full min-w-[220px] h-[40px] px-sm rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="انقطاع كهرباء، تسريب مياه، تعطل مصعد، نداء SOS" />
                      </td>
                      <td className="px-lg py-lg align-top">
                        <select className="h-[40px] px-md rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="15 دقيقة">
                          <option>
                            {"15 دقيقة"}
                          </option>
                          <option>
                            {"30 دقيقة"}
                          </option>
                          <option>
                            {"1 ساعة"}
                          </option>
                        </select>
                      </td>
                      <td className="px-lg py-lg align-top">
                        <select className="h-[40px] px-md rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="2 ساعة">
                          <option>
                            {"2 ساعة"}
                          </option>
                          <option>
                            {"4 ساعات"}
                          </option>
                          <option>
                            {"6 ساعات"}
                          </option>
                        </select>
                      </td>
                      <td className="px-lg py-lg align-top">
                        <input type="text" className="w-full min-w-[260px] h-[40px] px-sm rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="تنبيه عند 75% لرئيس القسم، تصعيد عند 100% لمدير العمليات" />
                      </td>
                    </tr>
                    <tr>
                      <td className="px-lg py-lg align-top">
                        <span data-design-text-token="label-md" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-warning-100 text-warning font-label text-label-md">
                          {" متوسطة "}
                        </span>
                      </td>
                      <td className="px-lg py-lg align-top">
                        <input type="text" className="w-full min-w-[220px] h-[40px] px-sm rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="عطل تكييف فرعي، كسر قفل، إضاءة بايظة، نظافة ممر" />
                      </td>
                      <td className="px-lg py-lg align-top">
                        <select className="h-[40px] px-md rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="30 دقيقة">
                          <option>
                            {"15 دقيقة"}
                          </option>
                          <option>
                            {"30 دقيقة"}
                          </option>
                          <option>
                            {"1 ساعة"}
                          </option>
                        </select>
                      </td>
                      <td className="px-lg py-lg align-top">
                        <select className="h-[40px] px-md rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="6 ساعات">
                          <option>
                            {"4 ساعات"}
                          </option>
                          <option>
                            {"6 ساعات"}
                          </option>
                          <option>
                            {"12 ساعة"}
                          </option>
                        </select>
                      </td>
                      <td className="px-lg py-lg align-top">
                        <input type="text" className="w-full min-w-[260px] h-[40px] px-sm rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="تنبيه عند 75% لمشرف القسم، تصعيد عند 100% لرئيس القسم" />
                      </td>
                    </tr>
                    <tr>
                      <td className="px-lg py-lg align-top">
                        <span data-design-text-token="label-md" className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-info-100 text-info font-label text-label-md">
                          {" منخفضة "}
                        </span>
                      </td>
                      <td className="px-lg py-lg align-top">
                        <input type="text" className="w-full min-w-[220px] h-[40px] px-sm rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="أعمال دهان، صيانة دورية، طلب لافتة، استبدال قطع غير عاجلة" />
                      </td>
                      <td className="px-lg py-lg align-top">
                        <select className="h-[40px] px-md rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="2 ساعة">
                          <option>
                            {"1 ساعة"}
                          </option>
                          <option>
                            {"2 ساعة"}
                          </option>
                          <option>
                            {"4 ساعات"}
                          </option>
                        </select>
                      </td>
                      <td className="px-lg py-lg align-top">
                        <select className="h-[40px] px-md rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="24 ساعة">
                          <option>
                            {"12 ساعة"}
                          </option>
                          <option>
                            {"24 ساعة"}
                          </option>
                          <option>
                            {"48 ساعة"}
                          </option>
                        </select>
                      </td>
                      <td className="px-lg py-lg align-top">
                        <input type="text" className="w-full min-w-[260px] h-[40px] px-sm rounded-md bg-surface border border-outline font-body text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" defaultValue="تنبيه عند 80% لمشرف الجودة، تصعيد عند 100% لرئيس القسم" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
