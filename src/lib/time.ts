import type { Question } from '../content/questions'
import { isComplete, type Progress } from '../game/store'
import type { Chapter } from './path'

/** Rough study time, in minutes, to learn one item well (read, try, understand, revise). */
export function minutesFor(q: Question): number {
  if (q.options.length) return 1.5 // quiz question
  if (q.tags.includes('program')) {
    const d = (q as { difficulty?: string }).difficulty // coding problem
    return d === 'easy' ? 20 : d === 'hard' ? 45 : 30
  }
  return 4 // study card / note
}

export const chapterMinutes = (c: Chapter) => c.items.reduce((s, q) => s + minutesFor(q), 0)
export const chapterLeft = (p: Progress, c: Chapter) => c.items.filter(q => !isComplete(p, q.id)).reduce((s, q) => s + minutesFor(q), 0)
export const sum = (cs: Chapter[], f: (c: Chapter) => number) => cs.reduce((s, c) => s + f(c), 0)

export function fmtTime(min: number): string {
  const m = Math.round(min / 5) * 5 // rounded to 5 minutes: this is an estimate
  if (m <= 0) return 'done'
  if (m < 60) return `${m} min`
  const h = Math.floor(m / 60), r = m % 60
  return r ? `${h} h ${r} min` : `${h} h`
}

const KEY = 'iq-hours-per-day'
export const loadHours = () => { try { return Number(localStorage.getItem(KEY)) || 2 } catch { return 2 } }
export const saveHours = (h: number) => { try { localStorage.setItem(KEY, String(h)) } catch { /* ignore */ } }
