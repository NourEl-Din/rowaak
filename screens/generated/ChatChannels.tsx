"use client";
// Generated from design/stitch/_23/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const searchInput = document.getElementById('chat-search-input');\n      const items = document.querySelectorAll('.chat-item');\n      if (searchInput) {\n        searchInput.addEventListener('input', function () {\n          const q = searchInput.value.trim().toLowerCase();\n          items.forEach(function (item) {\n            const text = item.textContent.toLowerCase();\n            item.hidden = q.length > 0 && !text.includes(q);\n          });\n        });\n      }\n    })();\n  ";

export default function ChatChannels() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full flex flex-col bg-surface">
        <header className="bg-primary text-on-primary px-lg pt-lg pb-lg space-y-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-sm">
              <svg className="w-6 h-6 text-secondary shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M6 28V15C6 9.5 11 4.5 16 2C21 4.5 26 9.5 26 15V28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                <path d="M11 28V17C11 13.5 13.5 10.5 16 9C18.5 10.5 21 13.5 21 17V28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
              </svg>
              <div>
                <h1 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-primary leading-tight">
                  {" المحادثات "}
                </h1>
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-primary/80">
                  {" مول النخيل · 8 رسائل غير مقروءة "}
                </span>
              </div>
            </div>
            <button type="button" aria-label="محادثة جديدة" className="w-[40px] h-[40px] rounded-full bg-primary-700 border border-secondary/40 text-secondary flex items-center justify-center hover:bg-primary-500 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[20px]">
                {"edit_square"}
              </span>
            </button>
          </div>
          <div className="relative">
            <span className="material-symbols-outlined text-[20px] text-on-surface-muted absolute right-md top-1/2 -translate-y-1/2 pointer-events-none">
              {"search"}
            </span>
            {" "}
            <input type="search" id="chat-search-input" placeholder="ابحث عن قناة، بلاغ #TK، أو مستأجر..." className="w-full h-[44px] pr-2xl pl-md rounded-lg bg-surface-raised border border-outline text-on-surface font-body text-body-md placeholder:text-on-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary" />
          </div>
        </header>
        <main className="flex-1 px-lg py-lg space-y-xl">
          <section aria-label="قنوات الأقسام" className="space-y-sm chat-group">
            <div className="flex items-center justify-between px-xs">
              <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface-muted">
                {" قنوات الأقسام "}
              </h2>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"2 قناة"}
              </span>
            </div>
            <div className="space-y-sm">
              <a href="#security-gates" className="chat-item block bg-surface-raised border border-outline rounded-lg p-md hover:border-primary/40 transition-colors duration-state-change">
                <div className="flex items-center gap-md">
                  <div className="w-11 h-11 rounded-lg bg-primary-100 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      {"tag"}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-sm">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">
                        {" #فريق-بوابات-الأمن "}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted shrink-0" dir="ltr">
                        {" 21:14 "}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-sm mt-xs">
                      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted truncate">
                        {" كريم منصور: تم توجيه بديل لبوابة 3 "}
                      </p>
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums min-w-[24px] h-[24px] px-xs rounded-full bg-secondary text-primary-700 inline-flex items-center justify-center shrink-0">
                        {" 2 "}
                      </span>
                    </div>
                  </div>
                </div>
              </a>
              {" "}
              <a href="#hvac-team" className="chat-item block bg-surface-raised border border-outline rounded-lg p-md hover:border-primary/40 transition-colors duration-state-change">
                <div className="flex items-center gap-md">
                  <div className="w-11 h-11 rounded-lg bg-primary-100 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      {"tag"}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-sm">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">
                        {" #فنيي-التكييف "}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted shrink-0" dir="ltr">
                        {" 20:40 "}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-sm mt-xs">
                      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted truncate">
                        {" محمود السيد: فحص وحدة التبريد AHU-04 مكتمل "}
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </section>
          <section aria-label="محادثات البلاغات" className="space-y-sm chat-group">
            <div className="flex items-center justify-between px-xs">
              <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface-muted">
                {" محادثات البلاغات "}
              </h2>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"تُنشأ تلقائياً لكل بلاغ"}
              </span>
            </div>
            <div className="space-y-sm">
              <Link href="/m/chat/TK-1042" className="chat-item block bg-surface-raised border border-primary/40 rounded-lg p-md hover:border-primary transition-colors duration-state-change">
                <div className="flex items-center gap-md">
                  <div className="w-11 h-11 rounded-lg bg-info-100 text-info flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      {"water_drop"}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-sm">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">
                        {" #TK-1042 تسريب مياه "}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-primary shrink-0" dir="ltr">
                        {" 20:24 "}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-sm mt-xs">
                      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted truncate">
                        {" رسالة صوتية (0:18) · كافيه ليالي G-03 "}
                      </p>
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums min-w-[24px] h-[24px] px-xs rounded-full bg-secondary text-primary-700 inline-flex items-center justify-center shrink-0">
                        {" 3 "}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
              {" "}
              <a href="#tk-1039" className="chat-item block bg-surface-raised border border-outline rounded-lg p-md hover:border-primary/40 transition-colors duration-state-change">
                <div className="flex items-center gap-md">
                  <div className="w-11 h-11 rounded-lg bg-warning-100 text-warning flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      {"ac_unit"}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-sm">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">
                        {" #TK-1039 عطل تكييف مركزي "}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted shrink-0" dir="ltr">
                        {" 19:50 "}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-sm mt-xs">
                      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted truncate">
                        {" زارا · B-14: يرجى فحص درجة الحرارة "}
                      </p>
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums min-w-[24px] h-[24px] px-xs rounded-full bg-secondary text-primary-700 inline-flex items-center justify-center shrink-0">
                        {" 1 "}
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </section>
          <section aria-label="دعم المستأجرين" className="space-y-sm chat-group">
            <div className="flex items-center justify-between px-xs">
              <h2 data-design-text-token="label-md" className="font-label text-label-md text-on-surface-muted">
                {" دعم المستأجرين "}
              </h2>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                {"2 محادثة"}
              </span>
            </div>
            <div className="space-y-sm">
              <a href="#layali-support" className="chat-item block bg-surface-raised border border-outline rounded-lg p-md hover:border-primary/40 transition-colors duration-state-change">
                <div className="flex items-center gap-md">
                  <div className="w-11 h-11 rounded-full bg-sand border border-outline text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      {"storefront"}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-sm">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">
                        {" كافيه ليالي · G-03 "}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted shrink-0" dir="ltr">
                        {" 18:10 "}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-sm mt-xs">
                      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted truncate">
                        {" بانتظار اعتماد تصريح الدخول المسائي "}
                      </p>
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums min-w-[24px] h-[24px] px-xs rounded-full bg-secondary text-primary-700 inline-flex items-center justify-center shrink-0">
                        {" 2 "}
                      </span>
                    </div>
                  </div>
                </div>
              </a>
              {" "}
              <a href="#sham-support" className="chat-item block bg-surface-raised border border-outline rounded-lg p-md hover:border-primary/40 transition-colors duration-state-change">
                <div className="flex items-center gap-md">
                  <div className="w-11 h-11 rounded-full bg-sand border border-outline text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">
                      {"restaurant"}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-sm">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface truncate">
                        {" مطعم الشام · FC-04 "}
                      </span>
                      {" "}
                      <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted shrink-0" dir="ltr">
                        {" أمس "}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-sm mt-xs">
                      <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted truncate">
                        {" تم استلام اعتراض المخالفة وجاري المراجعة "}
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
