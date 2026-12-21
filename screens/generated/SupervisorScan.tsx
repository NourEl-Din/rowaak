"use client";
// Generated from design/stitch/_7/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const btn = document.getElementById('flashlight-btn');\n      const icon = document.getElementById('flashlight-icon');\n      if (btn && icon) {\n        btn.addEventListener('click', function () {\n          const on = btn.getAttribute('aria-pressed') === 'true';\n          btn.setAttribute('aria-pressed', on ? 'false' : 'true');\n          icon.textContent = on ? 'flashlight_off' : 'flashlight_on';\n          icon.classList.toggle('text-secondary', !on);\n        });\n      }\n    })();\n  ";

export default function SupervisorScan() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-dark-surface text-on-primary font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full relative overflow-hidden flex flex-col justify-between">
        <img src="/stitch/_7/image_1.jpg" alt="عرض الكاميرا لمسح بطاقة الموظف" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary-700/75"></div>
        <header className="relative z-10 px-lg pt-2xl pb-md flex items-center justify-between">
          <button type="button" aria-label="إغلاق الماسح" className="w-[48px] h-[48px] rounded-full bg-primary-700/90 border border-outline/30 text-on-primary flex items-center justify-center transition-colors duration-state-change hover:bg-primary">
            <span className="material-symbols-outlined text-[24px]">
              {"close"}
            </span>
          </button>
          <div className="px-lg py-sm rounded-full bg-primary-700/90 border border-outline/30">
            <span data-design-text-token="label-md" className="font-label text-label-md text-on-primary">
              {"مسح بطاقة موظف"}
            </span>
          </div>
          <button type="button" id="flashlight-btn" aria-label="تشغيل الفلاش" aria-pressed="false" className="w-[48px] h-[48px] rounded-full bg-primary-700/90 border border-outline/30 text-on-primary flex items-center justify-center transition-colors duration-state-change hover:bg-primary">
            <span id="flashlight-icon" className="material-symbols-outlined text-[24px]">
              {"flashlight_off"}
            </span>
          </button>
        </header>
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-xl gap-xl">
          <div className="relative w-64 h-80 flex items-center justify-center">
            <svg className="w-full h-full text-secondary" viewBox="0 0 256 320" fill="none" aria-hidden="true">
              <path d="M12 308V124C12 66 68 24 128 8C188 24 244 66 244 124V308H12Z" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.35"></path>
              <path d="M12 164V124C12 66 68 24 128 8C188 24 244 66 244 124V164" stroke="currentColor" strokeWidth="4" strokeLinecap="round"></path>
              <path d="M12 264V308H56" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"></path>
              <path d="M244 264V308H200" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"></path>
              <line x1="28" y1="184" x2="228" y2="184" stroke="currentColor" strokeWidth="2" strokeOpacity="0.85"></line>
            </svg>
          </div>
          <div className="px-xl py-md rounded-full bg-primary-700/90 border border-secondary/50 text-center">
            <p data-design-text-token="label-md" className="font-label text-label-md text-on-primary">
              {" وجّه الكاميرا نحو بطاقة الموظف "}
            </p>
          </div>
        </main>
        <footer className="relative z-10 px-lg pb-2xl pt-md flex items-center justify-center">
          <button type="button" className="h-[48px] px-xl rounded-full bg-primary-700/90 border border-outline/30 text-on-primary font-label text-label-md inline-flex items-center gap-sm">
            <span className="material-symbols-outlined text-[20px] text-secondary">
              {"keyboard"}
            </span>
            {" "}
            <span data-design-text-token="label-md">
              {"إدخال الرقم الوظيفي يدوياً"}
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
}
