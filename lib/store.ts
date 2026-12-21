"use client";
import { create } from "zustand";
import { useEffect, useState } from "react";
import { persist, createJSONStorage } from "zustand/middleware";

export type TicketStatus = "new" | "assigned" | "in_progress" | "awaiting_verify" | "on_hold" | "closed";
export type Source = "qr" | "tenant" | "quality" | "paid" | "pest";
export type Priority = "urgent" | "high" | "normal";

export type TimelineEntry = { at: number; who: string; text: string };
export type Ticket = {
  id: string;
  title: string;
  unit: string;
  floor: string;
  category: string;
  priority: Priority;
  source: Source;
  status: TicketStatus;
  createdAt: number;
  slaMinutes: number;
  assignee?: string;
  reporter?: string;
  description?: string;
  holdReason?: string;
  afterPhoto?: boolean;
  timeline: TimelineEntry[];
};

export type Activity = { at: number; text: string; tone: "ok" | "warn" | "bad" | "info" };

export const TECHNICIAN = "أحمد السعيد";
export const INSPECTOR = "طارق العتيبي";
export const MANAGER = "طارق منصور";


export type PermitStatus = "finance" | "review" | "approved" | "rejected" | "hold";
export type Permit = {
  id: string;
  type: string;
  icon: string;
  unit: string;
  window: string;
  date: string;
  contractor: string;
  workers: number;
  driver?: string;
  plate?: string;
  status: PermitStatus;
  createdAt: number;
  note?: string;
};
export type FineStatus = "issued" | "disputed" | "paid" | "cancelled";
export type Fine = {
  id: string;
  unit: string;
  type: string;
  amount: number;
  inspector: string;
  status: FineStatus;
  createdAt: number;
  note?: string;
  dispute?: string;
};
export type Tenant = { name: string; unit: string; debt: number; overdue: number; limit: number };

export const TENANTS: Record<string, Tenant> = {
  "G-03": { name: "كافيه ليالي", unit: "G-03", debt: 48500, overdue: 35, limit: 30000 },
  "FC-04": { name: "مطعم الشام", unit: "FC-04", debt: 22300, overdue: 50, limit: 20000 },
  "B-14": { name: "أزياء النخبة", unit: "B-14", debt: 0, overdue: 0, limit: 40000 },
  "F-08": { name: "مطعم المذاق", unit: "F-08", debt: 6800, overdue: 8, limit: 25000 },
  "A-08": { name: "بصريات الرؤية", unit: "A-08", debt: 0, overdue: 0, limit: 15000 },
  "F-02": { name: "مطعم الديوان", unit: "F-02", debt: 0, overdue: 0, limit: 20000 },
};
export const tenantLabel = (unit: string) => `${TENANTS[unit]?.name ?? "مستأجر"} · ${unit}`;

// Morning cleaning shift: who has scanned in already, and who is still expected.
export const SHIFT_SIZE = 24;
export const SHIFT_PRESENT_BASE = 18;
export const SHIFT_PENDING = [
  { name: "رامي منير", role: "عامل نظافة", zone: "الدور الأول · المنطقة ج" },
  { name: "سامح جمال", role: "عامل نظافة", zone: "البوابة الغربية" },
  { name: "هاني فؤاد", role: "عامل نظافة", zone: "ساحة المطاعم" },
  { name: "محمود السيد", role: "عامل نظافة", zone: "الدور الأول - المنطقة ب" },
  { name: "عادل شوقي", role: "عامل نظافة", zone: "مواقف الزوار · P2" },
  { name: "كريم ماهر", role: "عامل نظافة", zone: "دورات المياه · بوابة 2" },
];
export const ATTENDANCE_BASE = 182;
export const PERMITS_PENDING_BASE = 6;

export const PERMIT_STATUS: Record<PermitStatus, { label: string; cls: string }> = {
  finance: { label: "بانتظار الموافقة المالية", cls: "bg-warning-100 text-warning" },
  review: { label: "بانتظار فريق التصاريح", cls: "bg-info-100 text-info" },
  approved: { label: "معتمد", cls: "bg-success-100 text-success" },
  rejected: { label: "مرفوض", cls: "bg-error-100 text-error" },
  hold: { label: "إيقاف مالي", cls: "bg-error-100 text-error" },
};
export const FINE_STATUS: Record<FineStatus, { label: string; cls: string }> = {
  issued: { label: "صادرة/غير مدفوعة", cls: "bg-warning-100 text-warning" },
  disputed: { label: "معترض عليها", cls: "bg-info-100 text-info" },
  paid: { label: "مدفوعة", cls: "bg-success-100 text-success" },
  cancelled: { label: "ملغاة", cls: "bg-sand text-on-surface-muted" },
};
export const fmtMoney = (n: number) => `${n.toLocaleString("en-US")} ج.م`;

const min = 60_000;

type Seed = { tickets: Ticket[]; activity: Activity[]; nextId: number; seededAt: number; permits: Permit[]; fines: Fine[]; scanned: string[]; nextPermit: number; nextFine: number };
function seed(now = Date.now()): Seed {
  const t = (p: Partial<Ticket> & Pick<Ticket, "id" | "title" | "unit" | "status">): Ticket => ({
    floor: "الدور الأرضي",
    category: "سباكة",
    priority: "normal",
    source: "tenant",
    createdAt: now - 60 * min,
    slaMinutes: 240,
    timeline: [],
    ...p,
  });
  const tickets: Ticket[] = [
    t({
      id: "TK-1042", title: "تسريب مياه في السقف", unit: "B-14", status: "in_progress", priority: "urgent", category: "سباكة",
      source: "tenant", reporter: "زارا · B-14", assignee: TECHNICIAN, createdAt: now - 95 * min, slaMinutes: 180,
      description: "مياه بتنقط من السقف فوق منطقة البروفات، والأرضية مبلولة.",
      timeline: [
        { at: now - 95 * min, who: "زارا · B-14", text: "تم فتح البلاغ من تطبيق المستأجر" },
        { at: now - 88 * min, who: MANAGER, text: `تم التعيين إلى ${TECHNICIAN}` },
        { at: now - 70 * min, who: TECHNICIAN, text: "بدء العمل في الموقع" },
      ],
    }),
    t({ id: "TK-1039", title: "عطل في وحدة التكييف", unit: "G-03", status: "assigned", priority: "high", category: "تكييف", assignee: "كريم فوزي", createdAt: now - 40 * min, slaMinutes: 120 }),
    t({ id: "TK-1045", title: "إضاءة معطلة في الممر", unit: "ممر C", floor: "الدور الأول", status: "new", category: "كهرباء", source: "quality", createdAt: now - 12 * min }),
    t({ id: "TK-1047", title: "باب الطوارئ لا يغلق", unit: "بوابة 4", status: "new", priority: "high", category: "مدني", source: "quality", createdAt: now - 6 * min, slaMinutes: 120 }),
    t({ id: "TK-1036", title: "انسداد صرف المطبخ", unit: "F-07", floor: "ساحة المطاعم", status: "on_hold", category: "سباكة", holdReason: "بانتظار قطع غيار", assignee: "سامح علي", createdAt: now - 300 * min }),
    t({ id: "TK-1031", title: "سلم كهربائي متوقف", unit: "سلم 2", status: "awaiting_verify", priority: "urgent", category: "سلالم ومصاعد", assignee: "وليد حسن", createdAt: now - 160 * min, afterPhoto: true }),
    t({ id: "TK-1041", title: "ضعف التبريد في المعرض", unit: "G-08", status: "new", priority: "high", category: "تكييف", createdAt: now - 20 * min, slaMinutes: 120 }),
    t({ id: "TK-1037", title: "تنظيف زجاج الممر الشرقي", unit: "S-04", floor: "الدور الثاني", status: "assigned", category: "نظافة", source: "quality", assignee: "سعاد درويش", createdAt: now - 50 * min }),
    t({ id: "TK-1040", title: "تذبذب كهرباء لوحة التوزيع", unit: "E-02", floor: "الدور الأول", status: "in_progress", priority: "high", category: "كهرباء", assignee: "مصطفى فتحي", createdAt: now - 110 * min, slaMinutes: 120 }),
    t({ id: "TK-1043", title: "معالجة رش وقائي", unit: "ساحة المطاعم", floor: "الدور الثاني", status: "in_progress", category: "مكافحة حشرات", source: "pest", assignee: "شركة بيست جارد", createdAt: now - 30 * min }),
    t({ id: "TK-1033", title: "تغيير محبس مياه", unit: "B-02", floor: "الدور الأول", status: "awaiting_verify", category: "سباكة", source: "paid", assignee: "سامح علي", createdAt: now - 200 * min, afterPhoto: true }),
    t({ id: "TK-1035", title: "إصلاح شفاط المطبخ", unit: "F-03", floor: "ساحة المطاعم", status: "on_hold", category: "تكييف", holdReason: "بانتظار دخول المحل", assignee: "كريم فوزي", createdAt: now - 260 * min }),
    t({ id: "TK-1025", title: "قفل باب دورة المياه", unit: "دورة مياه 3", status: "closed", category: "مدني", source: "qr", createdAt: now - 600 * min }),
    t({ id: "TK-1028", title: "أرضية زلقة عند المدخل", unit: "بوابة 1", status: "closed", category: "نظافة", source: "qr", createdAt: now - 400 * min }),
  ];
  const activity: Activity[] = [
    { at: now - 10 * min, text: "تم اعتماد تصريح أعمال ليلية لمحل G-03", tone: "ok" },
    { at: now - 25 * min, text: "سجّل فريق النظافة حضور 18 من 24 في وردية الصباح", tone: "info" },
    { at: now - 42 * min, text: "تصريح دخول بضائع لكافيه ليالي موقوف مالياً", tone: "bad" },
  ];
  const p = (x: Partial<Permit> & Pick<Permit, "id" | "type" | "unit" | "status">): Permit => ({
    icon: "assignment", window: "18:00 – 22:00", date: "اليوم", contractor: "—", workers: 1, createdAt: now - 120 * min, ...x,
  });
  const permits: Permit[] = [
    p({ id: "PR-2207", type: "دخول بضائع", icon: "local_shipping", unit: "G-03", status: "approved", contractor: "توريدات الواحة", workers: 2, driver: "محمود عبد الرحمن", plate: "ق ص ع 4821" }),
    p({ id: "PR-2184", type: "توريد أغذية", icon: "local_shipping", unit: "FC-04", status: "hold", window: "17:00 – 19:00", contractor: "سعيد محمود", workers: 1, driver: "سعيد محمود", plate: "أ ب ج 1194" }),
    p({ id: "PR-2214", type: "أعمال صيانة ليلية", icon: "nightlight", unit: "G-03", status: "finance", window: "23:00 – 04:00", date: "غداً", contractor: "شركة المدار", workers: 6, createdAt: now - 40 * min }),
    p({ id: "PR-2216", type: "دخول بضائع", icon: "local_shipping", unit: "B-14", status: "review", window: "07:00 – 09:30", date: "غداً", contractor: "لوجستيك الخليج", workers: 4, driver: "حسن فاروق", plate: "ر س ط 2290", createdAt: now - 25 * min }),
    p({ id: "PR-2217", type: "تصريح عمل ساخن (لحام)", icon: "local_fire_department", unit: "F-08", status: "finance", window: "00:00 – 04:00", date: "غداً", contractor: "مؤسسة الإتقان", workers: 3, createdAt: now - 15 * min }),
  ];
  const fines: Fine[] = [
    { id: "VL-412", unit: "FC-04", type: "سد مخرج طوارئ", amount: 2000, inspector: INSPECTOR, status: "disputed", createdAt: now - 300 * min,
      dispute: "تم إزالة كراتين التوريد خلال 10 دقائق فور انتهاء التفريغ، والممر مفتوح بالكامل الآن." },
    { id: "VL-409", unit: "A-08", type: "تأخر فتح المحل", amount: 500, inspector: INSPECTOR, status: "paid", createdAt: now - 900 * min },
  ];
  return { tickets, activity, nextId: 1088, seededAt: now, permits, fines, scanned: [], nextPermit: 2220, nextFine: 413 };
}

export type SharedState = Pick<State, "tickets" | "activity" | "nextId" | "seededAt" | "event" | "permits" | "fines" | "scanned" | "nextPermit" | "nextFine">;

type State = {
  tickets: Ticket[];
  activity: Activity[];
  nextId: number;
  seededAt: number;
  permits: Permit[];
  fines: Fine[];
  scanned: string[];
  nextPermit: number;
  nextFine: number;
  requestPermit: (p: Pick<Permit, "type" | "icon" | "unit" | "window" | "date" | "workers" | "contractor" | "plate" | "driver">) => string;
  financeDecision: (id: string, ok: boolean, reason?: string) => void;
  permitDecision: (id: string, ok: boolean) => void;
  gateScan: (id: string) => { allowed: boolean; reason?: string; permit?: Permit };
  issueFine: (f: Pick<Fine, "unit" | "type" | "amount" | "note">) => string;
  payFine: (id: string) => void;
  disputeFine: (id: string, text: string) => void;
  resolveDispute: (id: string, cancel: boolean) => void;
  scanStaff: () => string | null;
  toast?: { id: number; text: string };
  event?: { id: number; text: string };
  createPublicReport: (issue: string, location: { unit: string; floor: string; label: string }, note?: string) => string;
  assign: (id: string, who?: string) => void;
  accept: (id: string) => void;
  start: (id: string) => void;
  submitForVerification: (id: string, note?: string) => void;
  approve: (id: string) => void;
  reject: (id: string, reason: string) => void;
  comment: (id: string, text: string) => void;
  createTicket: (p: Pick<Ticket, "title" | "unit" | "floor" | "category" | "priority" | "source" | "reporter"> & { description?: string }) => string;
  notify: (text: string, tone?: Activity["tone"]) => void;
  dismissToast: () => void;
  reset: () => void;
};

const categoryFor: Record<string, string> = {
  "مفيش مياه": "سباكة",
  "الأرضية مش نظيفة": "نظافة",
  "قفل مكسور": "مدني",
  "مفيش مناديل/صابون": "نظافة",
  "التكييف حر": "تكييف",
  "إضاءة بايظة": "كهرباء",
  "أخرى": "عام",
};

export const useDemo = create<State>()(
  persist(
    (set, get) => {
      const update = (id: string, f: (t: Ticket) => Partial<Ticket>, entry?: Omit<TimelineEntry, "at">, act?: Omit<Activity, "at">) =>
        set((s) => ({
          tickets: s.tickets.map((t) =>
            t.id === id ? { ...t, ...f(t), timeline: entry ? [...t.timeline, { ...entry, at: Date.now() }] : t.timeline } : t,
          ),
          activity: act ? [{ ...act, at: Date.now() }, ...s.activity] : s.activity,
          toast: act ? { id: Date.now(), text: act.text } : s.toast,
          event: act ? { id: Date.now(), text: act.text } : s.event,
        }));
      return {
        ...seed(),
        createPublicReport: (issue, loc, note) => {
          const id = `TK-${get().nextId}`;
          const now = Date.now();
          const ticket: Ticket = {
            id, title: issue, unit: loc.unit, floor: loc.floor, category: categoryFor[issue] ?? "عام", priority: "high", source: "qr",
            status: "new", createdAt: now, slaMinutes: 30, reporter: "زائر (QR عام)", description: note || `${issue} · ${loc.label}`,
            timeline: [{ at: now, who: "زائر (QR عام)", text: `تم فتح البلاغ بمسح كود QR في ${loc.label}` }],
          };
          set((s) => ({
            tickets: [ticket, ...s.tickets],
            nextId: s.nextId + 1,
            activity: [{ at: now, text: `بلاغ جديد من زائر: ${issue} · ${loc.label}`, tone: "warn" }, ...s.activity],
            toast: { id: now, text: `بلاغ جديد ${id}: ${issue}` },
            event: { id: now, text: `بلاغ جديد ${id}: ${issue}` },
          }));
          return id;
        },
        assign: (id, who = TECHNICIAN) =>
          update(id, () => ({ status: "assigned", assignee: who }), { who: MANAGER, text: `تم التعيين إلى ${who}` }, { text: `تم تعيين ${id} إلى ${who}`, tone: "info" }),
        accept: (id) => update(id, () => ({ status: "assigned" }), { who: TECHNICIAN, text: "قبل الفني المهمة" }),
        start: (id) => update(id, () => ({ status: "in_progress" }), { who: TECHNICIAN, text: "بدء العمل في الموقع" }, { text: `بدأ ${TECHNICIAN} العمل على ${id}`, tone: "info" }),
        submitForVerification: (id, note) =>
          update(id, () => ({ status: "awaiting_verify", afterPhoto: true }), { who: TECHNICIAN, text: note ? `تم الإصلاح: ${note}` : "تم الإصلاح ورفع صور بعد الإصلاح" }, { text: `${id} بانتظار تحقق الجودة`, tone: "warn" }),
        approve: (id) => update(id, () => ({ status: "closed" }), { who: INSPECTOR, text: "اعتماد الجودة وإغلاق البلاغ" }, { text: `أُغلق ${id} بعد اعتماد الجودة`, tone: "ok" }),
        reject: (id, reason) =>
          update(id, () => ({ status: "in_progress" }), { who: INSPECTOR, text: `رفض الجودة: ${reason}` }, { text: `رفضت الجودة إصلاح ${id}`, tone: "bad" }),
        comment: (id, text) => update(id, () => ({}), { who: MANAGER, text }),
        createTicket: (p) => {
          const id = `TK-${get().nextId}`;
          const now = Date.now();
          const sla = p.priority === "urgent" ? 60 : p.priority === "high" ? 120 : 240;
          const ticket: Ticket = {
            ...p, id, status: "new", createdAt: now, slaMinutes: sla,
            timeline: [{ at: now, who: p.reporter ?? "", text: `تم فتح البلاغ من ${SOURCE_LABEL[p.source].label}` }],
          };
          set((s) => ({
            tickets: [ticket, ...s.tickets],
            nextId: s.nextId + 1,
            activity: [{ at: now, text: `بلاغ جديد ${id}: ${p.title} · ${p.unit}`, tone: "warn" }, ...s.activity],
            toast: { id: now, text: `بلاغ جديد ${id}: ${p.title}` },
            event: { id: now, text: `بلاغ جديد ${id}: ${p.title}` },
          }));
          return id;
        },
        notify: (text, tone = "info") => set((s) => ({ activity: [{ at: Date.now(), text, tone }, ...s.activity], toast: { id: Date.now(), text }, event: { id: Date.now(), text } })),
        dismissToast: () => set({ toast: undefined }),
        requestPermit: (x) => {
          const id = `PR-${get().nextPermit}`;
          const now = Date.now();
          const permit: Permit = { ...x, id, status: "finance", createdAt: now };
          const text = `طلب تصريح جديد ${id}: ${x.type} · ${tenantLabel(x.unit)}`;
          set((s) => ({
            permits: [permit, ...s.permits], nextPermit: s.nextPermit + 1,
            activity: [{ at: now, text, tone: "info" }, ...s.activity], toast: { id: now, text }, event: { id: now, text },
          }));
          return id;
        },
        financeDecision: (id, ok, reason) => {
          const p = get().permits.find((x) => x.id === id);
          if (!p) return;
          const text = ok ? `موافقة مالية على ${id} · ${tenantLabel(p.unit)}` : `إيقاف مالي للتصريح ${id} · مديونية ${fmtMoney(TENANTS[p.unit]?.debt ?? 0)}`;
          const now = Date.now();
          set((s) => ({
            permits: s.permits.map((x) => (x.id === id ? { ...x, status: ok ? "review" : "hold", note: reason } : x)),
            activity: [{ at: now, text, tone: ok ? "ok" : "bad" }, ...s.activity], toast: { id: now, text }, event: { id: now, text },
          }));
        },
        permitDecision: (id, ok) => {
          const now = Date.now();
          const text = ok ? `اعتماد التصريح ${id} وإرساله للأمن` : `رفض التصريح ${id}`;
          set((s) => ({
            permits: s.permits.map((x) => (x.id === id ? { ...x, status: ok ? "approved" : "rejected" } : x)),
            activity: [{ at: now, text, tone: ok ? "ok" : "bad" }, ...s.activity], toast: { id: now, text }, event: { id: now, text },
          }));
        },
        gateScan: (id) => {
          const p = get().permits.find((x) => x.id === id);
          const reason = !p ? "التصريح غير موجود"
            : p.status === "approved" ? undefined
            : p.status === "hold" ? "التصريح موقوف مالياً"
            : p.status === "rejected" ? "التصريح مرفوض"
            : "التصريح لم يُعتمد بعد";
          const allowed = !reason;
          const now = Date.now();
          const text = allowed ? `بوابة التحميل: دخول ${id} · ${tenantLabel(p!.unit)}` : `بوابة التحميل: محاولة دخول مرفوضة ${id} · ${reason}`;
          set((s) => ({ activity: [{ at: now, text, tone: allowed ? "ok" : "bad" }, ...s.activity], toast: { id: now, text }, event: { id: now, text } }));
          return { allowed, reason, permit: p };
        },
        issueFine: (f) => {
          const id = `VL-${get().nextFine}`;
          const now = Date.now();
          const text = `مخالفة جديدة ${id}: ${f.type} · ${tenantLabel(f.unit)} · ${fmtMoney(f.amount)}`;
          set((s) => ({
            fines: [{ ...f, id, inspector: INSPECTOR, status: "issued", createdAt: now }, ...s.fines], nextFine: s.nextFine + 1,
            activity: [{ at: now, text, tone: "bad" }, ...s.activity], toast: { id: now, text }, event: { id: now, text },
          }));
          return id;
        },
        payFine: (id) => {
          const now = Date.now();
          const text = `تم سداد المخالفة ${id}`;
          set((s) => ({
            fines: s.fines.map((x) => (x.id === id ? { ...x, status: "paid" } : x)),
            activity: [{ at: now, text, tone: "ok" }, ...s.activity], toast: { id: now, text }, event: { id: now, text },
          }));
        },
        disputeFine: (id, dispute) => {
          const now = Date.now();
          const text = `اعتراض جديد على المخالفة ${id}`;
          set((s) => ({
            fines: s.fines.map((x) => (x.id === id ? { ...x, status: "disputed", dispute } : x)),
            activity: [{ at: now, text, tone: "warn" }, ...s.activity], toast: { id: now, text }, event: { id: now, text },
          }));
        },
        resolveDispute: (id, cancel) => {
          const now = Date.now();
          const text = cancel ? `إلغاء المخالفة ${id} بعد قبول الاعتراض` : `رفض الاعتراض على ${id} والمخالفة مستحقة`;
          set((s) => ({
            fines: s.fines.map((x) => (x.id === id ? { ...x, status: cancel ? "cancelled" : "issued", dispute: cancel ? x.dispute : undefined } : x)),
            activity: [{ at: now, text, tone: cancel ? "info" : "bad" }, ...s.activity], toast: { id: now, text }, event: { id: now, text },
          }));
        },
        scanStaff: () => {
          const next = SHIFT_PENDING.find((x) => !get().scanned.includes(x.name));
          if (!next) return null;
          const now = Date.now();
          const text = `تسجيل حضور ${next.name} · ${next.zone}`;
          set((s) => ({ scanned: [...s.scanned, next.name], activity: [{ at: now, text, tone: "ok" }, ...s.activity], toast: { id: now, text }, event: { id: now, text } }));
          return next.name;
        },
        reset: () => set({ ...seed(), toast: undefined }),
      };
    },
    { name: "riwaq-demo", version: 2, migrate: () => seed() as never, storage: createJSONStorage(() => localStorage) },
  ),
);

// Keep tabs/windows in sync (phone window + console window on the same laptop).
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === "riwaq-demo") useDemo.persist.rehydrate();
  });
}

export const openTicketCount = (s: Pick<State, "tickets">) => 16 + s.tickets.filter((t) => t.status !== "closed").length;

export function slaState(t: Ticket, now = Date.now()) {
  const elapsed = (now - t.createdAt) / min;
  const left = Math.round(t.slaMinutes - elapsed);
  const ratio = Math.min(1, Math.max(0, elapsed / t.slaMinutes));
  const state: "ok" | "risk" | "late" = left < 0 ? "late" : ratio >= 0.75 ? "risk" : "ok";
  return { left, ratio, state };
}

export function fmtMinutes(m: number) {
  const a = Math.abs(m);
  if (a < 60) return `${a} د`;
  const h = Math.floor(a / 60);
  const r = a % 60;
  return r ? `${h} س ${r} د` : `${h} س`;
}

export function ago(at: number, now = Date.now()) {
  const m = Math.max(0, Math.round((now - at) / min));
  if (m < 1) return "الآن";
  return `منذ ${fmtMinutes(m)}`;
}

export const STATUS_LABEL: Record<TicketStatus, string> = {
  new: "جديد",
  assigned: "تم التعيين",
  in_progress: "قيد التنفيذ",
  awaiting_verify: "بانتظار التحقق من الجودة",
  on_hold: "معلّق",
  closed: "مغلق",
};
export const PRIORITY_LABEL: Record<Priority, string> = { urgent: "عاجل", high: "عالي", normal: "عادي" };
export const SOURCE_LABEL: Record<Source, { label: string; icon: string }> = {
  qr: { label: "QR عام", icon: "qr_code_2" },
  tenant: { label: "تطبيق المستأجر", icon: "storefront" },
  quality: { label: "تطبيق الجودة", icon: "verified" },
  paid: { label: "خدمة مدفوعة", icon: "request_quote" },
  pest: { label: "مكافحة الحشرات", icon: "pest_control" },
};

// True once the saved demo state has loaded in the browser (avoids server/client mismatch).
export function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (useDemo.persist.hasHydrated()) setReady(true);
    return useDemo.persist.onFinishHydration(() => setReady(true));
  }, []);
  return ready;
}
