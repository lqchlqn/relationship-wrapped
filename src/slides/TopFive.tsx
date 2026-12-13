import { motion } from 'motion/react'
import { Reveal } from '../components/Reveal'
import { SlideBody } from '../components/SlideBody'

export function TopFive({
  title,
  items,
}: {
  title: string
  items: { name: string; detail?: string }[]
}) {
  return (
    <SlideBody>
      <Reveal>
        <h2 className="text-4xl leading-tight font-black tracking-tight">{title}</h2>
      </Reveal>
      <ol className="flex flex-col gap-4">
        {items.map((item, i) => (
          <motion.li
            key={item.name}
            className="flex items-baseline gap-4"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            // Reveal from #5 up to #1, so the winner lands last
            transition={{ delay: 0.8 + (items.length - 1 - i) * 0.45, duration: 0.5 }}
          >
            <span className="w-8 text-4xl font-black opacity-60">{i + 1}</span>
            <span>
              <span className="block text-2xl font-bold">{item.name}</span>
              {item.detail && <span className="text-sm opacity-70">{item.detail}</span>}
            </span>
          </motion.li>
        ))}
      </ol>
    </SlideBody>
  )
}
