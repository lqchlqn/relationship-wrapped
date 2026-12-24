import { motion } from 'motion/react'
import { CountUp } from '../components/CountUp'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'

export function TopSpot({
  label,
  visits,
  photoUrl,
  tagline,
}: {
  label: string
  visits: number
  photoUrl?: string
  tagline?: string
}) {
  return (
    <SlideBody>
      <Reveal>
        <p className="text-2xl font-bold">{label}</p>
      </Reveal>
      {photoUrl && (
        <motion.img
          src={photoUrl}
          draggable={false}
          className="size-56 self-center rounded-full object-cover shadow-2xl"
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 1.2, type: 'spring', stiffness: 120, damping: 14 }}
        />
      )}
      <Reveal delay={2.2}>
        <p className="text-2xl font-semibold">
          We ate there <span className="text-4xl font-black"><CountUp to={visits} delay={2.2} /></span> times.
        </p>
      </Reveal>
      {tagline && (
        <Reveal delay={3.4}>
          <p className="text-lg opacity-80">{tagline}</p>
        </Reveal>
      )}
    </SlideBody>
  )
}
