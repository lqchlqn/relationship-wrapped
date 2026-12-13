import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Story } from './Story'
import { slides } from './deck'

export default function App() {
  // A tap-to-start screen stops the first slide's animations playing before
  // she's looking, and is needed later if you add music (phones block autoplay).
  const [started, setStarted] = useState(false)

  return (
    <AnimatePresence mode="wait">
      {started ? (
        <motion.div key="story" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Story slides={slides} />
        </motion.div>
      ) : (
        <motion.button
          key="start"
          onClick={() => setStarted(true)}
          exit={{ opacity: 0, scale: 1.1 }}
          className="mx-auto flex h-dvh w-full max-w-[480px] flex-col items-center justify-center gap-6 bg-black text-white"
        >
          <motion.span
            className="text-8xl"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ repeat: Infinity, duration: 1.4 }}
          >
            🎁
          </motion.span>
          <span className="text-2xl font-black">Tap to open</span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
