import { motion } from 'motion/react'
import { CountUp } from '../components/CountUp'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'

type Side = { label: string; value: number }

/** Two numbers side by side with bars, for "you vs me" stats. */
export function Versus({
  lead,
  left,
  right,
  unit,
  punchline,
  decimals = 0,
}: {
  lead: string
  left: Side
  right: Side
  unit?: string
  punchline?: string
  decimals?: number
}) {
  const max = Math.max(left.value, right.value) || 1

  return (
    <SlideBody>
      <Reveal>
        <p className="text-3xl leading-tight font-black tracking-tight">{lead}</p>
      </Reveal>
      <div className="flex flex-col gap-5">
        {[left, right].map((side, i) => (
          <div key={side.label}>
            <Reveal delay={0.6 + i * 0.5} className="flex items-baseline justify-between">
              <span className="text-xl font-bold">{side.label}</span>
              <span className="text-4xl font-black">
                {decimals ? (
                  side.value.toFixed(decimals)
                ) : (
                  <CountUp to={side.value} delay={0.6 + i * 0.5} />
                )}
                {unit && <span className="ml-1 text-lg font-bold opacity-80">{unit}</span>}
              </span>
            </Reveal>
            <div className="mt-2 h-4 overflow-hidden rounded-full bg-white/20">
              <motion.div
                className="h-full rounded-full bg-white"
                initial={{ width: 0 }}
                animate={{ width: `${(side.value / max) * 100}%` }}
                transition={{ delay: 0.6 + i * 0.5, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
      {punchline && (
        <Reveal delay={2.4}>
          <p className="text-lg opacity-85">{punchline}</p>
        </Reveal>
      )}
    </SlideBody>
  )
}
