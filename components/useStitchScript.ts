"use client";
import { useEffect } from "react";

// Runs the small vanilla-JS snippet that came with a Stitch screen (tabs, toggles),
// once, after the static markup has mounted.
export function useStitchScript(code: string) {
  useEffect(() => {
    try {
      new Function(code)();
    } catch (e) {
      console.warn("stitch script failed", e);
    }
  }, [code]);
}
