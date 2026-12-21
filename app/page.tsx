import Link from "next/link";
import { screens } from "@/scripts/screens.mjs";
import { ArchMark } from "@/components/Logo";
import ResetDemo from "@/components/ResetDemo";

type S = { route: string; kind: string; app?: string; title: string };

const GROUPS: { key: string; title: string; icon: string; note: string; match: (s: S) => boolean }[] = [
  { key: "console", title: "لوحة تحكم الإدارة (ويب)", icon: "desktop_windows", note: "مدير العمليات والأقسام", match: (s) => s.kind === "console" || s.route === "/login" },
  { key: "visitor", title: "بلاغ الزائر بالـ QR", icon: "qr_code_2", note: "من غير تسجيل دخول", match: (s) => s.app === "visitor" },
  { key: "tech", title: "تطبيق الفني", icon: "engineering", note: "موبايل", match: (s) => s.app === "tech" },
  { key: "quality", title: "تطبيق الجودة", icon: "fact_check", note: "موبايل", match: (s) => s.app === "quality" },
  { key: "supervisor", title: "تطبيق المشرف (الحضور بالـ QR)", icon: "badge", note: "الموظفين ملهمش تطبيق", match: (s) => s.app === "supervisor" },
  { key: "gate", title: "بوابة الأمن", icon: "shield", note: "مسح التصاريح", match: (s) => s.app === "gate" },
  { key: "tenant", title: "تطبيق المستأجر", icon: "storefront", note: "موبايل", match: (s) => s.app === "tenant" },
  { key: "chat", title: "المحادثات", icon: "forum", note: "موبايل", match: (s) => s.app === "chat" },
];

const STORY = [
  { n: 1, title: "زائر يمسح QR ويبلّغ", body: "يختار المشكلة ويضغط إرسال. البلاغ بيتفتح فوراً من غير تسجيل.", href: "/r/gate-2-wc", cta: "افتح صفحة الزائر" },
  { n: 2, title: "البلاغ يظهر عند الإدارة", body: "في عمود «جديد» ومعاه عداد SLA. اضغط «تعيين فني».", href: "/console/tickets", cta: "افتح البلاغات" },
  { n: 3, title: "الفني يستلم ويصلّح", body: "قبول المهمة، بدء العمل، صور بعد الإصلاح، ثم «إرسال للتحقق».", href: "/m/tech", cta: "افتح تطبيق الفني" },
  { n: 4, title: "الجودة تعتمد أو ترفض", body: "مقارنة قبل وبعد، ثم «اعتماد وإغلاق» أو رفض بسبب.", href: "/m/quality", cta: "افتح تطبيق الجودة" },
  { n: 5, title: "الداشبورد يتحدث", body: "البلاغات المفتوحة، البلاغات الحرجة، ونشاط اليوم، وسجل البلاغ كامل.", href: "/console", cta: "افتح لوحة التحكم" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-surface">
      <header className="bg-primary text-on-primary">
        <div className="max-w-[1200px] mx-auto px-xl py-3xl grid lg:grid-cols-[1.3fr_1fr] gap-2xl items-center">
          <div className="flex flex-col gap-lg">
            <div className="flex items-center gap-md">
              <div className="w-12 h-12 rounded-md bg-primary-700 border border-secondary/40 flex items-center justify-center">
                <ArchMark className="w-7 h-7 text-secondary" />
              </div>
              <span className="font-headline text-headline-lg">رِواق</span>
              <span className="px-md py-xs rounded-full bg-secondary text-primary-700 font-label text-label-md">ديمو تفاعلي</span>
            </div>
            <h1 className="font-headline text-headline-display">كل تشغيل المول في مكان واحد</h1>
            <p className="font-body text-body-lg text-on-primary/85 max-w-[60ch]">
              البلاغات والـ SLA، المستأجرين والتصاريح، الحضور بالـ QR، والأمن. كل الشاشات هنا شغالة بداتا نموذجية لمول النخيل.
            </p>
            <div className="flex flex-wrap gap-md">
              <Link href="/tour" className="h-[48px] px-xl rounded-md bg-secondary text-primary-700 font-label text-label-md flex items-center gap-sm">
                <span className="material-symbols-outlined">play_arrow</span>جولة الديمو
              </Link>
              <Link href="/r/gate-2-wc" className="h-[48px] px-xl rounded-md border border-on-primary/30 font-label text-label-md flex items-center gap-sm hover:bg-primary-500/40">
                <span className="material-symbols-outlined">qr_code_2</span>ابدأ القصة
              </Link>
              <Link href="/console" className="h-[48px] px-xl rounded-md border border-on-primary/30 font-label text-label-md flex items-center gap-sm hover:bg-primary-500/40">
                <span className="material-symbols-outlined">dashboard</span>لوحة التحكم
              </Link>
              <ResetDemo />
            </div>
          </div>
          <svg viewBox="0 0 400 240" aria-hidden="true" className="w-full max-h-[260px]">
            <g fill="none" stroke="#C9A24B" strokeWidth="5" strokeLinecap="round">
              <path d="M20 220V110q0-50 40-70q40 20 40 70v110" /><path d="M100 220V110q0-50 40-70q40 20 40 70v110" />
              <path d="M180 220V110q0-50 40-70q40 20 40 70v110" /><path d="M260 220V110q0-50 40-70q40 20 40 70v110" />
              <path d="M340 220V110q0-38 30-58" /><path d="M8 222h384" />
            </g>
          </svg>
        </div>
      </header>

      <section className="max-w-[1200px] mx-auto px-xl py-2xl flex flex-col gap-lg">
        <div className="flex flex-col gap-xs">
          <h2 className="font-headline text-headline-lg text-on-surface">قصة الديمو: بلاغ من أوله لآخره</h2>
          <p className="font-body text-body-md text-on-surface-muted">
            افتح لوحة التحكم في نافذة والموبايل في نافذة تانية جنبها، وكل خطوة هتظهر في التانية على طول.
          </p>
        </div>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-md">
          {STORY.map((s) => (
            <li key={s.n} className="bg-surface-raised border border-outline rounded-lg p-lg flex flex-col gap-sm">
              <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-numeric">{s.n}</span>
              <h3 className="font-label text-label-md text-on-surface">{s.title}</h3>
              <p className="font-body text-body-sm text-on-surface-muted flex-1">{s.body}</p>
              <Link href={s.href} target="_blank" className="text-primary font-label text-label-md flex items-center gap-xs hover:underline">
                {s.cta}
                <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="max-w-[1200px] mx-auto px-xl pb-3xl flex flex-col gap-lg">
        <h2 className="font-headline text-headline-lg text-on-surface">كل الشاشات ({(screens as S[]).length})</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-md">
          {GROUPS.map((g) => {
            const list = (screens as S[]).filter(g.match);
            return (
              <div key={g.key} className="bg-surface-raised border border-outline rounded-lg p-lg flex flex-col gap-md">
                <div className="flex items-center gap-sm">
                  <span className="w-9 h-9 rounded-md bg-primary-100 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">{g.icon}</span>
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-on-surface">{g.title}</span>
                    <span className="font-body text-body-sm text-on-surface-muted">{g.note}</span>
                  </div>
                </div>
                <ul className="flex flex-col divide-y divide-outline">
                  {list.map((s) => (
                    <li key={s.route}>
                      <Link href={s.route} className="flex items-center justify-between py-sm font-body text-body-md text-on-surface hover:text-primary">
                        {s.title}
                        <span className="material-symbols-outlined text-[18px] text-on-surface-muted">arrow_back</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
