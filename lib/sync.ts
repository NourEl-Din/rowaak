"use client";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { useDemo, type SharedState } from "./store";

// Shares the demo state between devices through one Supabase row, with live updates.
// Without NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY the demo stays local.
// Accept the project URL with or without a trailing "/rest/v1" (the API page shows both).
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, "").replace(/\/rest\/v1$/, "");
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
const TABLE = "demo_state";

export const syncEnabled = Boolean(URL && KEY);

let client: SupabaseClient | null = null;
let started = false;
let applyingRemote = false;
let lastSent = "";

function room() {
  if (typeof window === "undefined") return "default";
  return new URLSearchParams(window.location.search).get("room") || localStorage.getItem("riwaq-room") || "default";
}

function shared(): SharedState {
  const s = useDemo.getState();
  return { tickets: s.tickets, activity: s.activity, nextId: s.nextId, seededAt: s.seededAt, event: s.event, permits: s.permits, fines: s.fines, scanned: s.scanned, nextPermit: s.nextPermit, nextFine: s.nextFine };
}

function applyRemote(state: SharedState) {
  const json = JSON.stringify(state);
  if (json === lastSent) return;
  lastSent = json;
  applyingRemote = true;
  const prev = useDemo.getState().event;
  useDemo.setState({
    ...state,
    // show other devices' events as a toast
    toast: state.event && state.event.id !== prev?.id ? state.event : useDemo.getState().toast,
  });
  applyingRemote = false;
}

export function startSync() {
  if (!syncEnabled || started || typeof window === "undefined") return;
  started = true;
  client = createClient(URL!, KEY!);
  const id = room();
  localStorage.setItem("riwaq-room", id);

  const push = async () => {
    const state = shared();
    const json = JSON.stringify(state);
    if (json === lastSent) return;
    lastSent = json;
    const { error } = await client!.from(TABLE).upsert({ id, state, updated_at: new Date().toISOString() });
    if (error) console.warn("sync push failed", error.message);
  };

  (async () => {
    const { data, error } = await client!.from(TABLE).select("state").eq("id", id).maybeSingle();
    if (error) {
      console.warn("sync load failed", error.message);
      return;
    }
    // A row saved by an older version of the demo lacks the newer lists: start it fresh.
    if (data?.state && (data.state as SharedState).permits) applyRemote(data.state as SharedState);
    else await push();

    useDemo.subscribe((s, p) => {
      if (applyingRemote) return;
      if (s.tickets !== p.tickets || s.activity !== p.activity || s.permits !== p.permits || s.fines !== p.fines || s.scanned !== p.scanned || s.seededAt !== p.seededAt) push();
    });

    client!
      .channel(`demo-${id}`)
      .on("postgres_changes", { event: "*", schema: "public", table: TABLE, filter: `id=eq.${id}` }, (msg) => {
        const st = (msg.new as { state?: SharedState })?.state;
        if (st) applyRemote(st);
      })
      .subscribe();
  })();
}
