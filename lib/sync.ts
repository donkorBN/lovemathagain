"use client";
// Optional cloud sync. Only switches on when NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.
// Progress always lives in the browser first; when signed in it is merged with the copy in Supabase.
import { createClient, type SupabaseClient, type Session } from "@supabase/supabase-js";
import { getProgress, replaceProgress, subscribe, type Progress } from "./progress";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const syncEnabled = !!(url && key);

let client: SupabaseClient | null = null;
export function supabase() { if (!syncEnabled) return null; return (client ??= createClient(url!, key!)); }

export async function signIn(email: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return supabase()!.auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}${base}/profile/` } });
}
export async function signOut() { await supabase()?.auth.signOut(); }

/** Combine two copies of progress without losing anything either one has learned. */
export function merge(a: Progress, b: Progress): Progress {
  const newer = a.updatedAt >= b.updatedAt ? a : b;
  const daily = { ...a.daily }; for (const [k, v] of Object.entries(b.daily)) daily[k] = Math.max(daily[k] || 0, v);
  const lessons = { ...a.lessons };
  for (const [k, v] of Object.entries(b.lessons)) { const x = lessons[k]; lessons[k] = !x ? v : { done: x.done || v.done, best: Math.max(x.best, v.best), times: Math.max(x.times, v.times), at: x.at > v.at ? x.at : v.at }; }
  const concepts = { ...a.concepts };
  for (const [k, v] of Object.entries(b.concepts)) { const x = concepts[k]; concepts[k] = !x || v.last > x.last || (v.last === x.last && v.attempts > x.attempts) ? v : x; }
  const streak = a.streak.last > b.streak.last || (a.streak.last === b.streak.last && a.streak.count >= b.streak.count) ? a.streak : b.streak;
  return { ...newer, xp: Math.max(a.xp, b.xp), daily, lessons, concepts, streak: { ...streak, best: Math.max(a.streak.best, b.streak.best) },
    bookmarks: [...new Set([...a.bookmarks, ...b.bookmarks])], answered: Math.max(a.answered, b.answered) };
}

let started = false;
export function startSync(onSession: (s: Session | null) => void) {
  const sb = supabase(); if (!sb || started) return () => {};
  started = true;
  let userId: string | null = null; let timer: ReturnType<typeof setTimeout> | undefined; let pulling = false;
  const push = async () => {
    if (!userId || pulling) return;
    const p = getProgress();
    await sb.from("progress").upsert({ user_id: userId, data: p, updated_at: new Date().toISOString() });
  };
  const pull = async () => {
    if (!userId) return; pulling = true;
    const { data } = await sb.from("progress").select("data").eq("user_id", userId).maybeSingle();
    if (data?.data) replaceProgress(merge(getProgress(), data.data as Progress));
    pulling = false; await push();
  };
  const unsubStore = subscribe(() => { clearTimeout(timer); timer = setTimeout(push, 1500); });
  const { data: authSub } = sb.auth.onAuthStateChange((_e, session) => {
    onSession(session);
    const id = session?.user.id ?? null;
    if (id && id !== userId) { userId = id; pull(); } else if (!id) userId = null;
  });
  return () => { unsubStore(); authSub.subscription.unsubscribe(); clearTimeout(timer); started = false; };
}
