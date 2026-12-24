import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'

function shuffle<T>(items: T[]) {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Shows a random image per tap, going through them all before any repeat. */
export function RandomImage({ title, images }: { title: string; images: string[] }) {
  const [order, setOrder] = useState(() => shuffle(images))
  const [position, setPosition] = useState(-1) // -1 until the first tap
  const current = order[position]
  const upcoming = order[position + 1]

  // Load the next image early so it appears straight away on tap
  useEffect(() => {
    if (upcoming) new Image().src = upcoming
  }, [upcoming])

  const next = () => {
    if (position + 1 < order.length) {
      setPosition(position + 1)
      return
    }
    const reshuffled = shuffle(images)
    // Don't show the same image twice in a row across the reshuffle
    if (reshuffled[0] === current) reshuffled.push(reshuffled.shift()!)
    setOrder(reshuffled)
    setPosition(0)
  }

  return (
    <SlideBody className="">
      <Reveal>
        <h2 className="text-4xl leading-tight font-black tracking-tight">{title}</h2>
      </Reveal>
      <div className="relative min-h-0 flex-1">
        <AnimatePresence>
          <motion.div
            key={current ?? 'start'}
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.12 } }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          >
            {current ? (
              <img
                src={current}
                alt=""
                draggable={false}
                className="max-h-full max-w-full rounded-2xl shadow-2xl"
              />
            ) : (
              <span className="text-9xl">🎲</span>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <Reveal delay={0.6}>
        <button
          onClick={next}
          className="w-full rounded-full bg-white py-4 text-lg font-bold text-black active:scale-95"
        >
          {current ? 'Another one' : 'Show me one'}
        </button>
      </Reveal>
    </SlideBody>
  )
}
