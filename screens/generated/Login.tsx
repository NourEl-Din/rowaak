"use client";
// Generated from design/stitch/_1/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const toggleBtn = document.getElementById('toggle-password');\n      const passwordInput = document.getElementById('password-input');\n      const toggleIcon = document.getElementById('toggle-password-icon');\n\n      if (toggleBtn && passwordInput && toggleIcon) {\n        toggleBtn.addEventListener('click', function () {\n          const isPassword = passwordInput.type === 'password';\n          passwordInput.type = isPassword ? 'text' : 'password';\n          toggleIcon.textContent = isPassword ? 'visibility_off' : 'visibility';\n          toggleBtn.setAttribute('aria-label', isPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور');\n        });\n      }\n\n      const form = document.getElementById('login-form');\n      if (form) {\n        form.addEventListener('submit', function (e) {\n          e.preventDefault();\n        });\n      }\n    })();\n  ";

export default function Login() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <main className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-2">
        <section className="min-w-0 min-h-screen bg-surface flex flex-col justify-between px-xl py-xl sm:px-3xl sm:py-2xl">
          <header className="flex items-center justify-between w-full max-w-md mx-auto">
            <div className="flex items-center gap-sm lg:hidden">
              <svg className="w-7 h-7 text-primary" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M6 28V15C6 9.5 11 4.5 16 2C21 4.5 26 9.5 26 15V28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                <path d="M11 28V17C11 13.5 13.5 10.5 16 9C18.5 10.5 21 13.5 21 17V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
              </svg>
              <span data-design-text-token="headline-md" className="font-headline text-headline-md text-primary">
                {"رِواق"}
              </span>
            </div>
            <div className="mr-auto">
              <button type="button" id="lang-switch" className="inline-flex items-center gap-xs px-md py-sm rounded-full bg-sand text-on-surface border border-outline font-numeric text-numeric-md transition-colors duration-state-change ease-state-change hover:bg-sand-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  {"language"}
                </span>
                {" "}
                <span data-design-text-token="numeric-md">
                  {"English"}
                </span>
              </button>
            </div>
          </header>
          <div className="w-full max-w-md mx-auto my-auto py-2xl flex flex-col gap-2xl">
            <div className="flex flex-col gap-sm">
              <h1 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-surface text-balance">
                {" تسجيل الدخول "}
              </h1>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted text-pretty">
                {" أدخل بيانات حسابك للوصول إلى لوحة تشغيل مول النخيل "}
              </p>
            </div>
            <form id="login-form" className="flex flex-col gap-xl" noValidate>
              <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-sm w-full">
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"البريد الإلكتروني"}
                </span>
                {" "}
                <input type="email" name="email" dir="ltr" autoComplete="email" placeholder="tariq.mansour@nakheel-mall.sa" className="w-full h-[44px] px-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-numeric text-numeric-md text-right transition-colors duration-state-change ease-state-change focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" required />
              </label>
              <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-sm w-full">
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"كلمة المرور"}
                </span>
                <div className="relative flex items-center w-full">
                  <input id="password-input" type="password" name="password" autoComplete="current-password" placeholder="••••••••" className="w-full h-[44px] pl-3xl pr-md rounded-md bg-surface-raised text-on-surface placeholder:text-on-surface-muted border border-outline font-numeric text-numeric-md transition-colors duration-state-change ease-state-change focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" required />
                  {" "}
                  <button type="button" id="toggle-password" aria-label="إظهار كلمة المرور" className="absolute left-sm inline-flex items-center justify-center w-8 h-8 rounded-sm text-on-surface-muted hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <span id="toggle-password-icon" className="material-symbols-outlined text-[20px]">
                      {"visibility"}
                    </span>
                  </button>
                </div>
              </label>
              <div className="flex items-center justify-between gap-md">
                <label data-component-id="checkbox-standard" data-component-type="checkbox" data-component-variant="standard" className="inline-flex items-center gap-sm cursor-pointer select-none">
                  <input type="checkbox" name="remember" className="w-4 h-4 rounded-sm border-outline text-primary bg-surface-raised focus:ring-2 focus:ring-primary focus:ring-offset-0 transition-colors duration-state-change ease-state-change" defaultValue="accepted" />
                  {" "}
                  <span data-design-text-token="body-md" className="font-body text-body-md text-on-surface">
                    {"تذكرني"}
                  </span>
                </label>
                {" "}
                <Link href="/login" className="font-label text-label-md text-primary hover:text-primary-500 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm">
                  <span data-design-text-token="label-md">
                    {"نسيت كلمة المرور؟"}
                  </span>
                </Link>
              </div>
              <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="submit" className="w-full inline-flex items-center justify-center gap-sm h-[44px] px-lg rounded-md bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface">
                <span data-design-text-token="label-md">
                  {"دخول"}
                </span>
              </button>
            </form>
          </div>
          <footer className="w-full max-w-md mx-auto flex items-center justify-between text-on-surface-muted">
            <span data-design-text-token="body-sm" className="font-body text-body-sm">
              {"منصة إدارة المراكز التجارية"}
            </span>
            {" "}
            <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums">
              {"v2.4"}
            </span>
          </footer>
        </section>
        <aside className="hidden lg:flex min-w-0 min-h-screen bg-gradient-to-b from-primary to-primary-700 text-on-primary flex-col justify-between p-3xl relative overflow-hidden">
          <div className="relative z-10 flex items-center gap-md">
            <div className="w-11 h-11 rounded-md border border-secondary/40 bg-primary-700/60 flex items-center justify-center">
              <svg className="w-6 h-6 text-secondary" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M6 28V15C6 9.5 11 4.5 16 2C21 4.5 26 9.5 26 15V28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                <path d="M11 28V17C11 13.5 13.5 10.5 16 9C18.5 10.5 21 13.5 21 17V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
              </svg>
            </div>
            <span data-design-text-token="headline-lg" className="font-headline text-headline-lg text-on-primary">
              {"رِواق"}
            </span>
          </div>
          <div className="relative z-10 flex-1 flex items-center justify-center py-xl">
            <svg className="w-full max-w-lg text-secondary" viewBox="0 0 560 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="رسم هندسي لأقواس الرواق المعمارية">
              <line x1="20" y1="356" x2="540" y2="356" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.6"></line>
              {" "}
              <line x1="56" y1="370" x2="504" y2="370" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.35"></line>
              <path d="M44 356V168C44 106 94 58 148 34C202 58 252 106 252 168V356" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.9"></path>
              <path d="M64 356V174C64 122 106 80 148 58C190 80 232 122 232 174V356" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45"></path>
              <path d="M176 356V168C176 106 226 58 280 34C334 58 384 106 384 168V356" stroke="currentColor" strokeWidth="1.75"></path>
              <path d="M196 356V174C196 122 238 80 280 58C322 80 364 122 364 174V356" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5"></path>
              <path d="M308 356V168C308 106 358 58 412 34C466 58 516 106 516 168V356" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.9"></path>
              <path d="M328 356V174C328 122 370 80 412 58C454 80 496 122 496 174V356" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45"></path>
              <path d="M222 356V208C222 168 250 134 280 116C310 134 338 168 338 208V356" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.55"></path>
              <path d="M244 356V232C244 202 261 178 280 164C299 178 316 202 316 232V356" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.35"></path>
              <circle cx="148" cy="24" r="3" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.7"></circle>
              {" "}
              <circle cx="280" cy="24" r="3.5" fill="currentColor" fillOpacity="0.85"></circle>
              {" "}
              <circle cx="412" cy="24" r="3" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.7"></circle>
              <line x1="38" y1="168" x2="70" y2="168" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6"></line>
              {" "}
              <line x1="170" y1="168" x2="202" y2="168" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6"></line>
              {" "}
              <line x1="358" y1="168" x2="390" y2="168" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6"></line>
              {" "}
              <line x1="490" y1="168" x2="522" y2="168" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6"></line>
            </svg>
          </div>
          <div className="relative z-10 flex flex-col gap-md">
            <div className="w-12 h-1 bg-secondary rounded-full"></div>
            <h2 data-design-text-token="headline-display" className="font-headline text-headline-display text-on-primary">
              {" رِواق "}
            </h2>
            <p data-design-text-token="body-lg" className="font-body text-body-lg text-on-primary/90">
              {" كل تشغيل المول في مكان واحد "}
            </p>
          </div>
        </aside>
      </main>
    </div>
  );
}
