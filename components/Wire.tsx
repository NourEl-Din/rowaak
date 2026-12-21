"use client";
import { useRef } from "react";

export type WireHandler = (el: HTMLElement, root: HTMLElement) => void;

// Gives behaviour to buttons in a converted Stitch screen without rewriting its markup:
// a click on a button/link whose visible text contains one of the keys runs that handler.
// The longest matching key wins, so "رفض الاعتراض" beats "رفض".
export default function Wire({ actions, children }: { actions: Record<string, WireHandler>; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const keys = Object.keys(actions).sort((a, b) => b.length - a.length);
  return (
    <div
      ref={ref}
      className="contents"
      onClickCapture={(e) => {
        const el = (e.target as HTMLElement).closest("button, a, [role=button]") as HTMLElement | null;
        if (!el || !ref.current) return;
        const text = (el.textContent || "").replace(/\s+/g, " ").trim();
        const key = keys.find((k) => text.includes(k));
        if (!key) return;
        e.preventDefault();
        e.stopPropagation();
        actions[key](el, ref.current);
      }}
    >
      {children}
    </div>
  );
}

// Replace text in rendered markup after mount (e.g. a ticket number baked into a Stitch screen).
export function swapText(root: HTMLElement | null, pairs: [string, string][]) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  while ((n = walker.nextNode())) {
    let v = n.nodeValue || "";
    for (const [a, b] of pairs) if (a !== b) v = v.split(a).join(b);
    if (v !== n.nodeValue) n.nodeValue = v;
  }
}
