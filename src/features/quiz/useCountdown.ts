import { useEffect, useRef, useState } from 'react'

/** Counts down from `seconds` and calls onExpire once. Disabled when seconds is undefined. */
export function useCountdown(seconds: number | undefined, onExpire: () => void) {
  const [left, setLeft] = useState(seconds ?? 0)
  const expire = useRef(onExpire)
  expire.current = onExpire

  useEffect(() => {
    if (!seconds) return
    const t = setInterval(() => setLeft(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [seconds])

  useEffect(() => {
    if (seconds && left <= 0) expire.current()
  }, [left, seconds])

  return Math.max(left, 0)
}

export const formatClock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
