import { motion } from 'motion/react'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'

export function IntroSlide({ name, year }: { name: string; year: number }) {
  return (
    <SlideBody>
      <Reveal>
        <p className="text-xl font-semibold opacity-80">Hey {name},</p>
      </Reveal>
      <Reveal delay={0.6}>
        <h1 className="text-6xl leading-[0.95] font-black tracking-tight">
          Our {year},<br />wrapped.
        </h1>
      </Reveal>
      <motion.div
        className="mt-6 text-7xl"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.4, type: 'spring', stiffness: 200, damping: 12 }}
      >
        💝
      </motion.div>
      <Reveal delay={2.2}>
        <p className="text-base opacity-70">Tap to continue →</p>
      </Reveal>
    </SlideBody>
  )
}
