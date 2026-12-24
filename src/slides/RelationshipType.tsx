import { motion } from 'motion/react'
import { CountUp } from '../components/CountUp'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'

/** Wrapped-style personality result, backed up by a few real stats. */
export function RelationshipType({
  lead,
  emoji,
  name,
  description,
  evidence,
}: {
  lead: string
  emoji: string
  name: string
  description: string
  evidence: { value: number; label: string }[]
}) {
  return (
    <SlideBody className="items-center justify-center text-center">
      <Reveal>
        <p className="text-2xl font-bold">{lead}</p>
      </Reveal>
      <motion.div
        className="text-8xl"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.6, type: 'spring', stiffness: 120, damping: 12 }}
      >
        {emoji}
      </motion.div>
      <Reveal delay={2}>
        <h2 className="text-5xl leading-[0.95] font-black tracking-tight">{name}</h2>
      </Reveal>
      <Reveal delay={2.8}>
        <p className="text-lg opacity-90">{description}</p>
      </Reveal>
      <Reveal delay={3.8} className="mt-2 grid w-full grid-cols-3 gap-2">
        {evidence.map((e) => (
          <div key={e.label} className="rounded-2xl bg-white/15 px-2 py-4">
            <p className="text-3xl font-black">
              <CountUp to={e.value} delay={3.8} />
            </p>
            <p className="mt-1 text-xs leading-snug font-semibold opacity-85">{e.label}</p>
          </div>
        ))}
      </Reveal>
    </SlideBody>
  )
}
