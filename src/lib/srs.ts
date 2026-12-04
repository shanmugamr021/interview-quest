// Spaced repetition: an item you have read comes back after 1, 2, 5, 7, 14 days, then every 30 days.
export const INTERVALS = [1, 2, 5, 7, 14, 30]

export interface ReviewState {
  box: number // successful reviews in a row
  due: string // YYYY-MM-DD
  last: string // date of the latest review ('' when never reviewed)
}

export const addDays = (date: string, n: number) => new Date(Date.parse(`${date}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10)

/** Days until the next review if the item is remembered now (after `box` earlier successes). */
export const intervalFor = (box: number) => INTERVALS[Math.min(box, INTERVALS.length - 1)]

/** First schedule for an item that has just been read: tomorrow. */
export const firstReview = (today: string): ReviewState => ({ box: 0, due: addDays(today, intervalFor(0)), last: today })

/** Next state after an answer. Remembered: gap grows. Forgot: back to the start (tomorrow). */
export function afterReview(s: ReviewState, remembered: boolean, today: string): ReviewState {
  if (!remembered) return { box: 0, due: addDays(today, 1), last: today }
  const box = s.box + 1
  return { box, due: addDays(today, intervalFor(box)), last: today }
}

/** Which of two records (from two devices) is newer. */
export const newer = (a: ReviewState, b: ReviewState) => (a.last !== b.last ? (a.last > b.last ? a : b) : a.box >= b.box ? a : b)
