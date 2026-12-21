"use client";
// Generated from design/stitch/_16/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const btns = document.querySelectorAll('.violation-btn');\n      const fineAmount = document.getElementById('fine-amount');\n\n      btns.forEach((btn) => {\n        btn.addEventListener('click', () => {\n          btns.forEach((b) => {\n            const active = b === btn;\n            b.classList.toggle('bg-primary-100', active);\n            b.classList.toggle('text-primary', active);\n            b.classList.toggle('border-2', active);\n            b.classList.toggle('border-primary', active);\n            b.classList.toggle('bg-surface-raised', !active);\n            b.classList.toggle('text-on-surface', !active);\n            b.classList.toggle('border', !active);\n            b.classList.toggle('border-outline', !active);\n          });\n          fineAmount.textContent = btn.getAttribute('data-amount');\n        });\n      });\n    })();\n  ";

export default function QualityFine() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full bg-surface flex flex-col relative pb-[100px]">
        <header className="sticky top-0 z-20 bg-surface border-b border-outline px-lg py-md flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm">
            <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="رجوع" className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-md bg-surface-raised text-on-surface border border-outline shrink-0 hover:bg-sand transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[20px]">
                {"arrow_forward"}
              </span>
            </button>
            <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">
              {"إصدار مخالفة"}
            </h1>
          </div>
          <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
            {"لائحة المخالفات"}
          </span>
        </header>
        <main className="flex-1 px-lg pt-lg flex flex-col gap-lg">
          <section className="flex flex-col gap-xs">
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"المستأجر والوحدة"}
              </span>
              <select className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface border border-outline font-body text-body-md focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" defaultValue="G-03">
                <option value="G-03">
                  {"كافيه ليالي · G-03"}
                </option>
                <option value="B-14">
                  {"متجر النخيل للأزياء · B-14"}
                </option>
                <option value="F-02">
                  {"مطعم الديوان · F-02"}
                </option>
                <option value="A-08">
                  {"بصريات الرؤية · A-08"}
                </option>
              </select>
            </label>
          </section>
          <section className="flex flex-col gap-sm">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
              {"نوع المخالفة"}
            </span>
            <div id="violation-list" className="grid grid-cols-1 gap-sm">
              <button type="button" data-amount="2,000 ج.م" className="violation-btn w-full p-md rounded-md bg-primary-100 text-primary border-2 border-primary flex items-center justify-between transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">
                  {"سد مخرج طوارئ"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums">
                  {"2,000 ج.م"}
                </span>
              </button>
              {" "}
              <button type="button" data-amount="1,000 ج.م" className="violation-btn w-full p-md rounded-md bg-surface-raised text-on-surface border border-outline flex items-center justify-between hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">
                  {"لافتة غير مصرح بها"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface-muted tabular-nums">
                  {"1,000 ج.م"}
                </span>
              </button>
              {" "}
              <button type="button" data-amount="500 ج.م" className="violation-btn w-full p-md rounded-md bg-surface-raised text-on-surface border border-outline flex items-center justify-between hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">
                  {"تأخر فتح المحل"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface-muted tabular-nums">
                  {"500 ج.م"}
                </span>
              </button>
              {" "}
              <button type="button" data-amount="1,500 ج.م" className="violation-btn w-full p-md rounded-md bg-surface-raised text-on-surface border border-outline flex items-center justify-between hover:bg-sand transition-colors duration-state-change">
                <span data-design-text-token="label-md" className="font-label text-label-md">
                  {"التخلص الخاطئ من القمامة"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md text-on-surface-muted tabular-nums">
                  {"1,500 ج.م"}
                </span>
              </button>
            </div>
          </section>
          <section className="bg-sand border border-outline rounded-lg p-lg flex items-center justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"قيمة الغرامة المقررة"}
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"تُحتسب تلقائياً من جدول الغرامات"}
              </span>
            </div>
            <span id="fine-amount" data-design-text-token="numeric-md" className="px-lg py-sm rounded-md bg-surface-raised border border-outline text-error font-numeric text-numeric-md tabular-nums">
              {"2,000 ج.م"}
            </span>
          </section>
          <section className="flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {" صورة الإثبات "}
                <span className="text-error">
                  {"*"}
                </span>
              </span>
              {" "}
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-success">
                {"تم إرفاق صورة"}
              </span>
            </div>
            <div className="relative rounded-lg overflow-hidden border border-outline">
              <img src="/stitch/_16/image_1.jpg" alt="إثبات مخالفة سد مخرج الطوارئ بكراتين البضائع" className="w-full h-40 object-cover" />
              {" "}
              <button type="button" className="absolute bottom-sm left-sm px-md py-xs rounded-md bg-surface-raised text-primary border border-outline flex items-center gap-xs hover:bg-sand">
                <span className="material-symbols-outlined text-[16px]">
                  {"photo_camera"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm">
                  {"إعادة الالتقاط"}
                </span>
              </button>
            </div>
          </section>
          <section className="flex flex-col gap-xs">
            <label className="flex flex-col gap-xs">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"ملاحظات المفتش"}
              </span>
              {" "}
              <textarea rows={3} placeholder="أضف تفاصيل المخالفة أو التنبيهات..." className="w-full p-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-body text-body-md focus:outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary" defaultValue={"تكديس كراتين توريد أمام مخرج الطوارئ الخلفي رقم 3، وتم تنبيه مدير الفرع بإزالتها فوراً."} />
            </label>
          </section>
        </main>
        <footer className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[390px] bg-surface-raised border-t border-outline px-lg py-md z-20">
          <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="w-full h-[48px] px-lg rounded-md bg-primary text-on-primary flex items-center justify-center gap-sm hover:bg-primary-500 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[20px]">
              {"gavel"}
            </span>
            {" "}
            <span data-design-text-token="label-md" className="font-label text-label-md">
              {"إصدار المخالفة"}
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
}
