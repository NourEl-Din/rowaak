// Converts the Google Stitch HTML export (design/stitch/<dir>/code.html) into
// React components under screens/generated/. Run: npm run convert [-- <Name> ...]
//
// - Tailwind classes are kept as-is (tailwind.config.ts mirrors the Stitch config).
// - The per-screen web sidebar is replaced by the shared <ConsoleSidebar>.
// - Small inline <script> blocks from Stitch run once after mount (useStitchScript).
// - Images are copied (as compressed JPEG) to public/stitch/<dir>/.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { parseDocument } from "htmlparser2";
import { screens } from "./screens.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const srcDir = path.join(root, "design/stitch");
const outDir = path.join(root, "screens/generated");
const pubDir = path.join(root, "public/stitch");
fs.mkdirSync(outDir, { recursive: true });

const only = process.argv.slice(2);

// Hash links in the export -> app routes.
const hrefMap = {
  "#dashboard": "/console",
  "#tickets": "/console/tickets",
  "#ticket-detail": "/console/tickets/TK-1042",
  "#tk-1042": "/m/chat/TK-1042",
  "#tenants": "/console/tenants",
  "#permits": "/console/permits",
  "#finance": "/console/finance",
  "#fines": "/console/fines",
  "#tcd": "/console/tcd",
  "#parking": "/console/parking",
  "#staff": "/console/attendance",
  "#attendance": "/console/attendance",
  "#security": "/console/control-room",
  "#control-room": "/console/control-room",
  "#pest-control": "/console/pest-control",
  "#reports": "/console/reports",
  "#settings": "/console/settings/sla",
  "#sla": "/console/settings/sla",
  "#zones": "/console/settings/zones",
  "#roles": "/console/settings/roles",
  "#forgot-password": "/login",
};
// Mobile hash links depend on the app the screen belongs to.
const appHrefMap = {
  tenant: {
    "#home": "/m/tenant",
    "#requests": "/m/tenant/track",
    "#new-ticket": "/m/tenant/new-ticket",
    "#permits": "/m/tenant/permits",
    "#new-permit": "/m/tenant/permits",
    "#goods-entry": "/m/tenant/permits",
    "#notifications": "/m/tenant",
    "#profile": "/m/tenant/accounts",
    "#contact": "/m/chat",
  },
  supervisor: { "#home": "/m/supervisor", "#attendance": "/m/supervisor", "#tasks": "/m/supervisor", "#tickets": "/m/supervisor", "#profile": "/m/supervisor" },
  tech: { "#home": "/m/tech", "#tasks": "/m/tech", "#profile": "/m/tech" },
  quality: { "#home": "/m/quality", "#profile": "/m/quality" },
  gate: { "#home": "/m/gate", "#profile": "/m/gate" },
  chat: { "#home": "/m/chat", "#tk-1042": "/m/chat/TK-1042" },
  visitor: {},
};

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const BLOCK = new Set([
  "div", "section", "header", "footer", "main", "aside", "nav", "ul", "ol", "li", "table", "thead", "tbody", "tfoot", "tr", "td", "th",
  "form", "h1", "h2", "h3", "h4", "h5", "h6", "p", "article", "svg", "g", "path", "fieldset", "figure", "dl", "dt", "dd", "select", "option",
]);
const ATTR = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", maxlength: "maxLength", minlength: "minLength",
  colspan: "colSpan", rowspan: "rowSpan", autocomplete: "autoComplete", autofocus: "autoFocus", novalidate: "noValidate",
  inputmode: "inputMode", contenteditable: "contentEditable", spellcheck: "spellCheck", datetime: "dateTime", srcset: "srcSet",
  crossorigin: "crossOrigin", enctype: "encType", frameborder: "frameBorder", allowfullscreen: "allowFullScreen",
  "xlink:href": "xlinkHref", "xmlns:xlink": "xmlnsXlink", "xml:space": "xmlSpace", enterkeyhint: "enterKeyHint",
  viewbox: "viewBox", preserveaspectratio: "preserveAspectRatio", gradientunits: "gradientUnits", gradienttransform: "gradientTransform",
  patternunits: "patternUnits", clippathunits: "clipPathUnits",
};
const BOOL = new Set(["hidden", "disabled", "checked", "selected", "required", "multiple", "readOnly", "autoFocus", "noValidate", "open", "allowFullScreen"]);

const NUMERIC = new Set(["rows", "cols", "size", "maxLength", "minLength", "tabIndex", "colSpan", "rowSpan", "span"]);
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const q = (s) => JSON.stringify(s);

function styleToObj(style) {
  const out = [];
  for (const decl of style.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    const v = decl.slice(i + 1).trim();
    if (!k) continue;
    const key = k.startsWith("--") ? q(k) : camel(k);
    out.push(`${key}: ${q(v)}`);
  }
  return `{{ ${out.join(", ")} }}`;
}

function textOf(node) {
  if (node.type === "text") return node.data;
  return (node.children || []).map(textOf).join("");
}

function hasClass(node, cls) {
  return (node.attribs?.class || "").split(/\s+/).includes(cls);
}

function convertScreen(s) {
  const file = path.join(srcDir, s.dir, "code.html");
  const html = fs.readFileSync(file, "utf8");
  const doc = parseDocument(html, { decodeEntities: true, lowerCaseAttributeNames: false });
  const find = (n, tag) => {
    if (n.name === tag) return n;
    for (const c of n.children || []) {
      const r = find(c, tag);
      if (r) return r;
    }
    return null;
  };
  const body = find(doc, "body");
  const scripts = [];
  let usesLink = false;
  let usesSidebar = false;
  let imgCount = 0;
  const mobile = s.kind === "mobile";
  const hmap = { ...hrefMap, ...(mobile ? appHrefMap[s.app] || {} : {}) };

  const pubScreen = path.join(pubDir, s.dir);
  const copyImage = (src) => {
    fs.mkdirSync(pubScreen, { recursive: true });
    let name;
    if (src.startsWith("data:image")) {
      name = `embedded_${++imgCount}.jpg`;
      const b64 = src.slice(src.indexOf(",") + 1);
      const tmp = path.join(pubScreen, `tmp_${imgCount}.png`);
      fs.writeFileSync(tmp, Buffer.from(b64, "base64"));
      execFileSync("convert", [tmp, "-resize", "1600x1600>", "-quality", "82", path.join(pubScreen, name)]);
      fs.unlinkSync(tmp);
    } else {
      name = path.basename(src).replace(/\.png$/i, ".jpg");
      const out = path.join(pubScreen, name);
      if (!fs.existsSync(out)) {
        execFileSync("convert", [path.join(srcDir, s.dir, src), "-resize", "1200x1200>", "-quality", "80", out]);
      }
    }
    return `/stitch/${s.dir}/${name}`;
  };

  function attrs(node) {
    const a = { ...node.attribs };
    const parts = [];
    let cls = a.class;
    if (a["data-stitch-vh"]) {
      const [from, to] = a["data-stitch-vh"].split("===");
      const repl = mobile ? "min-h-[100dvh] md:min-h-full" : to;
      if (cls) cls = cls.split(/\s+/).map((c) => (c === from ? repl : c)).join(" ");
      delete a["data-stitch-vh"];
    }
    if (cls !== undefined) a.class = cls;
    let tag = node.name;
    if (tag === "img" && a.src) a.src = copyImage(a.src);
    if (tag === "a" && a.href && hmap[a.href]) {
      a.href = hmap[a.href];
      tag = "Link";
      usesLink = true;
    }
    // form controls: uncontrolled defaults
    if (node.name === "input" || node.name === "textarea") {
      if ("value" in a) { a.defaultValue = a.value; delete a.value; }
      if ("checked" in a) { a.defaultChecked = ""; delete a.checked; }
    }
    if (node.name === "select") {
      const opts = [];
      const walk = (n) => { if (n.name === "option") opts.push(n); (n.children || []).forEach(walk); };
      walk(node);
      const sel = opts.find((o) => "selected" in o.attribs);
      if (sel) a.defaultValue = sel.attribs.value ?? textOf(sel).trim();
      opts.forEach((o) => delete o.attribs.selected);
    }
    if (node.name === "form") delete a.action;
    for (const [k0, v] of Object.entries(a)) {
      if (/^on[a-z]+$/i.test(k0)) continue;
      let k = ATTR[k0] || ATTR[k0.toLowerCase()] || k0;
      if (!ATTR[k0] && k0.includes("-") && !k0.startsWith("data-") && !k0.startsWith("aria-")) k = camel(k0);
      if (k0.includes(":") && !ATTR[k0]) continue;
      if (k === "style") { parts.push(`style=${styleToObj(v)}`); continue; }
      if (k === "defaultChecked") { parts.push("defaultChecked"); continue; }
      if (BOOL.has(k) && (v === "" || v === k0 || v === "true")) { parts.push(k); continue; }
      if (k === "hidden" && v === "until-found") { parts.push("hidden"); continue; }
      if (NUMERIC.has(k) && /^-?\d+$/.test(v)) { parts.push(`${k}={${v}}`); continue; }
      parts.push(`${k}=${q(v)}`);
    }
    return { tag, str: parts.length ? " " + parts.join(" ") : "" };
  }

  function isSidebar(node) {
    return node.name === "aside" && textOf(node).includes("لوحة التحكم") && /bg-primary/.test(node.attribs.class || "");
  }

  function render(node, depth, siblings, idx) {
    const pad = "  ".repeat(depth);
    if (node.type === "comment" || node.type === "directive") return "";
    if (node.type === "text") {
      const t = node.data;
      if (!t.trim()) {
        const prev = siblings[idx - 1];
        const next = siblings[idx + 1];
        const inline = (n) => n && n.type === "tag" && !BLOCK.has(n.name);
        if (inline(prev) && inline(next)) return `${pad}{" "}\n`;
        return "";
      }
      const collapsed = t.replace(/\s+/g, " ");
      return `${pad}{${q(collapsed)}}\n`;
    }
    if (node.type === "script") {
      if (!node.attribs.src) scripts.push(textOf(node));
      return "";
    }
    if (node.type === "style") return "";
    if (node.type !== "tag") return "";
    if (!mobile && s.kind === "console" && isSidebar(node)) {
      usesSidebar = true;
      const dark = hasClass(node, "bg-primary-700");
      return `${pad}<ConsoleSidebar${dark ? " dark" : ""} />\n`;
    }
    const { tag, str } = attrs(node);
    if (node.name === "textarea") {
      const v = textOf(node);
      const a = v.trim() ? `${str} defaultValue={${q(v.trim())}}` : str;
      return `${pad}<textarea${a} />\n`;
    }
    if (VOID.has(node.name)) return `${pad}<${tag}${str} />\n`;
    const kids = node.children || [];
    const inner = kids.map((c, i) => render(c, depth + 1, kids, i)).join("");
    if (!inner) return `${pad}<${tag}${str}></${tag}>\n`;
    return `${pad}<${tag}${str}>\n${inner}${pad}</${tag}>\n`;
  }

  const kids = body.children;
  const inner = kids.map((c, i) => render(c, 3, kids, i)).join("");
  const bodyClass = body.attribs.class || "";
  const client = scripts.length > 0;
  const lines = [];
  lines.push(`// Generated from design/stitch/${s.dir}/code.html by scripts/convert-stitch.mjs. Do not edit by hand:`);
  lines.push(`// copy it out of screens/generated/ first if the screen needs real behaviour.`);
  if (client) lines.unshift(`"use client";`);
  if (usesLink) lines.push(`import Link from "next/link";`);
  if (usesSidebar) lines.push(`import ConsoleSidebar from "@/components/ConsoleSidebar";`);
  if (client) lines.push(`import { useStitchScript } from "@/components/useStitchScript";`);
  lines.push("");
  if (client) lines.push(`const SCRIPT = ${q(scripts.join("\n;\n"))};`, "");
  lines.push(`export default function ${s.name}() {`);
  if (client) lines.push(`  useStitchScript(SCRIPT);`);
  lines.push(`  return (`);
  lines.push(`    <div className=${q(bodyClass + " min-h-full")}>`);
  lines.push(inner.trimEnd());
  lines.push(`    </div>`);
  lines.push(`  );`);
  lines.push(`}`);
  fs.writeFileSync(path.join(outDir, `${s.name}.tsx`), lines.join("\n") + "\n");
  return { name: s.name, client, scripts: scripts.length, sidebar: usesSidebar };
}

for (const s of screens) {
  if (only.length && !only.includes(s.name)) continue;
  const r = convertScreen(s);
  console.log(`${r.name.padEnd(20)} script:${r.scripts} sidebar:${r.sidebar}`);
}
