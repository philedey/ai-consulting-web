import { useEffect, useState } from 'react'

export function useCountUp(end: number, durationMs: number, enabled: boolean) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!enabled || end <= 0) return
    let frame = 0
    let start: number | null = null

    const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

    const step = (now: number) => {
      if (start === null) start = now
      const elapsed = now - start
      const t = Math.min(elapsed / durationMs, 1)
      setValue(Math.round(end * easeOutCubic(t)))
      if (t < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [enabled, end, durationMs])

  return value
}
