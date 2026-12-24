import { AnimatePresence, motion } from 'motion/react'
import { Story } from './Story'
import { slides } from './deck'

export default function App() {
  return (
    <AnimatePresence mode="wait">
        <motion.div key="story" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Story slides={slides} />
        </motion.div>
    </AnimatePresence>
  )
}
