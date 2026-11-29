"use client";
// Learner progress: XP, daily goal, a forgiving streak, mastery per concept and a spaced-review
// schedule. Stored in the browser; lib/sync.ts mirrors it to Supabase when the learner signs in.
import { useSyncExternalStore } from "react";

export interface ConceptState { score: number; attempts: number; correct: number; box: number; due: string; last: string }
export interface LessonState { done: boolean; best: number; times: number; at: string }
export interface Progress {
  version: 2;
  xp: number;
  goal: number;
  daily: Record<string, number>;
  streak: { count: number; best: number; last: string; freezes: number };
  lessons: Record<string, LessonState>;
  concepts: Record<string, ConceptState>;
  bookmarks: string[];
  resume: { lesson: string; card: number } | null;
  answered: number;
  updatedAt: string;
}

const KEY = "lma-progress-v2";
/** Days until a concept comes back for review, by Leitner box. */
const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120];
export const MASTERY_SCORE = 0.8;

const pad = (x: number) => String(x).padStart(2, "0");
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (k: string, n: number) => { const [y, m, d] = k.split("-").map(Number); return dayKey(new Date(y, m - 1, d + n)); };
const daysBetween = (a: string, b: string) => {
  const [y1, m1, d1] = a.split("-").map(Number), [y2, m2, d2] = b.split("-").map(Number);
  return Math.round((new Date(y2, m2 - 1, d2).getTime() - new Date(y1, m1 - 1, d1).getTime()) / 864e5);
};

export const fresh = (): Progress => ({
  version: 2, xp: 0, goal: 30, daily: {}, streak: { count: 0, best: 0, last: "", freezes: 1 },
  lessons: {}, concepts: {}, bookmarks: [], resume: null, answered: 0, updatedAt: new Date(0).toISOString(),
});

let state: Progress = fresh();
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try { const raw = localStorage.getItem(KEY); if (raw) state = { ...fresh(), ...JSON.parse(raw) }; } catch { /* first visit or storage blocked */ }
  state = settleStreak(state);
}
function save(next: Progress, touch = true) {
  state = touch ? { ...next, updatedAt: new Date().toISOString() } : next;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

/**
 * Called on load. Missed days use up streak freezes first; if there aren't enough,
 * the streak quietly starts again. Nothing else is lost.
 */
function settleStreak(p: Progress): Progress {
  const today = dayKey(); const s = { ...p.streak };
  if (!s.last || s.count === 0) return p;
  const gap = daysBetween(s.last, today) - 1; // whole days missed
  if (gap <= 0) return p;
  if (gap <= s.freezes) { s.freezes -= gap; s.last = addDays(today, -1); }
  else { s.count = 0; }
  return { ...p, streak: s };
}

export function getProgress() { load(); return state; }
export function subscribe(cb: () => void) { load(); listeners.add(cb); return () => listeners.delete(cb); }
const serverSnapshot = fresh();
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getProgress, () => serverSnapshot);
}
/** True once the browser copy has been read (avoids flashing empty progress). */
export function useHydrated() {
  return useSyncExternalStore((cb) => { load(); listeners.add(cb); return () => listeners.delete(cb); }, () => true, () => false);
}

/* ---------- actions ---------- */

export function addXp(amount: number) {
  const p = getProgress(); const today = dayKey();
  const daily = { ...p.daily, [today]: (p.daily[today] || 0) + amount };
  const s = { ...p.streak };
  if (s.last !== today) {
    s.count = s.last === addDays(today, -1) ? s.count + 1 : 1;
    s.last = today;
    // Earn a freeze every 7 days of streak (hold at most 2).
    if (s.count % 7 === 0) s.freezes = Math.min(2, s.freezes + 1);
  }
  s.best = Math.max(s.best, s.count);
  save({ ...p, xp: p.xp + amount, daily, streak: s });
}

export function recordAnswer(concept: string | undefined, correct: boolean) {
  const p = getProgress();
  const next = { ...p, answered: p.answered + 1 };
  if (concept) {
    const c = p.concepts[concept] ?? { score: 0, attempts: 0, correct: 0, box: 0, due: dayKey(), last: "" };
    next.concepts = { ...p.concepts, [concept]: { ...c, score: c.score * 0.7 + (correct ? 0.3 : 0), attempts: c.attempts + 1, correct: c.correct + (correct ? 1 : 0), last: dayKey() } };
  }
  save(next);
}

/** After a lesson or review: move each concept up a box if it went well, down if not, and set its next review date. */
export function scheduleConcepts(results: Record<string, { right: number; total: number }>) {
  const p = getProgress(); const concepts = { ...p.concepts }; const today = dayKey();
  for (const [id, r] of Object.entries(results)) {
    const c = concepts[id] ?? { score: 0, attempts: 0, correct: 0, box: 0, due: today, last: today };
    const ok = r.total === 0 || r.right / r.total >= 0.8;
    const box = ok ? Math.min(INTERVALS.length - 1, c.box + 1) : Math.max(1, c.box - 1);
    concepts[id] = { ...c, box, due: addDays(today, INTERVALS[box]) };
  }
  save({ ...p, concepts });
}

export function completeLesson(id: string, accuracy: number) {
  const p = getProgress(); const prev = p.lessons[id];
  save({ ...p, resume: p.resume?.lesson === id ? null : p.resume,
    lessons: { ...p.lessons, [id]: { done: true, best: Math.max(prev?.best ?? 0, accuracy), times: (prev?.times ?? 0) + 1, at: dayKey() } } });
}

export function setResume(lesson: string, card: number) {
  const p = getProgress(); if (p.resume?.lesson === lesson && p.resume.card === card) return;
  save({ ...p, resume: { lesson, card } }, false);
}
export function setGoal(goal: number) { save({ ...getProgress(), goal }); }
export function toggleBookmark(id: string) {
  const p = getProgress(); const has = p.bookmarks.includes(id);
  save({ ...p, bookmarks: has ? p.bookmarks.filter((b) => b !== id) : [...p.bookmarks, id] });
}
export function replaceProgress(next: Progress) { save({ ...fresh(), ...next }, false); }
export function resetProgress() { save(fresh()); }

/* ---------- derived ---------- */

export const todayXp = (p: Progress) => p.daily[dayKey()] || 0;
export const isMastered = (c?: ConceptState) => !!c && c.score >= MASTERY_SCORE && c.attempts >= 4;
export function dueConcepts(p: Progress) {
  const today = dayKey();
  return Object.entries(p.concepts).filter(([, c]) => c.box > 0 && c.due <= today).map(([id]) => id);
}
export function lastNDays(p: Progress, nDays = 7) {
  const today = dayKey();
  return Array.from({ length: nDays }, (_, i) => { const k = addDays(today, i - nDays + 1); return { day: k, xp: p.daily[k] || 0 }; });
}
