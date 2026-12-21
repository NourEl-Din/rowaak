"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArchMark } from "./Logo";
import { useDemo } from "@/lib/store";

type Step = { who: string; title: string; body: string; phone?: string; console?: string };
type Scenario = { key: string; title: string; icon: string; pitch: string; steps: Step[] };

// A guided walk for partners: the phone app and the management console side by side,
// with what to click at each step. Both frames share the same live demo data.
const SCENARIOS: Scenario[] = [
  {
    key: "tickets", title: "بلاغ صيانة", icon: "build", pitch: "من مسح QR لحد إغلاق البلاغ، والـ SLA شغال طول الوقت.",
    steps: [
      { who: "زائر المول", title: "زائر يمسح QR ويبلّغ", body: "في الموبايل: اختار «مفيش مياه» واضغط «إرسال». مفيش تسجيل دخول ولا تطبيق.", phone: "/r/gate-2-wc", console: "/console/tickets" },
      { who: "مدير العمليات", title: "البلاغ يظهر فوراً", body: "في لوحة التحكم: البلاغ الجديد في عمود «جديد» ومعاه عداد SLA. اضغط «تعيين فني».", console: "/console/tickets" },
      { who: "الفني", title: "الفني يستلم ويشتغل", body: "في الموبايل: افتح المهمة، «قبول المهمة» ثم «بدء العمل»، وبعدها «إرسال للتحقق».", phone: "/m/tech" },
      { who: "مفتش الجودة", title: "الجودة تعتمد", body: "افتح البلاغ من «بانتظار تحققي»، قارن قبل وبعد، واضغط «اعتماد وإغلاق». أو ارفض بسبب.", phone: "/m/quality", console: "/console/tickets" },
      { who: "الإدارة", title: "كل حاجة متسجلة", body: "الداشبورد ونشاط اليوم اتحدثوا. افتح البلاغ تشوف سجله كامل: مين عمل إيه وإمتى.", console: "/console" },
    ],
  },
  {
    key: "permits", title: "تصريح عمل والأمن", icon: "assignment", pitch: "المالية تعتمد الأول، بعدها فريق التصاريح، والأمن يمسح عند البوابة.",
    steps: [
      { who: "المستأجر", title: "المستأجر يطلب تصريح", body: "في الموبايل: «طلب تصريح جديد»، اختار النوع والعمال ورقم العربية، و«إرسال الطلب».", phone: "/m/tenant/permits", console: "/console/permits" },
      { who: "المالية", title: "المراجعة المالية", body: "الطلب في قائمة المالية جنب مديونية المستأجر. اختار الطلب: «موافقة»، أو «موافقة استثنائية» بسبب مكتوب لو المديونية فوق الحد، أو «إيقاف مالي».", console: "/console/finance" },
      { who: "فريق التصاريح", title: "اعتماد التصريح", body: "الطلب انتقل لفريق التصاريح ومسار الاعتماد ظاهر. اضغط «اعتماد».", console: "/console/permits" },
      { who: "الأمن", title: "البوابة: أخضر", body: "في الموبايل: «مسح رمز QR للتصريح» واختار التصريح المعتمد. الشاشة كلها تقلب أخضر.", phone: "/m/gate" },
      { who: "الأمن", title: "البوابة: أحمر", body: "امسح تاني واختار PR-2184 (موقوف مالياً). الشاشة تقلب أحمر بالسبب، والمحاولة تتسجل عند الإدارة.", phone: "/m/gate", console: "/console" },
    ],
  },
  {
    key: "fines", title: "مخالفة واعتراض", icon: "gavel", pitch: "المفتش يصدر بصورة، المستأجر يدفع أو يعترض، والإدارة تقرر.",
    steps: [
      { who: "مفتش الجودة", title: "إصدار مخالفة", body: "اختار «كافيه ليالي · G-03» ونوع المخالفة. المبلغ بيتحسب من اللائحة. اضغط «إصدار المخالفة».", phone: "/m/quality/fine", console: "/console/fines" },
      { who: "المستأجر", title: "المستأجر يعترض", body: "المخالفة وصلت للمستأجر بالصورة. اضغط «اعتراض» واكتب السبب و«إرسال الاعتراض». أو «دفع».", phone: "/m/tenant/fines", console: "/console/fines" },
      { who: "الإدارة", title: "قرار الإدارة", body: "اختار المخالفة من الجدول، اقرا الاعتراض، و«رفض الاعتراض» أو «إلغاء المخالفة». المستأجر يشوف القرار فوراً.", console: "/console/fines", phone: "/m/tenant/fines" },
    ],
  },
  {
    key: "staff", title: "الحضور بالـ QR", icon: "badge", pitch: "عمال النظافة والأمن ملهمش تطبيق: المشرف يمسح البطاقة.",
    steps: [
      { who: "المشرف", title: "المشرف يمسح البطاقات", body: "في الموبايل: «مسح بطاقة موظف». الكاميرا بتتعرّف على البطاقة وتسجل الحضور. اضغط «مسح التالي» كام مرة.", phone: "/m/supervisor", console: "/console/attendance" },
      { who: "المشرف", title: "الوردية بتكمل", body: "ارجع لشاشة الوردية: العداد زاد، واللي اتمسحوا بقوا «حاضر الآن».", phone: "/m/supervisor", console: "/console/attendance" },
      { who: "الإدارة", title: "الإدارة شايفة الحضور", body: "عداد الحضور في الداشبورد وصفحة الحضور اتحدث لحظياً.", console: "/console" },
    ],
  },
];

// Renders a page at its own viewport size, scaled to fit the box it sits in.
function ScaledFrame({ src, width, height }: { src: string; width: number; height: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(el.clientWidth / width, el.clientHeight / height)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, height]);
  return (
    <div ref={box} className="relative w-full h-full overflow-hidden">
      <iframe
        key={src}
        src={src}
        title={src}
        style={{ width, height, transform: `scale(${scale})`, transformOrigin: "top right" }}
        className="absolute top-0 right-0 border-0 bg-surface"
      />
    </div>
  );
}

// A desktop page that fills its box: laid out at least minWidth wide, scaled down only as much as needed, scrolling inside.
function FillFrame({ src, minWidth }: { src: string; minWidth: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: minWidth, h: 800, s: 1 });
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = Math.max(minWidth, el.clientWidth);
      const s = el.clientWidth / w;
      setSize({ w, h: el.clientHeight / s, s });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [minWidth]);
  return (
    <div ref={box} className="relative w-full h-full overflow-hidden">
      <iframe
        src={src}
        title={src}
        style={{ width: size.w, height: size.h, transform: `scale(${size.s})`, transformOrigin: "top right" }}
        className="absolute top-0 right-0 border-0 bg-surface"
      />
    </div>
  );
}

// A phone with real proportions: as tall as the space allows, width follows the screen's aspect.
const PHONE_W = 375;
const PHONE_H = 780;
const BEZEL = 8;
function Phone({ src }: { src: string }) {
  const area = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(640);
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const byH = el.clientHeight;
      const byW = ((el.clientWidth - 2 * BEZEL) * PHONE_H) / PHONE_W + 2 * BEZEL;
      setH(Math.max(420, Math.min(byH, byW, PHONE_H + 2 * BEZEL)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const w = ((h - 2 * BEZEL) * PHONE_W) / PHONE_H + 2 * BEZEL;
  return (
    <div ref={area} className="flex-1 min-h-0 w-full flex justify-center items-start">
      <div style={{ width: w, height: h, borderWidth: BEZEL }}
        className="rounded-[40px] border-primary-700 shadow-[0_24px_60px_rgba(15,59,60,.35)] overflow-hidden bg-surface shrink-0">
        <ScaledFrame src={src} width={PHONE_W} height={PHONE_H} />
      </div>
    </div>
  );
}

export default function Tour() {
  const [sc, setSc] = useState(0);
  const [st, setSt] = useState(0);
  const reset = useDemo((s) => s.reset);
  const scenario = SCENARIOS[sc];
  const step = scenario.steps[st];
  // keep showing the last page each side was given within this scenario
  const phone = [...scenario.steps.slice(0, st + 1)].reverse().find((s) => s.phone)?.phone ?? "/m/tenant";
  const consoleUrl = [...scenario.steps.slice(0, st + 1)].reverse().find((s) => s.console)?.console ?? "/console";
  const [nonce, setNonce] = useState(0);
  const go = (s: number, t: number) => { setSc(s); setSt(t); setNonce((n) => n + 1); };
  const last = st === scenario.steps.length - 1;

  return (
    <div className="min-h-screen flex flex-col bg-sand-300">
      <header className="bg-primary text-on-primary flex items-center gap-lg px-lg h-[64px] shrink-0">
        <Link href="/" className="flex items-center gap-sm">
          <ArchMark className="w-7 h-7 text-secondary" />
          <span className="font-headline text-headline-md">رِواق</span>
          <span className="font-body text-body-sm text-on-primary/70">جولة الديمو</span>
        </Link>
        <nav className="flex gap-xs mx-auto">
          {SCENARIOS.map((s, i) => (
            <button key={s.key} onClick={() => go(i, 0)}
              className={`h-[40px] px-md rounded-md flex items-center gap-xs font-label text-label-md ${i === sc ? "bg-secondary text-primary-700" : "text-on-primary/80 hover:bg-primary-500/40"}`}>
              <span className="material-symbols-outlined text-[18px]">{s.icon}</span>{s.title}
            </button>
          ))}
        </nav>
        <button onClick={() => { reset(); setNonce((n) => n + 1); }} className="h-[40px] px-md rounded-md border border-on-primary/30 flex items-center gap-xs font-label text-label-md hover:bg-primary-500/40">
          <span className="material-symbols-outlined text-[18px]">restart_alt</span>بداية جديدة
        </button>
      </header>

      <div className="flex flex-wrap min-[1700px]:flex-nowrap gap-lg p-lg min-[1700px]:h-[calc(100vh-64px)] min-[1700px]:min-h-[700px]">
        <aside className="w-[300px] shrink-0 bg-surface-raised rounded-lg border border-outline p-lg flex flex-col gap-md">
          <p className="font-body text-body-sm text-on-surface-muted">{scenario.pitch}</p>
          <ol className="flex flex-col gap-xs">
            {scenario.steps.map((s, i) => (
              <li key={i}>
                <button onClick={() => go(sc, i)} className={`w-full flex items-center gap-sm p-sm rounded-md text-right ${i === st ? "bg-primary-100" : "hover:bg-sand"}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-numeric text-[13px] shrink-0 ${i < st ? "bg-success text-surface-raised" : i === st ? "bg-primary text-on-primary" : "bg-sand text-on-surface-muted"}`}>
                    {i < st ? "✓" : i + 1}
                  </span>
                  <span className={`font-body text-body-sm ${i === st ? "text-primary font-label" : "text-on-surface"}`}>{s.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-auto flex flex-col gap-sm p-md rounded-lg bg-sand border border-outline animate-enter" key={`${sc}-${st}`}>
            <span className="self-start px-sm py-xs rounded-full bg-secondary-100 text-secondary-700 font-label text-[12px]">{step.who}</span>
            <h2 className="font-headline text-headline-md text-on-surface">{step.title}</h2>
            <p className="font-body text-body-md text-on-surface">{step.body}</p>
          </div>
          <div className="flex gap-sm">
            <button disabled={st === 0} onClick={() => go(sc, st - 1)} className="h-[44px] px-md rounded-md border border-outline font-label text-label-md disabled:opacity-40">السابق</button>
            <button
              onClick={() => (last ? go((sc + 1) % SCENARIOS.length, 0) : go(sc, st + 1))}
              className="flex-1 h-[44px] rounded-md bg-primary text-on-primary font-label text-label-md flex items-center justify-center gap-xs"
            >
              {last ? `السيناريو التالي: ${SCENARIOS[(sc + 1) % SCENARIOS.length].title}` : "الخطوة التالية"}
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            </button>
          </div>
        </aside>

        <section className="flex-1 min-[1700px]:flex-none min-[1700px]:w-[380px] flex flex-col items-center gap-sm h-[calc(100vh-112px)] min-h-[540px] min-[1700px]:h-auto min-[1700px]:min-h-0">
          <span className="font-label text-label-md text-primary-700">الموبايل</span>
          <Phone key={`p-${phone}-${nonce}`} src={phone} />
        </section>

        <section className="w-full min-[1700px]:w-auto min-[1700px]:flex-1 flex flex-col gap-sm min-w-0 min-h-0">
          <span className="font-label text-label-md text-primary-700">لوحة تحكم الإدارة</span>
          <div className="h-[calc(100vh-112px)] min-h-[540px] min-[1700px]:h-auto min-[1700px]:min-h-0 min-[1700px]:flex-1 rounded-lg border border-outline shadow-[0_16px_40px_rgba(15,59,60,.18)] overflow-hidden bg-surface">
            <FillFrame key={`c-${consoleUrl}-${nonce}`} src={consoleUrl} minWidth={1180} />
          </div>
        </section>
      </div>
    </div>
  );
}
