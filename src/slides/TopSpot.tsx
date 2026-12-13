import { motion } from 'motion/react'
import { CountUp } from '../components/CountUp'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'

export function TopSpot({
  label,
  name,
  visits,
  photoUrl,
  tagline,
}: {
  label: string
  name: string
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
          alt=""
          draggable={false}
          className="aspect-square w-full rounded-2xl object-cover shadow-2xl"
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: -2 }}
          transition={{ delay: 0.8, type: 'spring', stiffness: 120, damping: 14 }}
        />
      )}
      <Reveal delay={1.2}>
        <h2 className="text-6xl leading-[0.95] font-black tracking-tight">{name}</h2>
      </Reveal>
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
