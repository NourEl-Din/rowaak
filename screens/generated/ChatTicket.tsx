"use client";
// Generated from design/stitch/tk_1042_6/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const playBtn = document.getElementById('voice-play-btn');\n      const playIcon = document.getElementById('voice-play-icon');\n      let playing = false;\n      if (playBtn && playIcon) {\n        playBtn.addEventListener('click', function () {\n          playing = !playing;\n          playIcon.textContent = playing ? 'pause' : 'play_arrow';\n        });\n      }\n\n      const form = document.getElementById('chat-composer');\n      const input = document.getElementById('chat-input');\n      const messages = document.getElementById('chat-messages');\n      if (form && input && messages) {\n        form.addEventListener('submit', function (e) {\n          e.preventDefault();\n          const text = input.value.trim();\n          if (!text) return;\n\n          const wrapper = document.createElement('div');\n          wrapper.className = 'flex flex-col items-end mr-auto max-w-[85%] space-y-xs';\n          wrapper.innerHTML =\n            '<div class=\"bg-primary text-on-primary rounded-xl px-md py-sm space-y-xs shadow-sm\">' +\n              '<p data-design-text-token=\"body-md\" class=\"font-body text-body-md text-on-primary\"></p>' +\n              '<div class=\"flex items-center justify-end gap-xs\">' +\n                '<span data-design-text-token=\"numeric-md\" class=\"font-numeric text-numeric-md tabular-nums text-on-primary/80\" dir=\"ltr\">20:25</span>' +\n                '<span class=\"material-symbols-outlined text-[16px] text-secondary\" aria-label=\"تمت القراءة\">done_all</span>' +\n              '</div>' +\n            '</div>';\n          wrapper.querySelector('p').textContent = text;\n          messages.appendChild(wrapper);\n          input.value = '';\n          messages.scrollTop = messages.scrollHeight;\n        });\n      }\n    })();\n  ";

export default function ChatTicket() {
  useStitchScript(SCRIPT);
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-full">
      <div className="w-full max-w-[390px] mx-auto min-h-[100dvh] md:min-h-full flex flex-col bg-surface">
        <div className="sticky top-0 z-20">
          <header className="bg-primary text-on-primary px-lg py-md flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm min-w-0">
              <button type="button" aria-label="العودة للمحادثات" className="w-[40px] h-[40px] rounded-full bg-primary-700/70 text-on-primary flex items-center justify-center shrink-0 hover:bg-primary-700">
                <span className="material-symbols-outlined text-[20px]">
                  {"arrow_forward"}
                </span>
              </button>
              <div className="min-w-0">
                <h1 data-design-text-token="label-md" className="font-label text-label-md text-on-primary truncate">
                  {" #TK-1042 · تسريب مياه "}
                </h1>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-primary/80 truncate">
                  {" كافيه ليالي · G-03 · 4 مشاركين "}
                </p>
              </div>
            </div>
            <button type="button" aria-label="اتصال هاتفي" className="w-[40px] h-[40px] rounded-full bg-primary-700/70 text-secondary flex items-center justify-center shrink-0 hover:bg-primary-700">
              <span className="material-symbols-outlined text-[20px]">
                {"call"}
              </span>
            </button>
          </header>
          <div className="bg-sand border-b border-outline px-lg py-sm flex items-center justify-between gap-sm">
            <div className="flex items-center gap-sm min-w-0">
              <span className="material-symbols-outlined text-[16px] text-primary shrink-0">
                {"push_pin"}
              </span>
              {" "}
              <span data-design-text-token="label-md" className="px-sm py-xs rounded-full bg-info-100 text-info font-label text-label-md shrink-0">
                {" قيد التنفيذ "}
              </span>
              {" "}
              <span data-design-text-token="label-md" className="px-sm py-xs rounded-full bg-warning-100 text-warning font-label text-label-md shrink-0">
                {" SLA: 45 د "}
              </span>
            </div>
            <Link href="/console/tickets/TK-1042" data-design-text-token="label-md" className="font-label text-label-md text-primary hover:underline shrink-0">
              {" التفاصيل "}
            </Link>
          </div>
        </div>
        <main id="chat-messages" className="flex-1 px-lg py-lg space-y-md overflow-y-auto">
          <div className="flex justify-center">
            <span data-design-text-token="body-sm" className="px-md py-xs rounded-full bg-sand border border-outline font-body text-body-sm text-on-surface-muted">
              {" اليوم "}
            </span>
          </div>
          <div className="flex flex-col items-start max-w-[85%] space-y-xs">
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-primary px-xs">
              {" كافيه ليالي · G-03 "}
            </span>
            <div className="bg-surface-raised border border-outline rounded-xl p-sm space-y-sm shadow-sm">
              <img src="/stitch/tk_1042_6/image_1.jpg" alt="صورة تسريب مياه من السقف في كافيه ليالي" className="w-full h-40 object-cover rounded-lg border border-outline" />
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface px-xs">
                {" يوجد تسريب مياه واضح من السقف المستعار فوق ركن التحضير، يرجى سرعة المعالجة. "}
              </p>
              <div className="flex items-center justify-end px-xs">
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted" dir="ltr">
                  {" 20:15 "}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end mr-auto max-w-[85%] space-y-xs">
            <div className="bg-primary text-on-primary rounded-xl px-md py-sm space-y-xs shadow-sm">
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-primary">
                {" تم استلام البلاغ وتوجيه الفني محمود السيد فوراً، سيصل خلال 10 دقائق. "}
              </p>
              <div className="flex items-center justify-end gap-xs">
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-primary/80" dir="ltr">
                  {" 20:17 "}
                </span>
                {" "}
                <span className="material-symbols-outlined text-[16px] text-secondary" aria-label="تمت القراءة">
                  {"done_all"}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start max-w-[85%] space-y-xs">
            <span data-design-text-token="body-sm" className="font-body text-body-sm text-primary px-xs">
              {" محمود السيد · فني سباكة "}
            </span>
            <div className="bg-surface-raised border border-outline rounded-xl px-md py-sm space-y-xs shadow-sm w-64">
              <div className="flex items-center gap-sm">
                <button type="button" id="voice-play-btn" aria-label="تشغيل الرسالة الصوتية" className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 hover:bg-primary-700 transition-colors duration-state-change">
                  <span id="voice-play-icon" className="material-symbols-outlined text-[22px]">
                    {"play_arrow"}
                  </span>
                </button>
                <div className="flex-1 flex items-center gap-xs h-7" aria-hidden="true">
                  <span className="w-1 h-3 rounded-full bg-primary"></span>
                  {" "}
                  <span className="w-1 h-5 rounded-full bg-primary"></span>
                  {" "}
                  <span className="w-1 h-4 rounded-full bg-primary"></span>
                  {" "}
                  <span className="w-1 h-6 rounded-full bg-primary"></span>
                  {" "}
                  <span className="w-1 h-3 rounded-full bg-primary"></span>
                  {" "}
                  <span className="w-1 h-5 rounded-full bg-sand-300"></span>
                  {" "}
                  <span className="w-1 h-4 rounded-full bg-sand-300"></span>
                  {" "}
                  <span className="w-1 h-6 rounded-full bg-sand-300"></span>
                  {" "}
                  <span className="w-1 h-3 rounded-full bg-sand-300"></span>
                  {" "}
                  <span className="w-1 h-4 rounded-full bg-sand-300"></span>
                  {" "}
                  <span className="w-1 h-2 rounded-full bg-sand-300"></span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-primary" dir="ltr">
                  {" 0:18 "}
                </span>
                {" "}
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-surface-muted" dir="ltr">
                  {" 20:22 "}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end mr-auto max-w-[85%] space-y-xs">
            <div className="bg-primary text-on-primary rounded-xl px-md py-sm space-y-xs shadow-sm">
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-primary">
                {" ممتاز، يرجى رفع صور بعد الإصلاح قبل إغلاق المهمة. "}
              </p>
              <div className="flex items-center justify-end gap-xs">
                <span data-design-text-token="numeric-md" className="font-numeric text-numeric-md tabular-nums text-on-primary/80" dir="ltr">
                  {" 20:24 "}
                </span>
                {" "}
                <span className="material-symbols-outlined text-[16px] text-secondary" aria-label="تمت القراءة">
                  {"done_all"}
                </span>
              </div>
            </div>
          </div>
        </main>
        <footer className="sticky bottom-0 bg-surface-raised border-t border-outline px-md py-sm">
          <form id="chat-composer" className="flex items-center gap-sm">
            <button type="button" aria-label="إرفاق صورة" className="w-[40px] h-[40px] rounded-full bg-sand text-primary flex items-center justify-center shrink-0 hover:bg-primary-100 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[20px]">
                {"photo_camera"}
              </span>
            </button>
            {" "}
            <input type="text" id="chat-input" placeholder="اكتب رسالة..." className="flex-1 min-w-0 h-[44px] px-md rounded-full bg-surface border border-outline text-on-surface font-body text-body-md placeholder:text-on-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
            {" "}
            <button type="button" aria-label="تسجيل رسالة صوتية" className="w-[40px] h-[40px] rounded-full bg-sand text-primary flex items-center justify-center shrink-0 hover:bg-primary-100 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[20px]">
                {"mic"}
              </span>
            </button>
            {" "}
            <button type="submit" aria-label="إرسال الرسالة" className="w-[44px] h-[44px] rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 hover:bg-primary-700 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[20px]">
                {"send"}
              </span>
            </button>
          </form>
        </footer>
      </div>
    </div>
  );
}
