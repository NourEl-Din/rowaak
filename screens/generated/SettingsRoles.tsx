"use client";
// Generated from design/stitch/_27/code.html by scripts/convert-stitch.mjs. Do not edit by hand:
// copy it out of screens/generated/ first if the screen needs real behaviour.
import Link from "next/link";
import ConsoleSidebar from "@/components/ConsoleSidebar";
import { useStitchScript } from "@/components/useStitchScript";

const SCRIPT = "\n    (function () {\n      const roles = [\n        { name: 'مدير العمليات', perms: ['1111', '1111', '1111', '1101', '1111', '1111'] },\n        { name: 'الجودة', perms: ['1111', '1000', '1000', '0000', '1110', '1000'] },\n        { name: 'الصيانة', perms: ['1110', '1000', '1000', '0000', '1000', '1000'] },\n        { name: 'النظافة', perms: ['1110', '0000', '0000', '0000', '0000', '0000'] },\n        { name: 'الأمن', perms: ['1100', '1001', '1000', '0000', '1111', '0000'] },\n        { name: 'التصاريح', perms: ['1000', '1111', '1000', '1000', '1000', '1000'] },\n        { name: 'TCD', perms: ['1000', '1001', '1000', '0000', '0000', '1111'] },\n        { name: 'التأجير', perms: ['1000', '1000', '1111', '1000', '1000', '1000'] },\n        { name: 'المالية', perms: ['1000', '1001', '1000', '1111', '1101', '0000'] },\n        { name: 'التسويق', perms: ['1000', '1100', '1000', '0000', '0000', '1000'] },\n        { name: 'خدمة العملاء', perms: ['1110', '1000', '1100', '0000', '1000', '0000'] },\n        { name: 'المستأجر', perms: ['1100', '1100', '0000', '1000', '1000', '1100'] }\n      ];\n      const labels = ['عرض', 'إنشاء', 'تعديل', 'اعتماد'];\n      const tbody = document.getElementById('roles-tbody');\n\n      if (tbody) {\n        roles.forEach(function (role) {\n          const tr = document.createElement('tr');\n          tr.className = 'hover:bg-sand/30';\n          let html = '<td class=\"px-md py-md font-label text-label-md text-on-surface sticky right-0 bg-surface-raised whitespace-nowrap\" data-design-text-token=\"label-md\">' + role.name + '</td>';\n\n          role.perms.forEach(function (mask) {\n            html += '<td class=\"px-md py-md\"><div class=\"flex items-center gap-xs\">';\n            for (let i = 0; i < 4; i++) {\n              const active = mask[i] === '1';\n              html +=\n                '<button type=\"button\" aria-pressed=\"' + active + '\" class=\"perm-toggle px-xs py-xs rounded-sm text-body-sm font-body transition-colors duration-state-change ' +\n                (active ? 'bg-primary text-on-primary' : 'bg-surface border border-outline text-on-surface-muted') +\n                '\">' + labels[i] + '</button>';\n            }\n            html += '</div></td>';\n          });\n          tr.innerHTML = html;\n          tbody.appendChild(tr);\n        });\n\n        tbody.addEventListener('click', function (e) {\n          const btn = e.target.closest('.perm-toggle');\n          if (!btn) return;\n          const active = btn.getAttribute('aria-pressed') === 'true';\n          btn.setAttribute('aria-pressed', active ? 'false' : 'true');\n          btn.classList.toggle('bg-primary', !active);\n          btn.classList.toggle('text-on-primary', !active);\n          btn.classList.toggle('bg-surface', active);\n          btn.classList.toggle('border', active);\n          btn.classList.toggle('border-outline', active);\n          btn.classList.toggle('text-on-surface-muted', active);\n        });\n      }\n\n      const newRoleBtn = document.getElementById('new-role-btn');\n      const newRoleForm = document.getElementById('new-role-form');\n      if (newRoleBtn && newRoleForm) {\n        newRoleBtn.addEventListener('click', function () {\n          newRoleForm.hidden = !newRoleForm.hidden;\n        });\n        newRoleForm.addEventListener('submit', function (e) {\n          e.preventDefault();\n          newRoleForm.hidden = true;\n        });\n      }\n    })();\n  ";

export default function SettingsRoles() {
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
                  {" الإعدادات · الأدوار والصلاحيات "}
                </h1>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                  {" مصفوفة صلاحيات الوصول (عرض / إنشاء / تعديل / اعتماد) لكل دور عبر وحدات المنصة "}
                </p>
              </div>
              <button type="button" id="new-role-btn" className="h-[44px] px-xl rounded-lg bg-primary text-on-primary hover:bg-primary-700 font-label text-label-md inline-flex items-center gap-sm transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]">
                  {"add"}
                </span>
                {" "}
                <span data-design-text-token="label-md">
                  {"دور جديد"}
                </span>
              </button>
            </div>
            <nav aria-label="أقسام الإعدادات" className="flex items-center gap-md overflow-x-auto">
              <Link href="/console/settings/sla" className="px-md py-md border-b-2 border-transparent text-on-surface-muted hover:text-on-surface font-body text-body-md shrink-0">
                {" قواعد SLA "}
              </Link>
              {" "}
              <Link href="/console/settings/zones" className="px-md py-md border-b-2 border-transparent text-on-surface-muted hover:text-on-surface font-body text-body-md shrink-0">
                {" المناطق وأكواد QR "}
              </Link>
              {" "}
              <Link href="/console/settings/roles" aria-current="page" className="px-md py-md border-b-2 border-primary text-primary font-label text-label-md shrink-0">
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
            <form id="new-role-form" hidden className="bg-surface-raised border border-primary/40 rounded-xl p-lg flex flex-wrap items-end gap-md shadow-sm">
              <label className="flex-1 min-w-[220px] flex flex-col gap-xs">
                <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                  {"اسم الدور الجديد"}
                </span>
                {" "}
                <input type="text" placeholder="مثال: منسق الفعاليات" className="h-[44px] px-md rounded-lg bg-surface border border-outline font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
              </label>
              {" "}
              <button type="submit" className="h-[44px] px-xl rounded-lg bg-primary text-on-primary font-label text-label-md">
                {"إضافة الدور"}
              </button>
            </form>
            <div className="flex flex-wrap items-center justify-between gap-md bg-sand border border-outline rounded-lg px-lg py-sm">
              <span data-design-text-token="label-md" className="font-label text-label-md text-on-surface">
                {"مفتاح الصلاحيات داخل كل خلية:"}
              </span>
              <div className="flex flex-wrap items-center gap-md">
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                  {"عرض"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                  {"إنشاء"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                  {"تعديل"}
                </span>
                {" "}
                <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface">
                  {"اعتماد"}
                </span>
              </div>
            </div>
            <section className="bg-surface-raised border border-outline rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse">
                  <thead className="bg-sand border-b border-outline">
                    <tr>
                      <th className="px-md py-md font-label text-label-md text-on-surface sticky right-0 bg-sand z-10" data-design-text-token="label-md">
                        {"الدور"}
                      </th>
                      <th className="px-md py-md font-label text-label-md text-on-surface" data-design-text-token="label-md">
                        {"البلاغات والصيانة"}
                      </th>
                      <th className="px-md py-md font-label text-label-md text-on-surface" data-design-text-token="label-md">
                        {"التصاريح"}
                      </th>
                      <th className="px-md py-md font-label text-label-md text-on-surface" data-design-text-token="label-md">
                        {"المستأجرون"}
                      </th>
                      <th className="px-md py-md font-label text-label-md text-on-surface" data-design-text-token="label-md">
                        {"المالية"}
                      </th>
                      <th className="px-md py-md font-label text-label-md text-on-surface" data-design-text-token="label-md">
                        {"الأمن والمخالفات"}
                      </th>
                      <th className="px-md py-md font-label text-label-md text-on-surface" data-design-text-token="label-md">
                        {"التصاميم TCD"}
                      </th>
                    </tr>
                  </thead>
                  <tbody id="roles-tbody" className="divide-y divide-outline"></tbody>
                </table>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
