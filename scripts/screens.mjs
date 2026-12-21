// Map of Stitch export folders (design/stitch/<dir>) to app routes and component names.
// kind: "console" = web console with the shared sidebar, "mobile" = phone app, "page" = full page.
export const screens = [
  { dir: "_1", name: "Login", route: "/login", kind: "page", title: "تسجيل الدخول" },
  { dir: "_2", name: "Dashboard", route: "/console", kind: "console", title: "لوحة التحكم" },
  { dir: "_3", name: "Tickets", route: "/console/tickets", kind: "console", title: "البلاغات (كانبان)" },
  { dir: "tk_1042_1", name: "TicketDetail", route: "/console/tickets/TK-1042", kind: "console", title: "تفاصيل بلاغ" },
  { dir: "_17", name: "PestControl", route: "/console/pest-control", kind: "console", title: "مكافحة الحشرات" },
  { dir: "_4", name: "Tenants", route: "/console/tenants", kind: "console", title: "المستأجرون" },
  { dir: "_5", name: "Permits", route: "/console/permits", kind: "console", title: "الطلبات والتصاريح" },
  { dir: "_19", name: "Finance", route: "/console/finance", kind: "console", title: "الموافقات المالية والتحصيل" },
  { dir: "_18", name: "Fines", route: "/console/fines", kind: "console", title: "المخالفات" },
  { dir: "k_03", name: "DesignReview", route: "/console/tcd", kind: "console", title: "مراجعة التصاميم TCD" },
  { dir: "q_0315_1", name: "PaidServiceQuote", route: "/console/paid-services", kind: "console", title: "الخدمات المدفوعة" },
  { dir: "_20", name: "Parking", route: "/console/parking", kind: "console", title: "اشتراكات الجراج" },
  { dir: "_9", name: "Attendance", route: "/console/attendance", kind: "console", title: "الحضور والورديات" },
  { dir: "_22", name: "ControlRoom", route: "/console/control-room", kind: "console", title: "غرفة التحكم" },
  { dir: "_28", name: "Reports", route: "/console/reports", kind: "console", title: "التقارير" },
  { dir: "sla", name: "SettingsSla", route: "/console/settings/sla", kind: "console", title: "الإعدادات: قواعد SLA" },
  { dir: "qr", name: "SettingsZones", route: "/console/settings/zones", kind: "console", title: "الإعدادات: المناطق وأكواد QR" },
  { dir: "_27", name: "SettingsRoles", route: "/console/settings/roles", kind: "console", title: "الإعدادات: الأدوار والصلاحيات" },

  { dir: "_12", name: "PublicReport", route: "/r/gate-2-wc", kind: "mobile", app: "visitor", title: "بلاغ الزائر بالـ QR" },
  { dir: "tk_1088", name: "PublicReportSent", route: "/r/sent", kind: "mobile", app: "visitor", title: "تم استلام البلاغ" },

  { dir: "_13", name: "TechJobs", route: "/m/tech", kind: "mobile", app: "tech", title: "مهامي" },
  { dir: "tk_1042_3", name: "TechJob", route: "/m/tech/job", kind: "mobile", app: "tech", title: "تفاصيل المهمة" },
  { dir: "tk_1042_4", name: "TechJobComplete", route: "/m/tech/job/complete", kind: "mobile", app: "tech", title: "إنهاء المهمة" },

  { dir: "_14", name: "QualityRound", route: "/m/quality", kind: "mobile", app: "quality", title: "جولة تفتيش" },
  { dir: "_15", name: "QualityNewIssue", route: "/m/quality/new", kind: "mobile", app: "quality", title: "بلاغ جديد" },
  { dir: "tk_1042_5", name: "QualityVerify", route: "/m/quality/verify", kind: "mobile", app: "quality", title: "التحقق من الإصلاح" },
  { dir: "_16", name: "QualityFine", route: "/m/quality/fine", kind: "mobile", app: "quality", title: "إصدار مخالفة" },

  { dir: "_6", name: "SupervisorShift", route: "/m/supervisor", kind: "mobile", app: "supervisor", title: "تسجيل الحضور" },
  { dir: "_7", name: "SupervisorScan", route: "/m/supervisor/scan", kind: "mobile", app: "supervisor", title: "مسح بطاقة موظف" },
  { dir: "_8", name: "SupervisorScanned", route: "/m/supervisor/scanned", kind: "mobile", app: "supervisor", title: "تم تسجيل الحضور" },

  { dir: "1", name: "Gate", route: "/m/gate", kind: "mobile", app: "gate", title: "بوابة التحميل" },
  { dir: "pr_2207", name: "GateAllowed", route: "/m/gate/allowed", kind: "mobile", app: "gate", title: "مسموح بالدخول" },
  { dir: "_21", name: "GateDenied", route: "/m/gate/denied", kind: "mobile", app: "gate", title: "ممنوع الدخول" },

  { dir: "_10", name: "TenantHome", route: "/m/tenant", kind: "mobile", app: "tenant", title: "الرئيسية" },
  { dir: "_11", name: "TenantNewTicket", route: "/m/tenant/new-ticket", kind: "mobile", app: "tenant", title: "بلاغ صيانة جديد" },
  { dir: "tk_1042_2", name: "TenantTrack", route: "/m/tenant/track", kind: "mobile", app: "tenant", title: "متابعة البلاغ" },
  { dir: "_24", name: "TenantAccounts", route: "/m/tenant/accounts", kind: "mobile", app: "tenant", title: "الحسابات" },
  { dir: "_25", name: "TenantPermits", route: "/m/tenant/permits", kind: "mobile", app: "tenant", title: "التصاريح" },
  { dir: "_26", name: "TenantFines", route: "/m/tenant/fines", kind: "mobile", app: "tenant", title: "المخالفات" },
  { dir: "q_0315_2", name: "TenantQuote", route: "/m/tenant/quote", kind: "mobile", app: "tenant", title: "عرض السعر" },

  { dir: "_23", name: "ChatChannels", route: "/m/chat", kind: "mobile", app: "chat", title: "المحادثات" },
  { dir: "tk_1042_6", name: "ChatTicket", route: "/m/chat/TK-1042", kind: "mobile", app: "chat", title: "محادثة البلاغ" },
];
