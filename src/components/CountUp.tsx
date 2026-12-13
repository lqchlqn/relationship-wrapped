import { animate } from 'motion/react'
import { useEffect, useState } from 'react'

/** Animates a number from 0 up to `to`, the way Wrapped reveals stats. */
export function CountUp({
  to,
  delay = 0,
  duration = 1.6,
}: {
  to: number
  delay?: number
  duration?: number
}) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    const controls = animate(0, to, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [to, delay, duration])

  return <span className="tabular-nums">{value.toLocaleString()}</span>
}
